import { CalendarCheck2 } from 'lucide-react';
import { Business, Campaign, CustomerSegment, FestivalMoment } from '../types';

interface SegmentsFestivalsProps {
  activeBusiness: Business;
  festivals: FestivalMoment[];
  activeCampaign: Campaign | null;
  onTargetSegment: (segment: CustomerSegment) => void;
  onLaunchFestivalCampaign: (festival: FestivalMoment) => void;
  onViewActiveMetrics: () => void;
}

export function SegmentsFestivals({
  activeBusiness,
  festivals,
  activeCampaign,
  onTargetSegment,
  onLaunchFestivalCampaign,
  onViewActiveMetrics,
}: SegmentsFestivalsProps) {
  const segments = activeBusiness.segments || [];
  const visibleFestivals = festivals.slice(0, 4);

  const getFestivalHook = (f: FestivalMoment) => {
    if (activeBusiness.key === 'boutique') return f.default_hook_boutique;
    if (activeBusiness.key === 'baker') return f.default_hook_baker;
    return f.default_hook_cafe;
  };

  return (
    <section id="segments-festivals" className="max-w-7xl mx-auto px-6 py-8 flex flex-col gap-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="font-label text-label-micro uppercase tracking-wider text-primary-hover">
            Module B • Segments &amp; Festival Calendar
          </span>
          <h2 className="font-headline text-headline-lg text-on-surface mt-1">
            Local Customer Personas &amp; Moment Planner
          </h2>
        </div>
        <span className="px-3 py-1 rounded-full bg-surface-tinted border border-border-stone font-mono text-mono-sm text-on-surface-muted">
          AI-estimated from {activeBusiness.locality} &amp; {activeBusiness.category}
        </span>
      </div>

      {/* Top Row: 3-Column Persona Cards */}
      <div className="grid grid-cols-12 gap-6 items-stretch">
        {segments.map((seg) => {
          const barBg =
            seg.bar_color === 'emerald'
              ? 'bg-emerald'
              : seg.bar_color === 'primary'
                ? 'bg-primary'
                : 'bg-marigold';
          const badgeCls =
            seg.bar_color === 'marigold'
              ? 'bg-marigold-soft text-on-marigold-soft'
              : 'bg-emerald-soft text-on-emerald-soft';

          return (
            <article
              key={seg.id}
              className="col-span-12 md:col-span-4 bg-surface border border-border-stone rounded-lg p-6 shadow-[0_2px_12px_rgba(28,25,23,0.04)] hover:-translate-y-1 hover:-rotate-[0.3deg] transition-transform duration-200 flex flex-col justify-between gap-4"
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                  <span className={`px-2.5 py-0.5 rounded-full font-mono text-mono-sm font-semibold tabular-nums ${badgeCls}`}>
                    {seg.match_pct}% Match
                  </span>
                  <span className="font-mono text-mono-sm text-on-surface-muted tabular-nums">
                    ~{seg.est_reach.toLocaleString('en-IN')} reach
                  </span>
                </div>
                <h3 className="font-title text-title-lg text-on-surface">
                  {seg.emoji} {seg.name}
                </h3>
                <p className="font-body text-body-md text-on-surface-muted">{seg.description}</p>
                <div>
                  <div className="flex justify-between font-mono text-mono-sm text-on-surface-muted mb-1">
                    <span>Segment Affinity</span>
                    <span className="tabular-nums">{seg.match_pct}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-surface-tinted overflow-hidden">
                    <div className={`h-full rounded-full ${barBg}`} style={{ width: `${seg.match_pct}%` }} />
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-dashed border-border-stone flex items-center justify-between gap-2">
                <span className="px-2.5 py-1 rounded-full bg-marigold-soft text-on-marigold-soft font-mono text-mono-sm tabular-nums">
                  {seg.recommended_offer}
                </span>
                <button
                  type="button"
                  onClick={() => onTargetSegment(seg)}
                  className="font-label text-label-lg text-primary-hover hover:underline shrink-0"
                >
                  Target Segment
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/* Bottom Strip: Indian Festival & Local Moment Campaign Timeline */}
      <div id="festival-planner" className="bg-surface border border-border-stone rounded-xl p-6 shadow-[0_2px_12px_rgba(28,25,23,0.04)] flex flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-title text-title-lg text-on-surface">Indian Festival &amp; Local Moment Timeline</h3>
            <p className="font-body text-body-md text-on-surface-muted">
              Next 90 days of high-converting local moments—1-click to generate a 7-day plan.
            </p>
          </div>
          <span className="font-mono text-mono-sm text-on-surface-muted">{visibleFestivals.length} Ready Moments</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {visibleFestivals.map((fest) => {
            const isActive = activeCampaign?.event === fest.name || (fest.is_active && !activeCampaign);
            return (
              <div
                key={fest.id}
                className={`p-4 rounded-lg hover:-translate-y-1 hover:-rotate-[0.3deg] transition-transform duration-200 flex flex-col justify-between gap-3 ${
                  isActive
                    ? 'bg-marigold-soft border-2 border-marigold shadow-[3px_3px_0px_#D97706]'
                    : 'bg-canvas border border-border-stone'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span
                      className={`font-mono text-mono-sm ${
                        isActive ? 'text-on-marigold-soft font-semibold' : 'text-on-surface-muted'
                      }`}
                    >
                      {isActive ? 'Live Now' : fest.date_label}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full font-mono text-mono-sm ${
                        isActive
                          ? 'bg-emerald-soft text-on-emerald-soft font-semibold'
                          : fest.tag_tone === 'marigold'
                            ? 'bg-marigold-soft text-on-marigold-soft'
                            : 'bg-surface-tinted text-on-surface'
                      }`}
                    >
                      {isActive ? '● Active' : fest.tag}
                    </span>
                  </div>
                  <h4 className="font-title text-title-md text-on-surface">
                    {fest.emoji} {fest.name}
                  </h4>
                  <div className={isActive ? 'mt-2 pt-2 border-t border-dashed border-marigold/50' : 'mt-1'}>
                    <p
                      className={`font-body text-body-md ${
                        isActive ? 'text-on-marigold-soft font-medium' : 'text-on-surface-muted'
                      }`}
                    >
                      {getFestivalHook(fest)}
                    </p>
                  </div>
                </div>

                {isActive ? (
                  <button
                    type="button"
                    onClick={onViewActiveMetrics}
                    className="w-full py-2 rounded-md bg-primary-hover text-surface hover:bg-primary hover:text-on-primary border border-on-canvas font-label text-mono-sm transition-colors"
                  >
                    View Active Metrics
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => onLaunchFestivalCampaign(fest)}
                    className="w-full py-2 rounded-md bg-surface border border-border-stone hover:bg-surface-tinted font-label text-mono-sm text-on-surface transition-colors"
                  >
                    Launch Campaign
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {/* Active 7-Day Campaign Schedule Strip */}
        {activeCampaign && activeCampaign.days && (
          <div className="pt-4 border-t border-dashed border-border-stone">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <CalendarCheck2 className="w-4 h-4 text-emerald" strokeWidth={1.75} />
                <span className="font-label text-label-lg text-on-surface">
                  Active 7-Day Plan: {activeCampaign.event}
                </span>
              </div>
              <span className="font-mono text-mono-sm text-on-surface-muted tabular-nums">
                Budget: ₹{activeCampaign.budget_inr.toLocaleString('en-IN')}
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
              {activeCampaign.days.map((d) => (
                <div
                  key={d.day}
                  className="p-2.5 rounded-md bg-surface-tinted border border-border-stone flex flex-col gap-1"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-mono-sm font-semibold text-on-surface">{d.day}</span>
                    <span
                      className={`px-1.5 py-0.5 rounded-sm font-mono text-[10px] font-semibold ${
                        d.channel === 'WhatsApp'
                          ? 'bg-emerald-soft text-on-emerald-soft'
                          : 'bg-primary-soft text-on-primary-soft'
                      }`}
                    >
                      {d.channel}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-on-surface-muted">{d.time}</span>
                  <span className="font-body text-[12px] text-on-surface leading-snug">{d.action}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
