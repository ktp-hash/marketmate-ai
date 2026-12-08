import { FormEvent, useEffect, useRef, useState } from 'react';
import { KeyRound, ShieldCheck, X } from 'lucide-react';
import { updateAccountPassword } from '../services/authService';
import { AuthSession } from '../types';

interface AccountSettingsModalProps {
  isOpen: boolean;
  session: AuthSession | null;
  activeShopName: string;
  onClose: () => void;
  onToast: (msg: string) => void;
}

export function AccountSettingsModal({
  isOpen,
  session,
  activeShopName,
  onClose,
  onToast,
}: AccountSettingsModalProps) {
  const [currentPwd, setCurrentPwd] = useState('');
  const [newPwd, setNewPwd] = useState('');
  const [confirmPwd, setConfirmPwd] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    window.setTimeout(() => closeBtnRef.current?.focus(), 20);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      previousFocusRef.current?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen || !session) return null;

  const { user } = session;
  const expiresLabel = new Date(session.expiresAt).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  const handleChangePassword = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (newPwd.length < 8) {
      setError('New password must be at least 8 characters.');
      return;
    }
    if (newPwd !== confirmPwd) {
      setError('New passwords do not match.');
      return;
    }
    setIsSaving(true);
    try {
      await updateAccountPassword(user.id, currentPwd, newPwd);
      setCurrentPwd('');
      setNewPwd('');
      setConfirmPwd('');
      onToast('Account password updated securely (SHA-256)');
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to update password.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Account and Security Settings"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-spotlight/75 backdrop-blur-sm"
    >
      <div className="relative w-full max-w-lg bg-surface border border-border-stone rounded-xl p-6 shadow-2xl flex flex-col gap-5">
        <div className="flex items-center justify-between border-b border-border-stone pb-3">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald" strokeWidth={1.75} />
            <h2 className="font-headline text-headline-md text-on-surface">Account &amp; Security</h2>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close settings"
            className="p-1.5 rounded-full bg-surface-tinted hover:bg-border-stone text-on-surface"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Active Session Summary */}
        <div className="p-4 rounded-lg bg-surface-tinted border border-border-stone flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <span className="font-title text-title-md text-on-surface">{user.fullName}</span>
            <span className="px-2.5 py-0.5 rounded-full bg-marigold-soft text-on-marigold-soft font-mono text-[11px] font-semibold">
              {user.plan}
            </span>
          </div>
          <p className="font-mono text-mono-sm text-on-surface-muted">
            {user.email || (user.phone ? `+91 ${user.phone}` : 'Demo Owner')} • Active Shop: {activeShopName}
          </p>
          <p className="font-mono text-[11px] text-on-emerald-soft">
            Session active ({user.provider.toUpperCase()}) • Expires {expiresLabel}
          </p>
        </div>

        {/* Change Password Form */}
        <form onSubmit={handleChangePassword} className="flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <KeyRound className="w-4 h-4 text-primary-hover" strokeWidth={1.75} />
            <h3 className="font-title text-title-md text-on-surface">Change Password</h3>
          </div>

          {user.provider !== 'email' ? (
            <p className="font-body text-mono-sm text-on-surface-muted bg-canvas p-3 rounded-md border border-border-stone">
              You signed in via {user.provider.toUpperCase()}. Create a shop account with email/password to manage a
              custom password.
            </p>
          ) : (
            <>
              <div>
                <label htmlFor="acct-current-pwd" className="block font-label text-mono-sm text-on-surface-muted mb-1">
                  Current Password
                </label>
                <input
                  id="acct-current-pwd"
                  type="password"
                  placeholder="Current password"
                  value={currentPwd}
                  onChange={(e) => setCurrentPwd(e.target.value)}
                  className="w-full rounded-md border border-border-stone bg-surface-tinted px-3.5 py-2 font-body text-body-md text-on-surface"
                />
              </div>
              <div>
                <label htmlFor="acct-new-pwd" className="block font-label text-mono-sm text-on-surface-muted mb-1">
                  New Password
                </label>
                <input
                  id="acct-new-pwd"
                  type="password"
                  placeholder="New password (8+ chars)"
                  value={newPwd}
                  onChange={(e) => setNewPwd(e.target.value)}
                  className="w-full rounded-md border border-border-stone bg-surface-tinted px-3.5 py-2 font-body text-body-md text-on-surface"
                />
              </div>
              <div>
                <label htmlFor="acct-confirm-pwd" className="block font-label text-mono-sm text-on-surface-muted mb-1">
                  Confirm New Password
                </label>
                <input
                  id="acct-confirm-pwd"
                  type="password"
                  placeholder="Confirm new password"
                  value={confirmPwd}
                  onChange={(e) => setConfirmPwd(e.target.value)}
                  className="w-full rounded-md border border-border-stone bg-surface-tinted px-3.5 py-2 font-body text-body-md text-on-surface"
                />
              </div>
              {error && (
                <p role="alert" className="font-body text-mono-sm text-primary-hover">
                  {error}
                </p>
              )}
              <button
                type="submit"
                disabled={isSaving}
                className="w-full py-2.5 rounded-md bg-primary-hover text-surface hover:bg-primary border-2 border-on-canvas shadow-[3px_3px_0px_#18181B] font-label text-label-lg"
              >
                {isSaving ? 'Updating...' : 'Update Password'}
              </button>
            </>
          )}
        </form>
      </div>
    </div>
  );
}
