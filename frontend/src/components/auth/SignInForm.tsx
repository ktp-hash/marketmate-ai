import { ClipboardEvent, FormEvent, KeyboardEvent, useEffect, useRef, useState } from 'react';
import { Eye, EyeOff, Loader2, Lock, Mail, ShieldCheck, Smartphone, Zap } from 'lucide-react';
import {
  confirmPasswordReset,
  isValidEmail,
  isValidIndianPhone,
  normalizeIndianPhone,
  requestPasswordReset,
  sendSimulatedOtp,
  signInWithDemoCafe,
  signInWithEmail,
  signInWithGoogleOAuth,
  verifySimulatedOtp,
} from '../../services/authService';
import { AuthSession, Business } from '../../types';

interface SignInFormProps {
  isSubmitting: boolean;
  setIsSubmitting: (val: boolean) => void;
  onAuthSuccess: (params: {
    session: AuthSession;
    businessSnapshot?: Business;
    welcomeToast: string;
  }) => void;
  onToast: (msg: string) => void;
}

/**
 * Handles Email/Password login, +91 Mobile OTP verification, Forgot Password reset,
 * Google Workspace OAuth demo, and 1-Click Demo Login.
 */
export function SignInForm({ isSubmitting, setIsSubmitting, onAuthSuccess, onToast }: SignInFormProps) {
  const [loginMethod, setLoginMethod] = useState<'email' | 'otp'>('email');
  const [forgotMode, setForgotMode] = useState(false);

  // Email Sign-In state
  const [loginIdentifier, setLoginIdentifier] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPwd, setShowLoginPwd] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loginError, setLoginError] = useState<string | null>(null);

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

  useEffect(() => {
    if (otpCountdown <= 0) return;
    const timer = window.setInterval(() => {
      setOtpCountdown((c) => (c > 0 ? c - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [otpCountdown]);

  const isLoginEmailTouched = loginIdentifier.trim().length > 0;
  const loginIdentifierValid =
    !isLoginEmailTouched || isValidEmail(loginIdentifier) || isValidIndianPhone(loginIdentifier);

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
      await new Promise((r) => setTimeout(r, 200));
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
    otpInputRefs.current[Math.min(5, pasted.length)]?.focus();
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
      await new Promise((r) => setTimeout(r, 200));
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
      await new Promise((r) => setTimeout(r, 200));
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
      await new Promise((r) => setTimeout(r, 150));
      const session = signInWithDemoCafe();
      onAuthSuccess({
        session,
        welcomeToast: '⚡ Logged in as Karthik Rao — Brew & Bake Café, Indiranagar',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col gap-5">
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
            <Mail className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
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
            <Smartphone className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
            <span>Mobile OTP (+91)</span>
          </button>
        </div>
      )}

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
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                <span>Signing in...</span>
              </>
            ) : (
              <>
                <Lock className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                <span>Sign In to Workspace</span>
              </>
            )}
          </button>
        </form>
      ) : (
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
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  <span>Verifying OTP...</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                  <span>Verify OTP &amp; Enter Desk</span>
                </>
              )}
            </button>
          )}
        </form>
      )}

      <div className="flex flex-col gap-2.5 pt-1">
        <div className="flex items-center gap-3">
          <span className="h-px flex-1 bg-border-stone" />
          <span className="font-mono text-[11px] uppercase tracking-wider text-on-surface-muted">Quick Access</span>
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
          <Zap className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden="true" />
          <span>⚡ 1-Click Demo Login (Brew &amp; Bake Café)</span>
        </button>
      </div>
    </div>
  );
}
