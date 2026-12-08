import { AuthSession, AuthUser, Business, LanguageCode } from '../types';
import { sanitizeIdentifier, sanitizeText } from '../utils/sanitize';
import { isBackendKnownOffline } from './api';

const ACCOUNTS_STORAGE_KEY = 'marketmate_accounts_v1';
const SESSION_STORAGE_KEY = 'marketmate_session_v1';
const RESET_CODES_KEY = 'marketmate_reset_codes_v1';

interface StoredAccount {
  id: string;
  fullName: string;
  email?: string;
  phone?: string;
  passwordHash: string;
  plan: string;
  provider: AuthUser['provider'];
  businessId: string;
  businessSnapshot?: Business;
  createdAt: string;
}

const pendingOtps = new Map<string, { code: string; expiresAt: number }>();

/**
 * Hashes a user password with SHA-256 via Web Crypto API using a salted identifier.
 */
export async function hashPassword(password: string, salt: string): Promise<string> {
  const input = `marketmate::${salt.toLowerCase().trim()}::${password}`;
  if (typeof window !== 'undefined' && window.crypto?.subtle) {
    const encoded = new TextEncoder().encode(input);
    const buffer = await window.crypto.subtle.digest('SHA-256', encoded);
    return Array.from(new Uint8Array(buffer))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  // Fallback deterministic hash if SubtleCrypto is unavailable in insecure HTTP test context
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return `fnv1a_${(h >>> 0).toString(16)}`;
}

function readAccounts(): StoredAccount[] {
  try {
    const raw = localStorage.getItem(ACCOUNTS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeAccounts(accounts: StoredAccount[]) {
  try {
    localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify(accounts));
  } catch {
    // Ignore storage quota errors
  }
}

export function getStoredSession(): AuthSession | null {
  try {
    const raw = localStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return null;
    const session: AuthSession = JSON.parse(raw);
    if (!session?.user || !session.expiresAt || Date.now() > session.expiresAt) {
      localStorage.removeItem(SESSION_STORAGE_KEY);
      return null;
    }
    return session;
  } catch {
    return null;
  }
}

function saveSession(user: AuthUser, rememberMe: boolean): AuthSession {
  const ttlMs = rememberMe ? 30 * 24 * 60 * 60 * 1000 : 24 * 60 * 60 * 1000;
  const session: AuthSession = {
    user,
    rememberMe,
    expiresAt: Date.now() + ttlMs,
  };
  try {
    localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
  } catch {
    // Ignore
  }
  return session;
}

export function clearSession() {
  try {
    localStorage.removeItem(SESSION_STORAGE_KEY);
  } catch {
    // Ignore
  }
}

export function getAccountBusinessSnapshot(businessId: string): Business | null {
  const accounts = readAccounts();
  const match = accounts.find((a) => a.businessId === businessId && a.businessSnapshot);
  return match?.businessSnapshot || null;
}

export function saveAccountBusinessSnapshot(business: Business, userId?: string) {
  const accounts = readAccounts();
  const updated = accounts.map((acc) => {
    if ((userId && acc.id === userId) || acc.businessId === business.id) {
      return { ...acc, businessId: business.id, businessSnapshot: business };
    }
    return acc;
  });
  writeAccounts(updated);

  const session = getStoredSession();
  if (session && (session.user.id === userId || session.user.businessId === business.id)) {
    saveSession({ ...session.user, businessId: business.id }, session.rememberMe);
  }
}

/**
 * Evaluates password strength across 4 criteria (length, number, symbol, case).
 */
export function evaluatePasswordStrength(password: string): {
  score: 0 | 1 | 2 | 3 | 4;
  label: 'Empty' | 'Weak' | 'Fair' | 'Good' | 'Strong';
  checks: {
    hasMinLength: boolean;
    hasNumber: boolean;
    hasSymbol: boolean;
    hasUpperOrLower: boolean;
  };
} {
  const hasMinLength = password.length >= 8;
  const hasNumber = /\d/.test(password);
  const hasSymbol = /[^A-Za-z0-9]/.test(password);
  const hasUpperOrLower = /[A-Z]/.test(password) && /[a-z]/.test(password);

  if (!password) {
    return {
      score: 0,
      label: 'Empty',
      checks: { hasMinLength, hasNumber, hasSymbol, hasUpperOrLower },
    };
  }

  let score = 0;
  if (hasMinLength) score++;
  if (hasNumber) score++;
  if (hasSymbol) score++;
  if (hasUpperOrLower || password.length >= 11) score++;

  const clamped = Math.max(1, Math.min(4, score)) as 1 | 2 | 3 | 4;
  const labels: Record<1 | 2 | 3 | 4, 'Weak' | 'Fair' | 'Good' | 'Strong'> = {
    1: 'Weak',
    2: 'Fair',
    3: 'Good',
    4: 'Strong',
  };

  return {
    score: clamped,
    label: labels[clamped],
    checks: { hasMinLength, hasNumber, hasSymbol, hasUpperOrLower },
  };
}

export function isValidEmail(val: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val.trim());
}

export function normalizeIndianPhone(val: string): string {
  return val.replace(/\D/g, '').replace(/^91(?=\d{10}$)/, '');
}

export function isValidIndianPhone(val: string): boolean {
  const digits = normalizeIndianPhone(val);
  return /^[6-9]\d{9}$/.test(digits);
}

/**
 * Authenticates a shop owner using email or +91 mobile number and SHA-256 password hash.
 */
export async function signInWithEmail(
  identifierInput: string,
  password: string,
  rememberMe: boolean
): Promise<{ session: AuthSession; businessSnapshot?: Business }> {
  const trimmed = sanitizeIdentifier(identifierInput, 100);
  const normalizedEmail = trimmed.toLowerCase();
  const normalizedPhone = normalizeIndianPhone(trimmed);
  const accounts = readAccounts();

  const account = accounts.find(
    (a) =>
      (a.email && a.email.toLowerCase() === normalizedEmail) ||
      (a.phone && normalizedPhone && a.phone === normalizedPhone)
  );

  if (!account) {
    throw new Error('No shop account found for that email or mobile number. Try Create Shop Account or 1-Click Demo Login.');
  }

  const salt = account.email || account.phone || account.id;
  const candidateHash = await hashPassword(password, salt);
  if (candidateHash !== account.passwordHash) {
    throw new Error('Incorrect password. Please try again or use "Forgot password?".');
  }

  // Optional backend session sync (3s timeout, skipped if backend offline)
  if (!isBackendKnownOffline()) {
    const controller = new AbortController();
    const t = window.setTimeout(() => controller.abort(), 3000);
    fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ identifier: trimmed, passwordHash: candidateHash }),
      signal: controller.signal,
    })
      .catch(() => {})
      .finally(() => window.clearTimeout(t));
  }

  const user: AuthUser = {
    id: account.id,
    fullName: account.fullName,
    email: account.email,
    phone: account.phone,
    plan: account.plan,
    provider: account.provider,
    businessId: account.businessId,
    createdAt: account.createdAt,
    lastLoginAt: new Date().toISOString(),
  };

  return {
    session: saveSession(user, rememberMe),
    businessSnapshot: account.businessSnapshot,
  };
}

/**
 * Generates and stores a short-lived 6-digit simulated OTP for Indian +91 mobile login.
 */
export function sendSimulatedOtp(phone10Digits: string): { otp: string; formattedPhone: string } {
  const digits = normalizeIndianPhone(phone10Digits);
  if (!isValidIndianPhone(digits)) {
    throw new Error('Enter a valid 10-digit Indian mobile number starting with 6–9.');
  }
  const otp = String(Math.floor(100000 + Math.random() * 900000));
  pendingOtps.set(digits, { code: otp, expiresAt: Date.now() + 5 * 60 * 1000 });
  return { otp, formattedPhone: `+91 ${digits.slice(0, 5)} ${digits.slice(5)}` };
}

/**
 * Verifies a 6-digit +91 OTP and creates or restores the owner's active session.
 */
export async function verifySimulatedOtp(
  phone10Digits: string,
  code: string
): Promise<{ session: AuthSession; businessSnapshot?: Business }> {
  const digits = normalizeIndianPhone(phone10Digits);
  const entry = pendingOtps.get(digits);
  if (!entry || Date.now() > entry.expiresAt) {
    throw new Error('OTP expired. Please request a fresh 6-digit OTP.');
  }
  if (entry.code !== code.trim()) {
    throw new Error('Invalid 6-digit OTP. Check the demo OTP toast and try again.');
  }
  pendingOtps.delete(digits);

  const accounts = readAccounts();
  let account = accounts.find((a) => a.phone === digits);

  if (!account) {
    const id = `usr_otp_${Date.now()}`;
    account = {
      id,
      fullName: `Shop Owner (${digits.slice(-4)})`,
      phone: digits,
      passwordHash: await hashPassword(`otp_${digits}`, digits),
      plan: 'Starter Free',
      provider: 'otp',
      businessId: 'biz_cafe',
      createdAt: new Date().toISOString(),
    };
    writeAccounts([...accounts, account]);
  }

  const user: AuthUser = {
    id: account.id,
    fullName: account.fullName,
    email: account.email,
    phone: account.phone,
    plan: account.plan,
    provider: 'otp',
    businessId: account.businessId,
    createdAt: account.createdAt,
    lastLoginAt: new Date().toISOString(),
  };

  return {
    session: saveSession(user, true),
    businessSnapshot: account.businessSnapshot,
  };
}

export async function signInWithGoogleOAuth(): Promise<{ session: AuthSession; mode: 'firebase' | 'simulated' }> {
  const hasFirebase = Boolean(import.meta.env.VITE_FIREBASE_API_KEY);
  const now = new Date().toISOString();
  const user: AuthUser = {
    id: 'usr_google_owner',
    fullName: 'Aarav Sharma',
    email: 'aarav.sharma@marketmate.in',
    plan: 'Growth ₹299/mo',
    provider: 'google',
    businessId: 'biz_cafe',
    createdAt: now,
    lastLoginAt: now,
  };
  return {
    session: saveSession(user, true),
    mode: hasFirebase ? 'firebase' : 'simulated',
  };
}

export function signInWithDemoCafe(): AuthSession {
  const now = new Date().toISOString();
  const user: AuthUser = {
    id: 'usr_demo_cafe',
    fullName: 'Karthik Rao',
    email: 'karthik@brewandbake.in',
    phone: '9845012345',
    plan: 'Starter Free',
    provider: 'demo',
    businessId: 'biz_cafe',
    createdAt: now,
    lastLoginAt: now,
  };
  return saveSession(user, true);
}

export function buildLocalCustomBusiness(params: {
  name: string;
  category: string;
  city: string;
  locality: string;
  language: LanguageCode;
}): Business {
  const id = `biz_custom_${Date.now()}`;
  const price = params.category.includes('Boutique') ? 1499 : params.category.includes('Baker') ? 349 : 199;
  const prodName = params.category.includes('Boutique')
    ? `${params.name} Festive Kurta Set`
    : params.category.includes('Baker')
      ? `${params.name} Signature Cupcake Box`
      : params.category.includes('Kirana')
        ? `${params.name} Monthly Essentials Basket`
        : `${params.name} Signature Combo`;

  return {
    id,
    key: 'custom',
    name: params.name,
    emoji: params.category.includes('Boutique')
      ? '👗'
      : params.category.includes('Baker')
        ? '🧁'
        : params.category.includes('Salon')
          ? '💇'
          : '🏪',
    category: params.category,
    city: params.city,
    locality: params.locality,
    address_hint: `${params.locality}, ${params.city}`,
    vibe: 'Cozy & Hip',
    language: params.language,
    plan: 'Starter Free',
    active_campaign_title: 'Local Launch Campaign Active',
    radius_label: `2km ${params.locality} radius`,
    default_offer_label: `₹${price} Special`,
    products: [
      {
        id: `prod_${Date.now()}`,
        business_id: id,
        name: prodName,
        price_inr: price,
        original_price_inr: Math.round(price * 1.25),
        margin_pct: 60,
        description: `Signature local offer from ${params.name} in ${params.locality}.`,
        is_hero: true,
      },
    ],
    segments: [
      {
        id: `seg_${id}_1`,
        name: `${params.locality} Regulars`,
        emoji: '🛍️',
        match_pct: 92,
        est_reach: 5400,
        peak_hours: '5–8 PM',
        description: `Within 2km of ${params.locality}, ${params.city} • High-intent evening walk-ins & WhatsApp regulars.`,
        best_channel: 'WhatsApp Broadcast',
        recommended_offer: `${prodName.split(' ').slice(0, 2).join(' ')} ₹${price}`,
        recommended_product: prodName,
        recommended_price: price,
        bar_color: 'emerald',
        hook: `Special evening offer for ${params.locality} neighbors!`,
      },
      {
        id: `seg_${id}_2`,
        name: 'Weekend Local Explorers',
        emoji: '✨',
        match_pct: 86,
        est_reach: 4200,
        peak_hours: 'Sat–Sun 12–7 PM',
        description: `${params.city} young shoppers discovering top neighborhood picks via Reels.`,
        best_channel: 'Instagram Reels',
        recommended_offer: `Weekend Duo ₹${Math.round(price * 1.4)}`,
        recommended_product: prodName,
        recommended_price: price,
        bar_color: 'primary',
        hook: `Top local pick in ${params.locality} this weekend!`,
      },
      {
        id: `seg_${id}_3`,
        name: 'Local Family Shoppers',
        emoji: '👨‍👩‍👧‍👦',
        match_pct: 79,
        est_reach: 3600,
        peak_hours: '6–9 PM',
        description: 'Families placing repeat festive and weekend group orders on WhatsApp.',
        best_channel: 'WhatsApp Broadcast',
        recommended_offer: `Family Pack ₹${Math.round(price * 2)}`,
        recommended_product: prodName,
        recommended_price: price,
        bar_color: 'marigold',
        hook: 'Pre-order family packs directly on WhatsApp.',
      },
    ],
    activeCampaign: {
      id: `cmp_${id}`,
      business_id: id,
      event: 'Weekend Rush',
      goal: 'Boost Footfall',
      segment: `${params.locality} Regulars`,
      budget_inr: 1500,
      status: 'active',
      applied_optimizations: [],
      days: [
        { day: 'Mon', channel: 'Instagram', time: '11:00 AM', action: 'Shop Teaser Story', budget_inr: 150 },
        { day: 'Tue', channel: 'WhatsApp', time: '6:00 PM', action: 'Broadcast to Contacts', budget_inr: 200 },
        { day: 'Wed', channel: 'Instagram', time: '1:00 PM', action: '20s Product Reel', budget_inr: 250 },
        { day: 'Thu', channel: 'WhatsApp', time: '5:30 PM', action: 'Combo Offer Reminder', budget_inr: 200 },
        { day: 'Fri', channel: 'WhatsApp', time: '6:00 PM', action: 'Weekend Rush Push', budget_inr: 300 },
        { day: 'Sat', channel: 'Instagram', time: '4:00 PM', action: 'Customer Repost', budget_inr: 200 },
        { day: 'Sun', channel: 'WhatsApp', time: '5:00 PM', action: 'Evening Last Call', budget_inr: 200 },
      ],
    },
  };
}

/**
 * Registers a new shop account with SHA-256 hashed credentials and persists its business snapshot.
 */
export async function registerShopAccount(params: {
  fullName: string;
  contact: string;
  password: string;
  business: Business;
}): Promise<AuthSession> {
  const trimmed = sanitizeIdentifier(params.contact, 100);
  const cleanFullName = sanitizeText(params.fullName, 80);
  const isEmail = isValidEmail(trimmed);
  const email = isEmail ? trimmed.toLowerCase() : undefined;
  const phone = !isEmail ? normalizeIndianPhone(trimmed) : undefined;

  const accounts = readAccounts();
  const duplicate = accounts.find(
    (a) => (email && a.email === email) || (phone && a.phone === phone)
  );
  if (duplicate) {
    throw new Error('An account with this email or mobile number already exists. Please Sign In instead.');
  }

  const salt = email || phone || params.fullName;
  const passwordHash = await hashPassword(params.password, salt);
  const id = `usr_${Date.now()}`;

  const account: StoredAccount = {
    id,
    fullName: cleanFullName,
    email,
    phone,
    passwordHash,
    plan: 'Starter Free',
    provider: 'email',
    businessId: params.business.id,
    businessSnapshot: params.business,
    createdAt: new Date().toISOString(),
  };

  writeAccounts([...accounts, account]);

  // Optional backend sync (3s timeout, skipped if backend offline)
  if (!isBackendKnownOffline()) {
    const controller = new AbortController();
    const t = window.setTimeout(() => controller.abort(), 3000);
    fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        id,
        fullName: account.fullName,
        email: account.email,
        phone: account.phone,
        passwordHash,
        businessId: account.businessId,
      }),
      signal: controller.signal,
    })
      .catch(() => {})
      .finally(() => window.clearTimeout(t));
  }

  const user: AuthUser = {
    id,
    fullName: account.fullName,
    email: account.email,
    phone: account.phone,
    plan: account.plan,
    provider: 'email',
    businessId: params.business.id,
    createdAt: account.createdAt,
    lastLoginAt: new Date().toISOString(),
  };

  return saveSession(user, true);
}

export function requestPasswordReset(emailOrPhone: string): string {
  const trimmed = emailOrPhone.trim().toLowerCase();
  const digits = normalizeIndianPhone(emailOrPhone);
  const accounts = readAccounts();
  const exists = accounts.find(
    (a) => (a.email && a.email.toLowerCase() === trimmed) || (a.phone && digits && a.phone === digits)
  );
  if (!exists) {
    throw new Error('No registered account matches that email or mobile number.');
  }
  const code = String(Math.floor(100000 + Math.random() * 900000));
  const map = JSON.parse(localStorage.getItem(RESET_CODES_KEY) || '{}');
  map[exists.id] = { code, expiresAt: Date.now() + 10 * 60 * 1000 };
  localStorage.setItem(RESET_CODES_KEY, JSON.stringify(map));
  return code;
}

export async function confirmPasswordReset(
  emailOrPhone: string,
  code: string,
  newPassword: string
): Promise<void> {
  const trimmed = emailOrPhone.trim().toLowerCase();
  const digits = normalizeIndianPhone(emailOrPhone);
  const accounts = readAccounts();
  const idx = accounts.findIndex(
    (a) => (a.email && a.email.toLowerCase() === trimmed) || (a.phone && digits && a.phone === digits)
  );
  if (idx === -1) throw new Error('Account not found.');

  const account = accounts[idx];
  const map = JSON.parse(localStorage.getItem(RESET_CODES_KEY) || '{}');
  const entry = map[account.id];
  if (!entry || entry.code !== code.trim() || Date.now() > entry.expiresAt) {
    throw new Error('Invalid or expired reset code.');
  }

  const salt = account.email || account.phone || account.id;
  accounts[idx].passwordHash = await hashPassword(newPassword, salt);
  writeAccounts(accounts);
  delete map[account.id];
  localStorage.setItem(RESET_CODES_KEY, JSON.stringify(map));
}

export async function updateAccountPassword(
  userId: string,
  currentPassword: string,
  newPassword: string
): Promise<void> {
  const accounts = readAccounts();
  const idx = accounts.findIndex((a) => a.id === userId);
  if (idx === -1) {
    throw new Error('Password changes are available for registered email/password shop accounts.');
  }
  const account = accounts[idx];
  const salt = account.email || account.phone || account.id;
  const currentHash = await hashPassword(currentPassword, salt);
  if (currentHash !== account.passwordHash) {
    throw new Error('Current password is incorrect.');
  }
  accounts[idx].passwordHash = await hashPassword(newPassword, salt);
  writeAccounts(accounts);
}
