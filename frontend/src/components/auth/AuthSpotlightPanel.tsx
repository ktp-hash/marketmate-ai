import { CheckCircle2, Sparkles } from 'lucide-react';

/**
 * Left Deep Espresso spotlight panel for the split-screen AuthModal.
 */
export function AuthSpotlightPanel() {
  return (
    <aside className="col-span-12 lg:col-span-5 bg-spotlight text-on-spotlight p-6 sm:p-8 flex flex-col justify-between gap-6 border-b lg:border-b-0 lg:border-r border-spotlight-border">
      <div className="flex flex-col gap-6">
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
            <Sparkles className="w-3 h-3" strokeWidth={2} aria-hidden="true" />
            India-First SMB Co-Pilot
          </span>
          <h2 className="font-display text-headline-md sm:text-headline-lg text-on-spotlight leading-snug">
            Welcome back to your shop&apos;s marketing desk.
          </h2>
        </div>

        <ul className="flex flex-col gap-3 text-body-md text-spotlight-muted">
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald shrink-0 mt-0.5" strokeWidth={2} aria-hidden="true" />
            <span>English, Hinglish &amp; हिंदी festival campaigns in under 2 minutes</span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald shrink-0 mt-0.5" strokeWidth={2} aria-hidden="true" />
            <span>Ready-to-send WhatsApp broadcasts &amp; Instagram Reel scripts</span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald shrink-0 mt-0.5" strokeWidth={2} aria-hidden="true" />
            <span>7-day ROI simulator with closed-loop AI Coach tips</span>
          </li>
        </ul>
      </div>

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
  );
}
