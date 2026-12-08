import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { AuthSession, Business, LanguageCode } from '../types';
import { AuthSpotlightPanel } from './auth/AuthSpotlightPanel';
import { SignInForm } from './auth/SignInForm';
import { SignUpFlow } from './auth/SignUpFlow';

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

/**
 * Split-screen authentication modal supporting Sign In (Email, +91 OTP, Google, Demo)
 * and 2-step shop registration (/login and /signup routes).
 */
export function AuthModal({
  isOpen,
  initialMode,
  onClose,
  onAuthSuccess,
  onRegisterShop,
  onToast,
}: AuthModalProps) {
  const [mode, setMode] = useState<'login' | 'signup'>(initialMode);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode, isOpen]);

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

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="MarketMate AI Authentication"
      className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-3 sm:p-6 bg-spotlight/75 backdrop-blur-sm overflow-y-auto"
    >
      <div className="relative w-full max-w-5xl bg-surface border border-border-stone rounded-xl overflow-hidden shadow-2xl grid grid-cols-12 my-auto">
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Close authentication modal"
          className="absolute top-3.5 right-3.5 z-20 p-2 rounded-full bg-surface-tinted hover:bg-border-stone text-on-surface border border-border-stone transition-colors"
        >
          <X className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
        </button>

        <AuthSpotlightPanel />

        <div className="col-span-12 lg:col-span-7 bg-canvas p-6 sm:p-8 flex flex-col justify-between gap-5">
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
                onClick={() => setMode('login')}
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
                onClick={() => setMode('signup')}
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

          {mode === 'login' ? (
            <SignInForm
              isSubmitting={isSubmitting}
              setIsSubmitting={setIsSubmitting}
              onAuthSuccess={onAuthSuccess}
              onToast={onToast}
            />
          ) : (
            <SignUpFlow
              isSubmitting={isSubmitting}
              setIsSubmitting={setIsSubmitting}
              onRegisterShop={onRegisterShop}
            />
          )}
        </div>
      </div>
    </div>
  );
}
