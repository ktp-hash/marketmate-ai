import { FormEvent, KeyboardEvent, ClipboardEvent, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Store,
  X,
  Zap,
} from 'lucide-react';
import {
  confirmPasswordReset,
  evaluatePasswordStrength,
  isValidEmail,
  isValidIndianPhone,
  normalizeIndianPhone,
  requestPasswordReset,
  sendSimulatedOtp,
  signInWithDemoCafe,
  signInWithEmail,
  signInWithGoogleOAuth,
  verifySimulatedOtp,
} from '../services/authService';
import { AuthSession, Business, LanguageCode } from '../types';
import { sanitizeIdentifier, sanitizeText } from '../utils/sanitize';

interface AuthModalProps {
  isOpen: boolean;
  initialMode: 'login' | 'signup';
  onClose: () => void;
  onAuthSuccess: (params: {
    session: AuthSession;
    businessSnapshot?: Business;
    welcomeToast: string;
  }) => void;
  onRegisterShop: (params: {
    fullName: string;
    contact: string;
    password: string;
    businessName: string;
    category: string;
    cityLocality: string;
    language: LanguageCode;
  }) => Promise<void>;
  onToast: (msg: string) => void;
}

const SHOP_CATEGORIES = [
  'Specialty Café / Bakery',
  'Ethnic Boutique / Apparel',
  'Home Baker / Cloud Kitchen',
  'Kirana / Local Retail',
  'Restaurant / Cloud Kitchen',
  'Salon & Wellness',
];

export function AuthModal({
  isOpen,
  initialMode,
  onClose,
  onAuthSuccess,
  onRegisterShop,
  onToast,
}: AuthModalProps) {
  const [mode, setMode] = useState<'login' | 'signup'>(initialMode);
  const [loginMethod, setLoginMethod] = useState<'email' | 'otp'>('email');
  const [forgotMode, setForgotMode] = useState<boolean>(false);

  // Email Sign-In state
  const [loginIdentifier, setLoginIdentifier] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPwd, setShowLoginPwd] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loginError, setLoginError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Forgot Password state
  const [resetIdentifier, setResetIdentifier] = useState('');
  const [resetCodeSent, setResetCodeSent] = useState(false);
  const [resetCodeInput, setResetCodeInput] = useState('');
  const [resetNewPwd, setResetNewPwd] = useState('');
  const [resetError, setResetError] = useState<string | null>(null);

  // Mobile OTP (+91) state
  const [otpPhone, setOtpPhone] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otpDigits, setOtpDigits] = useState<string[]>(['', '', '', '', '', '']);
  const [otpCountdown, setOtpCountdown] = useState(0);
  const [otpError, setOtpError] = useState<string | null>(null);
  const otpInputRefs = useRef<Array<HTMLInputElement | null>>([]);

  // 2-Step Registration state
  const [signupStep, setSignupStep] = useState<1 | 2>(1);
  const [fullName, setFullName] = useState('');
  const [contact, setContact] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showSignupPwd, setShowSignupPwd] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(true);
  const [signupError, setSignupError] = useState<string | null>(null);

  // Step 2 Shop Onboarding state
  const [shopName, setShopName] = useState('');
  const [shopCategory, setShopCategory] = useState(SHOP_CATEGORIES[0]);
  const [cityLocality, setCityLocality] = useState('');
  const [shopLanguage, setShopLanguage] = useState<LanguageCode>('hinglish');

  useEffect(() => {
    setMode(initialMode);
    setForgotMode(false);
    setLoginError(null);
    setOtpError(null);
    setSignupError(null);
    setResetError(null);
  }, [initialMode, isOpen]);

  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  // Escape closes modal, focus close button on open & restore trigger focus on close
  useEffect(() => {
    if (!isOpen) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    window.setTimeout(() => closeBtnRef.current?.focus(), 20);
    const onKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [isOpen, onClose]);

  // 30s OTP resend countdown
  useEffect(() => {
    if (otpCountdown <= 0) return;
    const timer = window.setInterval(() => {
      setOtpCountdown((c) => (c > 0 ? c - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [otpCountdown]);

  if (!isOpen) return null;

  const strength = evaluatePasswordStrength(signupPassword);
  const isLoginEmailTouched = loginIdentifier.trim().length > 0;
  const loginIdentifierValid =
    !isLoginEmailTouched ||
    isValidEmail(loginIdentifier) ||
    isValidIndianPhone(loginIdentifier);

  const handleEmailSignIn = async (e: FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    if (!loginIdentifier.trim()) {
      setLoginError('Please enter your registered email or +91 mobile number.');
      return;
    }
    if (!isValidEmail(loginIdentifier) && !isValidIndianPhone(loginIdentifier)) {
      setLoginError('Enter a valid email address or 10-digit Indian mobile number.');
      return;
    }
    if (!loginPassword) {
      setLoginError('Please enter your password.');
      return;
    }

    setIsSubmitting(true);
    try {
      await new Promise((r) => setTimeout(r, 320));
      const { session, businessSnapshot } = await signInWithEmail(loginIdentifier, loginPassword, rememberMe);
      onAuthSuccess({
        session,
        businessSnapshot,
        welcomeToast: `Welcome back, ${session.user.fullName}!`,
      });
    } catch (err) {
      setLoginError(err instanceof Error ? err.message : 'Unable to sign in.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSendOtp = () => {
    setOtpError(null);
    try {
      const { otp, formattedPhone } = sendSimulatedOtp(otpPhone);
      setOtpSent(true);
      setOtpCountdown(30);
      setOtpDigits(['', '', '', '', '', '']);
      onToast(`Demo OTP for ${formattedPhone}: ${otp}`);
      window.setTimeout(() => otpInputRefs.current[0]?.focus(), 80);
    } catch (err) {
      setOtpError(err instanceof Error ? err.message : 'Invalid mobile number.');
    }
  };

  const handleOtpDigitChange = (idx: number, raw: string) => {
    const digit = raw.replace(/\D/g, '').slice(-1);
    const next = [...otpDigits];
    next[idx] = digit;
    setOtpDigits(next);
    setOtpError(null);
    if (digit && idx < 5) {
      otpInputRefs.current[idx + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (idx: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otpDigits[idx] && idx > 0) {
      otpInputRefs.current[idx - 1]?.focus();
    }
  };

  const handleOtpPaste = (e: ClipboardEvent<HTMLInputElement>) => {
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (!pasted) return;
    e.preventDefault();
    const next = ['', '', '', '', '', ''];
    for (let i = 0; i < pasted.length; i++) {
      next[i] = pasted[i];
    }
    setOtpDigits(next);
    const focusIdx = Math.min(5, pasted.length);
    otpInputRefs.current[focusIdx]?.focus();
  };

  const handleVerifyOtp = async (e: FormEvent) => {
    e.preventDefault();
    setOtpError(null);
    const code = otpDigits.join('');
    if (code.length < 6) {
      setOtpError('Please enter all 6 digits of your OTP.');
      return;
    }
    setIsSubmitting(true);
    try {
      await new Promise((r) => setTimeout(r, 320));
      const { session, businessSnapshot } = await verifySimulatedOtp(otpPhone, code);
      onAuthSuccess({
        session,
        businessSnapshot,
        welcomeToast: `Verified +91 ${normalizeIndianPhone(otpPhone)}! Welcome to MarketMate AI.`,
      });
    } catch (err) {
      setOtpError(err instanceof Error ? err.message : 'OTP verification failed.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSendResetCode = (e: FormEvent) => {
    e.preventDefault();
    setResetError(null);
    try {
      const code = requestPasswordReset(resetIdentifier);
      setResetCodeSent(true);
      onToast(`Demo Reset Code: ${code}`);
    } catch (err) {
      setResetError(err instanceof Error ? err.message : 'Could not find account.');
    }
  };

  const handleConfirmReset = async (e: FormEvent) => {
    e.preventDefault();
    setResetError(null);
    if (resetNewPwd.length < 8) {
      setResetError('New password must be at least 8 characters.');
      return;
    }
    setIsSubmitting(true);
    try {
      await confirmPasswordReset(resetIdentifier, resetCodeInput, resetNewPwd);
      setForgotMode(false);
      setResetCodeSent(false);
      setResetCodeInput('');
      setResetNewPwd('');
      setLoginIdentifier(resetIdentifier);
      onToast('Password updated! You can now sign in.');
    } catch (err) {
      setResetError(err instanceof Error ? err.message : 'Invalid reset code.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setIsSubmitting(true);
    try {
      await new Promise((r) => setTimeout(r, 300));
      const { session, mode: oauthMode } = await signInWithGoogleOAuth();
      onAuthSuccess({
        session,
        welcomeToast:
          oauthMode === 'firebase'
            ? `Signed in via Google (${session.user.email})`
            : `Signed in as ${session.user.fullName} (Google Workspace Demo)`,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDemoLogin = async () => {
    setIsSubmitting(true);
    try {
      await new Promise((r) => setTimeout(r, 220));
      const session = signInWithDemoCafe();
      onAuthSuccess({
        session,
        welcomeToast: '⚡ Logged in as Karthik Rao — Brew & Bake Café, Indiranagar',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSignupStep1Next = (e: FormEvent) => {
    e.preventDefault();
    setSignupError(null);
    if (fullName.trim().length < 2) {
      setSignupError('Please enter the shop owner’s full name.');
      return;
    }
    if (!isValidEmail(contact) && !isValidIndianPhone(contact)) {
      setSignupError('Enter a valid email address or 10-digit +91 mobile number.');
      return;
    }
    if (signupPassword.length < 8) {
      setSignupError('Password must be at least 8 characters long.');
      return;
    }
    if (signupPassword !== confirmPassword) {
      setSignupError('Passwords do not match.');
      return;
    }
    if (!acceptedTerms) {
      setSignupError('Please accept the Terms & Privacy Policy to continue.');
      return;
    }
    setSignupStep(2);
  };

  const handleSignupComplete = async (e: FormEvent) => {
    e.preventDefault();
    setSignupError(null);
    if (shopName.trim().length < 2) {
      setSignupError('Please enter your Business / Shop Name.');
      return;
    }
    if (cityLocality.trim().length < 2) {
      setSignupError('Please enter your City & Locality (e.g., Indiranagar, Bengaluru).');
      return;
    }
    setIsSubmitting(true);
    try {
      await onRegisterShop({
        fullName: sanitizeText(fullName, 80),
        contact: sanitizeIdentifier(contact, 100),
        password: signupPassword,
        businessName: sanitizeText(shopName, 80),
        category: shopCategory,
        cityLocality: sanitizeText(cityLocality, 80),
        language: shopLanguage,
      });
    } catch (err) {
      setSignupError(err instanceof Error ? err.message : 'Failed to create shop account.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="MarketMate AI Authentication"
      className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-3 sm:p-6 bg-spotlight/75 backdrop-blur-sm overflow-y-auto"
    >
      <div className="relative w-full max-w-5xl bg-surface border border-border-stone rounded-xl overflow-hidden shadow-2xl grid grid-cols-12 my-auto">
        {/* Close Button */}
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Close authentication modal"
          className="absolute top-3.5 right-3.5 z-20 p-2 rounded-full bg-surface-tinted hover:bg-border-stone text-on-surface border border-border-stone transition-colors"
        >
          <X className="w-4 h-4" strokeWidth={2} />
        </button>

        {/* LEFT PANEL: Deep Espresso Spotlight (45% -> 5 cols on desktop) */}
        <aside className="col-span-12 lg:col-span-5 bg-spotlight text-on-spotlight p-6 sm:p-8 flex flex-col justify-between gap-6 border-b lg:border-b-0 lg:border-r border-spotlight-border">
          <div className="flex flex-col gap-6">
            {/* Brand Mark */}
            <div className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-sm bg-primary flex items-center justify-center">
                <svg
                  className="w-4 h-4 text-on-primary"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.25}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                  <path d="M2 17l10 5 10-5" />
                  <path d="M2 12l10 5 10-5" />
                </svg>
              </span>
              <span className="font-headline text-title-lg text-on-spotlight tracking-tight">MarketMate AI</span>
            </div>

            <div>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-spotlight-border text-marigold font-mono text-[11px] mb-3">
                <Sparkles className="w-3 h-3" strokeWidth={2} />
                India-First SMB Co-Pilot
              </span>
              <h2 className="font-display text-headline-md sm:text-headline-lg text-on-spotlight leading-snug">
                Welcome back to your shop&apos;s marketing desk.
              </h2>
            </div>

            {/* 3 Quick Benefit Bullets */}
            <ul className="flex flex-col gap-3 text-body-md text-spotlight-muted">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald shrink-0 mt-0.5" strokeWidth={2} />
                <span>English, Hinglish &amp; हिंदी festival campaigns in under 2 minutes</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald shrink-0 mt-0.5" strokeWidth={2} />
                <span>Ready-to-send WhatsApp broadcasts &amp; Instagram Reel scripts</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald shrink-0 mt-0.5" strokeWidth={2} />
                <span>7-day ROI simulator with closed-loop AI Coach tips</span>
              </li>
            </ul>
          </div>

          {/* Authentic Shopkeeper Mini Stat / Testimonial Card */}
          <div className="p-4 rounded-lg bg-spotlight-border/70 border border-spotlight-border flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <span className="font-label text-mono-sm text-on-spotlight font-semibold">
                ☕ Brew &amp; Bake, Indiranagar
              </span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-soft text-on-emerald-soft font-mono text-[11px] font-semibold tabular-nums">
                +2.4x evening orders
              </span>
            </div>
            <p className="font-body text-[13px] text-spotlight-muted leading-relaxed">
              &ldquo;6 PM WhatsApp combos saved us ₹25,000/month in agency fees and brought remote workers back every
              rainy afternoon.&rdquo;
            </p>
          </div>
        </aside>

        {/* RIGHT PANEL: Warm Alabaster / White Form Card (55% -> 7 cols on desktop) */}
        <div className="col-span-12 lg:col-span-7 bg-canvas p-6 sm:p-8 flex flex-col justify-between gap-5">
          {/* Top Mode Switcher */}
          <div className="pr-8">
            <div
              className="inline-flex p-1 rounded-md bg-surface-tinted border border-border-stone gap-1"
              role="tablist"
              aria-label="Authentication mode"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'login'}
                onClick={() => {
                  setMode('login');
                  setForgotMode(false);
                  setLoginError(null);
                }}
                className={`px-4 py-1.5 rounded-sm font-label text-label-lg transition-colors ${
                  mode === 'login'
                    ? 'bg-surface text-on-surface shadow-sm'
                    : 'text-on-surface-muted hover:text-on-surface'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'signup'}
                onClick={() => {
                  setMode('signup');
                  setSignupStep(1);
                  setSignupError(null);
                }}
                className={`px-4 py-1.5 rounded-sm font-label text-label-lg transition-colors ${
                  mode === 'signup'
                    ? 'bg-surface text-on-surface shadow-sm'
                    : 'text-on-surface-muted hover:text-on-surface'
                }`}
              >
                Create Shop Account
              </button>
            </div>
          </div>

          {/* ===================== SIGN IN FLOW ===================== */}
          {mode === 'login' && (
            <div className="flex flex-col gap-5">
              {/* Sub-tabs: Email & Password vs Mobile OTP (+91) */}
              {!forgotMode && (
                <div className="grid grid-cols-2 p-1 rounded-md bg-surface border border-border-stone gap-1">
                  <button
                    type="button"
                    onClick={() => {
                      setLoginMethod('email');
                      setLoginError(null);
                    }}
                    className={`flex items-center justify-center gap-1.5 py-2 rounded-sm font-label text-mono-sm transition-colors ${
                      loginMethod === 'email'
                        ? 'bg-primary-soft text-on-primary-soft font-semibold'
                        : 'text-on-surface-muted hover:text-on-surface'
                    }`}
                  >
                    <Mail className="w-3.5 h-3.5" strokeWidth={1.75} />
                    <span>Email &amp; Password</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setLoginMethod('otp');
                      setOtpError(null);
                    }}
                    className={`flex items-center justify-center gap-1.5 py-2 rounded-sm font-label text-mono-sm transition-colors ${
                      loginMethod === 'otp'
                        ? 'bg-primary-soft text-on-primary-soft font-semibold'
                        : 'text-on-surface-muted hover:text-on-surface'
                    }`}
                  >
                    <Smartphone className="w-3.5 h-3.5" strokeWidth={1.75} />
                    <span>Mobile OTP (+91)</span>
                  </button>
                </div>
              )}

              {/* 1. Forgot Password Inline Reset Flow */}
              {forgotMode ? (
                <div className="bg-surface border border-border-stone rounded-lg p-5 flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-title text-title-md text-on-surface">Reset Shop Password</h3>
                    <button
                      type="button"
                      onClick={() => {
                        setForgotMode(false);
                        setResetCodeSent(false);
                        setResetError(null);
                      }}
                      className="font-label text-mono-sm text-primary-hover hover:underline"
                    >
                      Back to Sign In
                    </button>
                  </div>

                  {!resetCodeSent ? (
                    <form onSubmit={handleSendResetCode} className="flex flex-col gap-3">
                      <label htmlFor="reset-identifier" className="font-label text-mono-sm text-on-surface-muted">
                        Registered Email or +91 Mobile
                      </label>
                      <input
                        id="reset-identifier"
                        type="text"
                        placeholder="owner@yourshop.in or 9845012345"
                        value={resetIdentifier}
                        onChange={(e) => setResetIdentifier(e.target.value)}
                        className="w-full rounded-md border border-border-stone bg-surface-tinted px-3.5 py-2.5 font-body text-body-md text-on-surface"
                      />
                      {resetError && (
                        <p role="alert" className="font-body text-mono-sm text-primary-hover">
                          {resetError}
                        </p>
                      )}
                      <button
                        type="submit"
                        className="w-full py-2.5 rounded-md bg-primary-hover text-surface hover:bg-primary hover:text-on-primary border-2 border-on-canvas shadow-[3px_3px_0px_#18181B] font-label text-label-lg"
                      >
                        Send Reset Code
                      </button>
                    </form>
                  ) : (
                    <form onSubmit={handleConfirmReset} className="flex flex-col gap-3">
                      <p className="font-body text-mono-sm text-on-emerald-soft bg-emerald-soft px-3 py-2 rounded-sm">
                        Reset code generated! Enter the 6-digit code from the notification and your new password.
                      </p>
                      <div>
                        <label htmlFor="reset-code" className="block font-label text-mono-sm text-on-surface-muted mb-1">
                          6-Digit Reset Code
                        </label>
                        <input
                          id="reset-code"
                          type="text"
                          placeholder="6-digit reset code"
                          value={resetCodeInput}
                          onChange={(e) => setResetCodeInput(e.target.value)}
                          className="w-full rounded-md border border-border-stone bg-surface-tinted px-3.5 py-2 font-mono text-body-md text-on-surface"
                        />
                      </div>
                      <div>
                        <label htmlFor="reset-new-pwd" className="block font-label text-mono-sm text-on-surface-muted mb-1">
                          New Password
                        </label>
                        <input
                          id="reset-new-pwd"
                          type="password"
                          placeholder="New password (8+ characters)"
                          value={resetNewPwd}
                          onChange={(e) => setResetNewPwd(e.target.value)}
                          className="w-full rounded-md border border-border-stone bg-surface-tinted px-3.5 py-2 font-body text-body-md text-on-surface"
                        />
                      </div>
                      {resetError && (
                        <p role="alert" className="font-body text-mono-sm text-primary-hover">
                          {resetError}
                        </p>
                      )}
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-2.5 rounded-md bg-primary-hover text-surface hover:bg-primary border-2 border-on-canvas shadow-[3px_3px_0px_#18181B] font-label text-label-lg"
                      >
                        {isSubmitting ? 'Updating Password...' : 'Update Password'}
                      </button>
                    </form>
                  )}
                </div>
              ) : loginMethod === 'email' ? (
                /* 2. Email & Password Form */
                <form onSubmit={handleEmailSignIn} className="bg-surface border border-border-stone rounded-lg p-5 flex flex-col gap-4">
                  <div>
                    <label htmlFor="login-email" className="block font-label text-mono-sm text-on-surface mb-1.5">
                      Email or +91 Mobile Number
                    </label>
                    <input
                      id="login-email"
                      type="text"
                      autoComplete="username"
                      placeholder="you@yourshop.in or 9845012345"
                      value={loginIdentifier}
                      onChange={(e) => {
                        setLoginIdentifier(e.target.value);
                        setLoginError(null);
                      }}
                      className={`w-full rounded-md border px-3.5 py-2.5 font-body text-body-md text-on-surface bg-surface-tinted focus:outline-none focus:ring-2 ${
                        !loginIdentifierValid
                          ? 'border-primary-hover focus:ring-primary/30'
                          : 'border-border-stone focus:border-primary focus:ring-primary/20'
                      }`}
                    />
                    {!loginIdentifierValid && (
                      <p role="alert" className="mt-1 font-body text-[12px] text-primary-hover">
                        Enter a valid email (e.g. shop@domain.in) or 10-digit Indian mobile.
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="login-password" className="block font-label text-mono-sm text-on-surface mb-1.5">
                      Password
                    </label>
                    <div className="relative">
                      <input
                        id="login-password"
                        type={showLoginPwd ? 'text' : 'password'}
                        autoComplete="current-password"
                        placeholder="Enter your password"
                        value={loginPassword}
                        onChange={(e) => {
                          setLoginPassword(e.target.value);
                          setLoginError(null);
                        }}
                        className="w-full rounded-md border border-border-stone bg-surface-tinted px-3.5 py-2.5 pr-10 font-body text-body-md text-on-surface focus:border-primary focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setShowLoginPwd((v) => !v)}
                        aria-label={showLoginPwd ? 'Hide password' : 'Show password'}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-muted hover:text-on-surface"
                      >
                        {showLoginPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label className="inline-flex items-center gap-2 cursor-pointer font-body text-mono-sm text-on-surface-muted">
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="rounded border-border-stone accent-primary"
                      />
                      <span>Remember me for 30 days</span>
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        setForgotMode(true);
                        setResetIdentifier(loginIdentifier);
                      }}
                      className="font-label text-mono-sm text-primary-hover hover:underline"
                    >
                      Forgot password?
                    </button>
                  </div>

                  {loginError && (
                    <div
                      role="alert"
                      className="p-2.5 rounded-sm bg-primary-soft border border-primary/40 font-body text-mono-sm text-on-primary-soft"
                    >
                      {loginError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-md bg-primary-hover text-surface hover:bg-primary hover:text-on-primary border-2 border-on-canvas shadow-[3px_3px_0px_#18181B] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none font-label text-label-lg transition-all disabled:opacity-70"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Signing in...</span>
                      </>
                    ) : (
                      <>
                        <Lock className="w-4 h-4" strokeWidth={1.75} />
                        <span>Sign In to Workspace</span>
                      </>
                    )}
                  </button>
                </form>
              ) : (
                /* 3. Mobile OTP (+91) Form */
                <form onSubmit={handleVerifyOtp} className="bg-surface border border-border-stone rounded-lg p-5 flex flex-col gap-4">
                  <div>
                    <label htmlFor="otp-phone" className="block font-label text-mono-sm text-on-surface mb-1.5">
                      Indian Mobile Number
                    </label>
                    <div className="flex flex-col sm:flex-row items-stretch gap-2">
                      <div className="flex items-stretch gap-2 flex-1 min-w-0">
                        <span className="inline-flex items-center px-3 rounded-md border border-border-stone bg-surface-tinted font-mono text-mono-md text-on-surface font-semibold shrink-0">
                          +91
                        </span>
                        <input
                          id="otp-phone"
                          type="tel"
                          inputMode="numeric"
                          maxLength={10}
                          placeholder="98450 12345"
                          value={otpPhone}
                          onChange={(e) => {
                            setOtpPhone(e.target.value.replace(/\D/g, '').slice(0, 10));
                            setOtpError(null);
                          }}
                          className="flex-1 min-w-0 rounded-md border border-border-stone bg-surface-tinted px-3.5 py-2.5 font-mono text-mono-md text-on-surface tabular-nums focus:border-primary focus:outline-none"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={handleSendOtp}
                        disabled={otpCountdown > 0}
                        className="px-3.5 py-2.5 rounded-md bg-surface-tinted hover:bg-border-stone border border-border-stone font-label text-mono-sm text-on-surface disabled:opacity-50 shrink-0"
                      >
                        {otpSent ? (otpCountdown > 0 ? `Resend in ${otpCountdown}s` : 'Resend OTP') : 'Send 6-Digit OTP'}
                      </button>
                    </div>
                  </div>

                  {otpSent && (
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center justify-between">
                        <span className="font-label text-mono-sm text-on-surface">Enter 6-Digit OTP</span>
                        <span className="font-mono text-[11px] text-on-emerald-soft">
                          {otpCountdown > 0 ? `Resend OTP in ${otpCountdown}s` : 'Ready to resend'}
                        </span>
                      </div>
                      <div className="grid grid-cols-6 gap-2">
                        {otpDigits.map((digit, idx) => (
                          <input
                            key={idx}
                            ref={(el) => {
                              otpInputRefs.current[idx] = el;
                            }}
                            type="text"
                            inputMode="numeric"
                            maxLength={1}
                            aria-label={`OTP digit ${idx + 1}`}
                            value={digit}
                            onChange={(e) => handleOtpDigitChange(idx, e.target.value)}
                            onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                            onPaste={handleOtpPaste}
                            className="h-12 text-center rounded-md border-2 border-border-stone focus:border-primary bg-surface-tinted font-mono text-title-lg font-semibold text-on-surface tabular-nums focus:outline-none"
                          />
                        ))}
                      </div>
                    </div>
                  )}

                  {otpError && (
                    <div
                      role="alert"
                      className="p-2.5 rounded-sm bg-primary-soft border border-primary/40 font-body text-mono-sm text-on-primary-soft"
                    >
                      {otpError}
                    </div>
                  )}

                  {otpSent && (
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-md bg-primary-hover text-surface hover:bg-primary hover:text-on-primary border-2 border-on-canvas shadow-[3px_3px_0px_#18181B] font-label text-label-lg transition-all disabled:opacity-70"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Verifying OTP...</span>
                        </>
                      ) : (
                        <>
                          <ShieldCheck className="w-4 h-4" strokeWidth={1.75} />
                          <span>Verify OTP &amp; Enter Desk</span>
                        </>
                      )}
                    </button>
                  )}
                </form>
              )}

              {/* Quick Social & 1-Click Hackathon Demo Entry */}
              <div className="flex flex-col gap-2.5 pt-1">
                <div className="flex items-center gap-3">
                  <span className="h-px flex-1 bg-border-stone" />
                  <span className="font-mono text-[11px] uppercase tracking-wider text-on-surface-muted">
                    Quick Access
                  </span>
                  <span className="h-px flex-1 bg-border-stone" />
                </div>

                <button
                  type="button"
                  onClick={handleGoogleSignIn}
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2.5 py-2.5 rounded-md bg-surface hover:bg-surface-tinted border border-border-stone font-label text-label-lg text-on-surface transition-colors"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fill="#EA4335"
                      d="M12 10.2v3.9h5.4c-.2 1.3-1.5 3.8-5.4 3.8-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.8 3.4 14.6 2.5 12 2.5 6.8 2.5 2.5 6.8 2.5 12s4.3 9.5 9.5 9.5c5.5 0 9.1-3.9 9.1-9.3 0-.6-.1-1.1-.2-1.6H12z"
                    />
                  </svg>
                  <span>Continue with Google</span>
                </button>

                <button
                  type="button"
                  onClick={handleDemoLogin}
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-md bg-marigold-soft hover:bg-marigold/20 text-on-marigold-soft border-2 border-on-canvas shadow-[3px_3px_0px_#18181B] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none font-label text-label-lg transition-all"
                >
                  <Zap className="w-4 h-4 shrink-0" strokeWidth={2} />
                  <span>⚡ 1-Click Demo Login (Brew &amp; Bake Café)</span>
                </button>
              </div>
            </div>
          )}

          {/* ===================== CREATE SHOP ACCOUNT (2-STEP) ===================== */}
          {mode === 'signup' && (
            <div className="flex flex-col gap-4">
              {/* Step Indicator */}
              <div className="flex items-center gap-3 text-mono-sm font-mono">
                <span
                  className={`px-2.5 py-1 rounded-full ${
                    signupStep === 1
                      ? 'bg-primary-soft text-on-primary-soft font-semibold border border-primary/40'
                      : 'bg-emerald-soft text-on-emerald-soft'
                  }`}
                >
                  1. Credentials
                </span>
                <span className="h-px flex-1 bg-border-stone" />
                <span
                  className={`px-2.5 py-1 rounded-full ${
                    signupStep === 2
                      ? 'bg-primary-soft text-on-primary-soft font-semibold border border-primary/40'
                      : 'bg-surface-tinted text-on-surface-muted'
                  }`}
                >
                  2. Shop Setup
                </span>
              </div>

              {signupStep === 1 ? (
                <form
                  onSubmit={handleSignupStep1Next}
                  className="bg-surface border border-border-stone rounded-lg p-5 flex flex-col gap-3.5"
                >
                  <div>
                    <label htmlFor="su-fullname" className="block font-label text-mono-sm text-on-surface mb-1">
                      Owner Full Name
                    </label>
                    <input
                      id="su-fullname"
                      type="text"
                      placeholder="e.g., Lakshmi Narayana"
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        setSignupError(null);
                      }}
                      className="w-full rounded-md border border-border-stone bg-surface-tinted px-3.5 py-2 font-body text-body-md text-on-surface"
                    />
                  </div>

                  <div>
                    <label htmlFor="su-contact" className="block font-label text-mono-sm text-on-surface mb-1">
                      Email or +91 Mobile Number
                    </label>
                    <input
                      id="su-contact"
                      type="text"
                      placeholder="lakshmi@sweets.in or 9845012345"
                      value={contact}
                      onChange={(e) => {
                        setContact(e.target.value);
                        setSignupError(null);
                      }}
                      className="w-full rounded-md border border-border-stone bg-surface-tinted px-3.5 py-2 font-body text-body-md text-on-surface"
                    />
                  </div>

                  <div>
                    <label htmlFor="su-password" className="block font-label text-mono-sm text-on-surface mb-1">
                      Create Password
                    </label>
                    <div className="relative">
                      <input
                        id="su-password"
                        type={showSignupPwd ? 'text' : 'password'}
                        placeholder="Min 8 characters, 1 number, 1 symbol"
                        value={signupPassword}
                        onChange={(e) => {
                          setSignupPassword(e.target.value);
                          setSignupError(null);
                        }}
                        className="w-full rounded-md border border-border-stone bg-surface-tinted px-3.5 py-2 pr-10 font-body text-body-md text-on-surface"
                      />
                      <button
                        type="button"
                        onClick={() => setShowSignupPwd((v) => !v)}
                        aria-label={showSignupPwd ? 'Hide password' : 'Show password'}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-muted hover:text-on-surface"
                      >
                        {showSignupPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>

                    {/* Live 4-Bar Password Strength Meter + Checklist */}
                    <div className="mt-2 flex flex-col gap-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <div className="grid grid-cols-4 gap-1.5 flex-1">
                          {[1, 2, 3, 4].map((bar) => {
                            const filled = strength.score >= bar;
                            const barColor =
                              strength.score <= 1
                                ? 'bg-primary-hover'
                                : strength.score === 2
                                  ? 'bg-marigold'
                                  : 'bg-emerald';
                            return (
                              <span
                                key={bar}
                                className={`h-1.5 rounded-full transition-colors ${
                                  filled ? barColor : 'bg-border-stone'
                                }`}
                              />
                            );
                          })}
                        </div>
                        <span className="font-mono text-[11px] font-semibold text-on-surface-muted">
                          {strength.label === 'Empty' ? 'Strength' : strength.label}
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-3 font-mono text-[11px]">
                        <span
                          className={`inline-flex items-center gap-1 ${
                            strength.checks.hasMinLength ? 'text-on-emerald-soft' : 'text-on-surface-muted'
                          }`}
                        >
                          <Check className="w-3 h-3" /> 8+ chars
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 ${
                            strength.checks.hasNumber ? 'text-on-emerald-soft' : 'text-on-surface-muted'
                          }`}
                        >
                          <Check className="w-3 h-3" /> Number
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 ${
                            strength.checks.hasSymbol ? 'text-on-emerald-soft' : 'text-on-surface-muted'
                          }`}
                        >
                          <Check className="w-3 h-3" /> Symbol
                        </span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="su-confirm" className="block font-label text-mono-sm text-on-surface mb-1">
                      Confirm Password
                    </label>
                    <input
                      id="su-confirm"
                      type="password"
                      placeholder="Re-enter your password"
                      value={confirmPassword}
                      onChange={(e) => {
                        setConfirmPassword(e.target.value);
                        setSignupError(null);
                      }}
                      className="w-full rounded-md border border-border-stone bg-surface-tinted px-3.5 py-2 font-body text-body-md text-on-surface"
                    />
                  </div>

                  <label className="inline-flex items-center gap-2 cursor-pointer font-body text-mono-sm text-on-surface-muted">
                    <input
                      type="checkbox"
                      checked={acceptedTerms}
                      onChange={(e) => setAcceptedTerms(e.target.checked)}
                      className="rounded border-border-stone accent-primary"
                    />
                    <span>I agree to MarketMate AI Terms &amp; Privacy Policy</span>
                  </label>

                  {signupError && (
                    <div
                      role="alert"
                      className="p-2.5 rounded-sm bg-primary-soft border border-primary/40 font-body text-mono-sm text-on-primary-soft"
                    >
                      {signupError}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-md bg-primary-hover text-surface hover:bg-primary hover:text-on-primary border-2 border-on-canvas shadow-[3px_3px_0px_#18181B] font-label text-label-lg transition-all"
                  >
                    <span>Continue to Shop Setup</span>
                    <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                  </button>
                </form>
              ) : (
                <form
                  onSubmit={handleSignupComplete}
                  className="bg-surface border border-border-stone rounded-lg p-5 flex flex-col gap-4"
                >
                  <div>
                    <label htmlFor="su-shop-name" className="block font-label text-mono-sm text-on-surface mb-1">
                      Business / Shop Name
                    </label>
                    <input
                      id="su-shop-name"
                      type="text"
                      placeholder="e.g., Sri Lakshmi Sweets"
                      value={shopName}
                      onChange={(e) => {
                        setShopName(e.target.value);
                        setSignupError(null);
                      }}
                      className="w-full rounded-md border border-border-stone bg-surface-tinted px-3.5 py-2.5 font-body text-body-md text-on-surface"
                    />
                  </div>

                  <div>
                    <label htmlFor="su-shop-cat" className="block font-label text-mono-sm text-on-surface mb-1">
                      Shop Category
                    </label>
                    <select
                      id="su-shop-cat"
                      value={shopCategory}
                      onChange={(e) => setShopCategory(e.target.value)}
                      className="w-full rounded-md border border-border-stone bg-surface-tinted px-3.5 py-2.5 font-body text-body-md text-on-surface"
                    >
                      {SHOP_CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="su-shop-loc" className="block font-label text-mono-sm text-on-surface mb-1">
                      City &amp; Locality
                    </label>
                    <input
                      id="su-shop-loc"
                      type="text"
                      placeholder="e.g., Bidar, Karnataka or Indiranagar, Bengaluru"
                      value={cityLocality}
                      onChange={(e) => {
                        setCityLocality(e.target.value);
                        setSignupError(null);
                      }}
                      className="w-full rounded-md border border-border-stone bg-surface-tinted px-3.5 py-2.5 font-body text-body-md text-on-surface"
                    />
                  </div>

                  <div>
                    <span className="block font-label text-mono-sm text-on-surface mb-1.5">
                      Preferred Output Language
                    </span>
                    <div className="inline-flex p-1 rounded-md bg-surface-tinted border border-border-stone gap-1">
                      {(
                        [
                          { id: 'en', label: 'English', cls: 'font-label' },
                          { id: 'hinglish', label: 'Hinglish', cls: 'font-label' },
                          { id: 'hi', label: 'हिंदी', cls: 'font-devanagari' },
                        ] as const
                      ).map((l) => (
                        <button
                          key={l.id}
                          type="button"
                          onClick={() => setShopLanguage(l.id)}
                          className={`px-3.5 py-1.5 rounded-sm text-mono-sm transition-colors ${l.cls} ${
                            shopLanguage === l.id
                              ? 'bg-surface text-on-surface shadow-sm'
                              : 'text-on-surface-muted hover:text-on-surface'
                          }`}
                        >
                          {l.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {signupError && (
                    <div
                      role="alert"
                      className="p-2.5 rounded-sm bg-primary-soft border border-primary/40 font-body text-mono-sm text-on-primary-soft"
                    >
                      {signupError}
                    </div>
                  )}

                  <div className="flex items-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => setSignupStep(1)}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md bg-surface-tinted hover:bg-border-stone border border-border-stone font-label text-label-lg text-on-surface"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Back</span>
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-md bg-primary-hover text-surface hover:bg-primary hover:text-on-primary border-2 border-on-canvas shadow-[3px_3px_0px_#18181B] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none font-label text-label-lg transition-all disabled:opacity-70"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Creating your shop workspace...</span>
                        </>
                      ) : (
                        <>
                          <Store className="w-4 h-4" strokeWidth={1.75} />
                          <span>Create Shop &amp; Enter Workspace</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
