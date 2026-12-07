import { Zap } from 'lucide-react';
import { AiMode } from '../types';

interface NavbarProps {
  aiMode: AiMode;
  onLaunchDemo: () => void;
}

export function Navbar({ aiMode, onLaunchDemo }: NavbarProps) {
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
          <span className="font-headline text-title-lg text-on-surface tracking-tight">MarketMate AI</span>
        </a>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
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

        <div className="flex items-center gap-2.5 shrink-0">
          <span
            className={`hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-mono text-[11px] border ${
              aiMode === 'gemini'
                ? 'bg-emerald-soft text-on-emerald-soft border-emerald/30'
                : 'bg-surface-tinted text-on-surface-muted border-border-stone'
            }`}
            title={
              aiMode === 'gemini'
                ? 'Connected to live Google Gemini structured JSON API'
                : 'Running on deterministic smart fallback responses (add GEMINI_API_KEY in backend/.env for live Gemini)'
            }
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                aiMode === 'gemini' ? 'bg-emerald animate-pulse' : 'bg-marigold'
              }`}
            />
            {aiMode === 'gemini' ? 'AI Live: Gemini' : 'Demo Fallback Mode'}
          </span>

          <a
            href="#onboarding"
            className="hidden sm:inline-flex items-center justify-center px-3.5 py-2 rounded-md bg-surface text-on-surface border border-border-stone hover:bg-surface-tinted font-label text-label-lg transition-all duration-state-change"
          >
            Business Profile
          </a>

          <button
            id="nav-demo-btn"
            type="button"
            onClick={onLaunchDemo}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-md bg-primary-hover text-surface hover:bg-primary hover:text-on-primary border-2 border-on-canvas shadow-[3px_3px_0px_#18181B] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none font-label text-label-lg transition-all duration-state-change"
          >
            <Zap className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            <span className="hidden sm:inline">Launch 1-Click Café Demo</span>
            <span className="sm:hidden">1-Click Demo</span>
          </button>
        </div>
      </div>
    </header>
  );
}
