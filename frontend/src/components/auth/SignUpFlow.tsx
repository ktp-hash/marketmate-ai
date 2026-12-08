import { FormEvent, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Eye, EyeOff, Loader2, Store } from 'lucide-react';
import { evaluatePasswordStrength, isValidEmail, isValidIndianPhone } from '../../services/authService';
import { LanguageCode } from '../../types';
import { sanitizeIdentifier, sanitizeText } from '../../utils/sanitize';

const SHOP_CATEGORIES = [
  'Specialty Café / Bakery',
  'Ethnic Boutique / Apparel',
  'Home Baker / Cloud Kitchen',
  'Kirana / Local Retail',
  'Restaurant / Cloud Kitchen',
  'Salon & Wellness',
];

interface SignUpFlowProps {
  isSubmitting: boolean;
  setIsSubmitting: (val: boolean) => void;
  onRegisterShop: (params: {
    fullName: string;
    contact: string;
    password: string;
    businessName: string;
    category: string;
    cityLocality: string;
    language: LanguageCode;
  }) => Promise<void>;
}

/**
 * 2-step shop registration flow: Step 1 collects owner credentials with a live
 * password strength meter; Step 2 captures shop category, locality, and language.
 */
export function SignUpFlow({ isSubmitting, setIsSubmitting, onRegisterShop }: SignUpFlowProps) {
  const [signupStep, setSignupStep] = useState<1 | 2>(1);
  const [fullName, setFullName] = useState('');
  const [contact, setContact] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showSignupPwd, setShowSignupPwd] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(true);
  const [signupError, setSignupError] = useState<string | null>(null);

  const [shopName, setShopName] = useState('');
  const [shopCategory, setShopCategory] = useState(SHOP_CATEGORIES[0]);
  const [cityLocality, setCityLocality] = useState('');
  const [shopLanguage, setShopLanguage] = useState<LanguageCode>('hinglish');

  const strength = evaluatePasswordStrength(signupPassword);

  const handleStep1Next = (e: FormEvent) => {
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

  const handleComplete = async (e: FormEvent) => {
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
    <div className="flex flex-col gap-4">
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
          onSubmit={handleStep1Next}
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

            <div className="mt-2 flex flex-col gap-1.5">
              <div className="flex items-center justify-between gap-2">
                <div className="grid grid-cols-4 gap-1.5 flex-1">
                  {[1, 2, 3, 4].map((bar) => {
                    const filled = strength.score >= bar;
                    const barColor =
                      strength.score <= 1 ? 'bg-primary-hover' : strength.score === 2 ? 'bg-marigold' : 'bg-emerald';
                    return (
                      <span
                        key={bar}
                        className={`h-1.5 rounded-full transition-colors ${filled ? barColor : 'bg-border-stone'}`}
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
                  <Check className="w-3 h-3" aria-hidden="true" /> 8+ chars
                </span>
                <span
                  className={`inline-flex items-center gap-1 ${
                    strength.checks.hasNumber ? 'text-on-emerald-soft' : 'text-on-surface-muted'
                  }`}
                >
                  <Check className="w-3 h-3" aria-hidden="true" /> Number
                </span>
                <span
                  className={`inline-flex items-center gap-1 ${
                    strength.checks.hasSymbol ? 'text-on-emerald-soft' : 'text-on-surface-muted'
                  }`}
                >
                  <Check className="w-3 h-3" aria-hidden="true" /> Symbol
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
            <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </form>
      ) : (
        <form
          onSubmit={handleComplete}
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
            <span className="block font-label text-mono-sm text-on-surface mb-1.5">Preferred Output Language</span>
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
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back</span>
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-md bg-primary-hover text-surface hover:bg-primary hover:text-on-primary border-2 border-on-canvas shadow-[3px_3px_0px_#18181B] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none font-label text-label-lg transition-all disabled:opacity-70"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  <span>Creating your shop workspace...</span>
                </>
              ) : (
                <>
                  <Store className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                  <span>Create Shop &amp; Enter Workspace</span>
                </>
              )}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
