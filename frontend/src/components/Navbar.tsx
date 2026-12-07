import { useEffect, useRef, useState } from 'react';
import { ChevronDown, LogOut, Settings, Store, Users, Zap } from 'lucide-react';
import { AiMode, AuthSession, Business } from '../types';

interface NavbarProps {
  aiMode: AiMode;
  session: AuthSession | null;
  activeBusiness: Business;
  onLaunchDemo: () => void;
  onOpenAuth: (mode: 'login' | 'signup') => void;
  onOpenAccountSettings: () => void;
  onSwitchDemoShop: (key: 'cafe' | 'boutique' | 'baker') => void;
  onSignOut: () => void;
}

export function Navbar({
  aiMode,
  session,
  activeBusiness,
  onLaunchDemo,
  onOpenAuth,
  onOpenAccountSettings,
  onSwitchDemoShop,
  onSignOut,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const user = session?.user;
  const initials = user
    ? user.fullName
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map((n) => n[0].toUpperCase())
        .join('')
    : '';

  return (
    <header className="sticky top-0 z-40 h-16 bg-canvas/90 backdrop-blur-md border-b border-border-stone">
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-3">
        <a href="#top" className="flex items-center gap-2.5 shrink-0">
          <span className="w-8 h-8 rounded-sm bg-primary flex items-center justify-center">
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
          <span className="font-headline text-[15px] sm:text-title-lg text-on-surface tracking-tight">MarketMate AI</span>
        </a>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
          <a
            href="#workspace"
            className="font-body text-body-medium text-on-surface-muted hover:text-on-surface transition-colors duration-state-change"
          >
            Live Workspace
          </a>
          <a
            href="#content-studio"
            className="font-body text-body-medium text-on-surface-muted hover:text-on-surface transition-colors duration-state-change"
          >
            Content Studio
          </a>
          <a
            href="#segments-festivals"
            className="font-body text-body-medium text-on-surface-muted hover:text-on-surface transition-colors duration-state-change"
          >
            Segments &amp; Festivals
          </a>
          <a
            href="#pricing"
            className="font-body text-body-medium text-on-surface-muted hover:text-on-surface transition-colors duration-state-change"
          >
            Pricing in ₹
          </a>
        </nav>

        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <span
            className={`hidden xl:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-mono text-[11px] border ${
              aiMode === 'gemini'
                ? 'bg-emerald-soft text-on-emerald-soft border-emerald/30'
                : 'bg-surface-tinted text-on-surface-muted border-border-stone'
            }`}
            title={
              aiMode === 'gemini'
                ? 'Connected to live Google Gemini structured JSON API'
                : 'Running on deterministic smart fallback responses'
            }
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                aiMode === 'gemini' ? 'bg-emerald animate-pulse' : 'bg-marigold'
              }`}
            />
            {aiMode === 'gemini' ? 'AI Live: Gemini' : 'Demo Fallback'}
          </span>

          {!user ? (
            <>
              <button
                type="button"
                onClick={() => onOpenAuth('login')}
                className="inline-flex items-center justify-center px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-md bg-surface text-on-surface border border-border-stone hover:bg-surface-tinted font-label text-mono-sm sm:text-label-lg transition-colors"
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => onOpenAuth('signup')}
                className="hidden sm:inline-flex items-center justify-center px-3.5 py-2 rounded-md bg-surface-tinted text-on-surface border border-border-stone hover:bg-border-stone font-label text-label-lg transition-colors"
              >
                Create Account
              </button>
              <button
                id="nav-demo-btn"
                type="button"
                onClick={onLaunchDemo}
                className="inline-flex items-center justify-center gap-1.5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-md bg-primary-hover text-surface hover:bg-primary hover:text-on-primary border-2 border-on-canvas shadow-[3px_3px_0px_#18181B] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none font-label text-mono-sm sm:text-label-lg transition-all duration-state-change"
              >
                <Zap className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span className="hidden md:inline">Launch 1-Click Demo</span>
                <span className="md:hidden">Demo</span>
              </button>
            </>
          ) : (
            <div className="relative flex items-center gap-2" ref={menuRef}>
              <button
                type="button"
                onClick={() => setMenuOpen((v) => !v)}
                aria-expanded={menuOpen}
                aria-haspopup="menu"
                className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-full bg-surface border border-border-stone hover:bg-surface-tinted shadow-sm transition-colors"
              >
                <span className="w-7 h-7 rounded-full bg-spotlight text-on-spotlight font-mono text-[11px] font-semibold flex items-center justify-center shrink-0">
                  {initials || 'MM'}
                </span>
                <span className="hidden sm:flex flex-col items-start text-left leading-tight">
                  <span className="font-label text-[12px] font-semibold text-on-surface max-w-[120px] truncate">
                    {user.fullName}
                  </span>
                  <span className="font-mono text-[10px] text-on-surface-muted max-w-[130px] truncate">
                    {activeBusiness.name}
                  </span>
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-on-surface-muted" />
              </button>

              {menuOpen && (
                <div
                  role="menu"
                  className="absolute right-0 top-12 w-72 bg-surface border border-border-stone rounded-xl shadow-xl p-2 z-50 flex flex-col gap-1"
                >
                  {/* Header summary */}
                  <div className="p-3 rounded-lg bg-surface-tinted border border-border-stone mb-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-title text-body-medium font-semibold text-on-surface truncate">
                        {user.fullName}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-marigold-soft text-on-marigold-soft font-mono text-[10px] font-semibold shrink-0">
                        {user.plan}
                      </span>
                    </div>
                    <p className="font-mono text-[11px] text-on-surface-muted truncate mt-0.5">
                      {user.email || (user.phone ? `+91 ${user.phone}` : 'Demo Owner')}
                    </p>
                  </div>

                  <a
                    href="#onboarding"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-md hover:bg-surface-tinted font-body text-body-medium text-on-surface"
                  >
                    <Store className="w-4 h-4 text-primary-hover" strokeWidth={1.75} />
                    <span>Edit Business Profile</span>
                  </a>

                  <div className="px-3 py-1.5">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-on-surface-muted mb-1.5 flex items-center gap-1.5">
                      <Users className="w-3 h-3" /> Switch Demo Shop
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {(
                        [
                          { key: 'cafe', label: '☕ Café' },
                          { key: 'boutique', label: '👗 Boutique' },
                          { key: 'baker', label: '🧁 Baker' },
                        ] as const
                      ).map((shop) => (
                        <button
                          key={shop.key}
                          type="button"
                          onClick={() => {
                            onSwitchDemoShop(shop.key);
                            setMenuOpen(false);
                          }}
                          className="px-2 py-1 rounded-sm bg-canvas hover:bg-primary-soft border border-border-stone font-label text-[11px] text-on-surface"
                        >
                          {shop.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      onOpenAccountSettings();
                    }}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-md hover:bg-surface-tinted font-body text-body-medium text-on-surface text-left"
                  >
                    <Settings className="w-4 h-4 text-on-surface-muted" strokeWidth={1.75} />
                    <span>Account &amp; Security Settings</span>
                  </button>

                  <div className="h-px bg-border-stone my-1" />

                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      onSignOut();
                    }}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-md hover:bg-primary-soft font-label text-body-medium text-primary-hover text-left"
                  >
                    <LogOut className="w-4 h-4" strokeWidth={1.75} />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
