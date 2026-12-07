import { useState } from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  CalendarDays,
  ChevronsUpDown,
  LayoutDashboard,
  MessageCircle,
  Play,
  Sparkles,
  Store,
  Users,
} from 'lucide-react';
import { formatINR } from '../data/demoSeeds';
import { AuthSession, Business, LanguageCode, OptimizationInsight, SimulationResult } from '../types';

interface CommandCenterProps {
  businesses: Business[];
  activeBusiness: Business;
  session: AuthSession | null;
  language: LanguageCode;
  simulation: SimulationResult;
  visibleDaysCount: number;
  isSimulating: boolean;
  insights: OptimizationInsight[];
  appliedOptimizations: string[];
  onSwitchBusiness: (businessId: string) => void;
  onChangeLanguage: (lang: LanguageCode) => void;
  onSimulate: () => void;
  onApplyInsight: (insight: OptimizationInsight) => void;
  onPrefillOfferCopy: (product?: string, price?: number) => void;
  onOpenAuth: (mode: 'login' | 'signup') => void;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{
    name: string;
    value: number;
    color: string;
    payload: { day: string; waClicks: number; igClicks: number; totalSales: number };
  }>;
  label?: string;
}

function ChartTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;
  const row = payload[0].payload;
  return (
    <div className="px-3.5 py-2.5 rounded-md bg-spotlight text-on-spotlight border border-spotlight-border shadow-lg">
      <p className="font-mono text-mono-sm font-semibold text-marigold mb-1">
        {label} 6:00 PM • {row.waClicks} WA Clicks
      </p>
      {payload.map((entry) => (
        <p key={entry.name} className="font-mono text-[12px] flex items-center gap-2 tabular-nums">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
          <span>{entry.name}:</span>
          <span className="font-semibold">{formatINR(entry.value)}</span>
        </p>
      ))}
    </div>
  );
}

export function CommandCenter({
  businesses,
  activeBusiness,
  session,
  language,
  simulation,
  visibleDaysCount,
  isSimulating,
  insights,
  appliedOptimizations,
  onSwitchBusiness,
  onChangeLanguage,
  onSimulate,
  onApplyInsight,
  onPrefillOfferCopy,
  onOpenAuth,
}: CommandCenterProps) {
  const [chartFilter, setChartFilter] = useState<'all' | 'wa' | 'ig'>('all');

  const chartData = simulation.daily.slice(0, visibleDaysCount);
  const fridayPoint = simulation.daily[4] || simulation.daily[simulation.daily.length - 1];

  return (
    <section id="workspace" className="max-w-7xl mx-auto px-6 py-8">
      <div className="bg-surface border border-border-stone rounded-xl overflow-hidden shadow-[0_2px_12px_rgba(28,25,23,0.04)] flex flex-col md:flex-row">
        {/* Persistent 240px Left Navigation Rail */}
        <aside className="w-full md:w-60 shrink-0 bg-surface border-b md:border-b-0 md:border-r border-border-stone p-4 hidden md:flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-5">
            {/* Active Business Switcher Card */}
            <div className="p-3 rounded-md bg-surface-tinted border border-border-stone">
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="font-label text-label-micro uppercase tracking-wider text-on-surface-muted">
                  Active Business
                </span>
                <ChevronsUpDown className="w-3.5 h-3.5 text-on-surface-muted" strokeWidth={1.75} aria-hidden="true" />
              </div>
              <select
                aria-label="Switch active business"
                value={activeBusiness.id}
                onChange={(e) => onSwitchBusiness(e.target.value)}
                className="w-full bg-transparent border-0 p-0 font-title text-body-medium text-on-surface focus:ring-0 cursor-pointer"
              >
                {businesses.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.emoji} {b.name}, {b.locality}
                  </option>
                ))}
              </select>
            </div>

            {/* Primary PRD Navigation Items */}
            <nav aria-label="Workspace modules" className="flex flex-col gap-1">
              <a
                href="#workspace"
                className="flex items-center gap-3 px-3 py-2.5 rounded-md bg-primary-soft text-on-primary-soft border-l-2 border-primary font-label text-label-lg"
              >
                <LayoutDashboard className="w-5 h-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span>Command Center</span>
              </a>
              <a
                href="#content-studio"
                className="flex items-center gap-3 px-3 py-2.5 rounded-md text-on-surface-muted hover:bg-surface-tinted hover:text-on-surface font-body text-body-medium transition-colors"
              >
                <Sparkles className="w-5 h-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span>AI Content Studio</span>
              </a>
              <a
                href="#festival-planner"
                className="flex items-center gap-3 px-3 py-2.5 rounded-md text-on-surface-muted hover:bg-surface-tinted hover:text-on-surface font-body text-body-medium transition-colors"
              >
                <CalendarDays className="w-5 h-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span>Campaign Planner</span>
              </a>
              <a
                href="#segments-festivals"
                className="flex items-center gap-3 px-3 py-2.5 rounded-md text-on-surface-muted hover:bg-surface-tinted hover:text-on-surface font-body text-body-medium transition-colors"
              >
                <Users className="w-5 h-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span>Customer Segments</span>
              </a>
              <a
                href="#onboarding"
                className="flex items-center gap-3 px-3 py-2.5 rounded-md text-on-surface-muted hover:bg-surface-tinted hover:text-on-surface font-body text-body-medium transition-colors"
              >
                <Store className="w-5 h-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span>Business &amp; Products</span>
              </a>
            </nav>
          </div>

          {/* Bottom Rail Utility Card */}
          <div className="flex flex-col gap-3">
            {session ? (
              <div className="p-3 rounded-md bg-spotlight text-on-spotlight border border-spotlight-border flex flex-col gap-1">
                <span className="font-mono text-[10px] uppercase tracking-wider text-marigold">Signed In</span>
                <span className="font-title text-mono-sm font-semibold truncate">{session.user.fullName}</span>
                <span className="font-mono text-[11px] text-spotlight-muted truncate">
                  {session.user.email || (session.user.phone ? `+91 ${session.user.phone}` : 'Demo Account')}
                </span>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => onOpenAuth('login')}
                className="p-3 rounded-md bg-primary-soft hover:bg-primary/15 border border-primary/40 text-left flex flex-col gap-0.5 transition-colors"
              >
                <span className="font-label text-mono-sm font-semibold text-on-primary-soft">Sign In / Save Shop</span>
                <span className="font-body text-[11px] text-on-surface-muted">Sync campaigns &amp; custom offers →</span>
              </button>
            )}

            <div className="p-3.5 rounded-md bg-surface-tinted border border-border-stone flex flex-col gap-2.5">
              <div className="flex items-center justify-between">
                <span className="font-label text-mono-sm text-on-surface font-semibold">
                  {session?.user.plan || 'Starter Free'}
                </span>
                <span className="font-mono text-mono-sm text-on-surface-muted tabular-nums">7/10 AI</span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-border-stone overflow-hidden">
                <div className="h-full w-[70%] rounded-full bg-primary" />
              </div>
              <a href="#pricing" className="font-label text-mono-sm text-primary-hover hover:underline">
                Upgrade to Growth ₹299/mo →
              </a>
            </div>
          </div>
        </aside>

        {/* Main 12-Column Responsive Canvas */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Top Action Bar */}
          <div className="px-6 py-4 bg-surface border-b border-border-stone flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-headline text-headline-md text-on-surface">Marketing Command Center</h2>
              <p className="font-body text-body-md text-on-surface-muted">
                {activeBusiness.locality}, {activeBusiness.city} • {activeBusiness.active_campaign_title}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Mobile Business Selector */}
              <select
                aria-label="Select business on mobile"
                value={activeBusiness.id}
                onChange={(e) => onSwitchBusiness(e.target.value)}
                className="md:hidden rounded-md border border-border-stone bg-surface-tinted px-2.5 py-1.5 font-label text-mono-sm text-on-surface"
              >
                {businesses.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.emoji} {b.name}
                  </option>
                ))}
              </select>

              {/* Segmented Language Switcher */}
              <div
                className="inline-flex p-1 rounded-md bg-surface-tinted border border-border-stone"
                role="group"
                aria-label="Workspace language"
              >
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
                    onClick={() => onChangeLanguage(l.id)}
                    className={`px-3 py-1 rounded-sm text-mono-sm transition-colors ${l.cls} ${
                      language === l.id
                        ? 'bg-surface text-on-surface shadow-sm'
                        : 'text-on-surface-muted hover:text-on-surface'
                    }`}
                  >
                    {l.label}
                  </button>
                ))}
              </div>

              {/* Primary Tactile Simulate Button */}
              <button
                id="simulate-btn"
                type="button"
                onClick={onSimulate}
                disabled={isSimulating}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-primary-hover text-surface hover:bg-primary hover:text-on-primary border-2 border-on-canvas shadow-[3px_3px_0px_#18181B] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none font-label text-label-lg transition-all duration-state-change disabled:opacity-75"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-soft animate-pulse" />
                <Play className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                <span>{isSimulating ? 'Simulating 7 Days...' : 'Simulate 7-Day Campaign'}</span>
              </button>
            </div>
          </div>

          {/* Asymmetric 12-Column Bento Grid */}
          <div className="p-6 bg-canvas/60 grid grid-cols-12 gap-6">
            {/* ROW 1: Simulated Performance KPI Strip (4 cards x 3 cols) */}
            <article className="col-span-12 sm:col-span-6 lg:col-span-3 bg-surface border border-border-stone rounded-lg p-5 shadow-[0_2px_12px_rgba(28,25,23,0.04)] hover:-translate-y-1 hover:-rotate-[0.3deg] transition-transform duration-200 flex flex-col justify-between gap-3">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-micro uppercase tracking-wider text-on-surface-muted">
                  Local Reach
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-soft text-on-emerald-soft font-mono text-mono-sm tabular-nums">
                  {simulation.kpis.reach_delta}
                </span>
              </div>
              <div className="flex items-end justify-between gap-2">
                <span className="font-kpi text-kpi-hero text-on-surface tabular-nums">
                  {simulation.kpis.reach_formatted}
                </span>
                <svg className="w-16 h-7 text-emerald" viewBox="0 0 64 28" fill="none" aria-hidden="true">
                  <path
                    d="M2 24 L14 19 L26 21 L38 12 L50 14 L62 4"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <span className="font-body text-mono-sm text-on-surface-muted">{activeBusiness.radius_label}</span>
            </article>

            <article className="col-span-12 sm:col-span-6 lg:col-span-3 bg-surface border border-border-stone rounded-lg p-5 shadow-[0_2px_12px_rgba(28,25,23,0.04)] hover:-translate-y-1 hover:-rotate-[0.3deg] transition-transform duration-200 flex flex-col justify-between gap-3">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-micro uppercase tracking-wider text-on-surface-muted">
                  WhatsApp Inquiries
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-soft text-on-emerald-soft font-mono text-mono-sm tabular-nums">
                  {simulation.kpis.inquiries_delta}
                </span>
              </div>
              <div className="flex items-end justify-between gap-2">
                <span className="font-kpi text-kpi-hero text-on-surface tabular-nums">
                  {simulation.kpis.inquiries}
                </span>
                <span className="w-8 h-8 rounded-full bg-emerald-soft text-on-emerald-soft flex items-center justify-center">
                  <MessageCircle className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                </span>
              </div>
              <span className="font-body text-mono-sm text-on-surface-muted">Direct reply &amp; click-to-chat</span>
            </article>

            <article className="col-span-12 sm:col-span-6 lg:col-span-3 bg-surface border border-border-stone rounded-lg p-5 shadow-[0_2px_12px_rgba(28,25,23,0.04)] hover:-translate-y-1 hover:-rotate-[0.3deg] transition-transform duration-200 flex flex-col justify-between gap-3">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-micro uppercase tracking-wider text-on-surface-muted">
                  Offer Redemptions
                </span>
                <span className="px-2 py-0.5 rounded-full bg-marigold-soft text-on-marigold-soft font-mono text-mono-sm tabular-nums">
                  {simulation.kpis.conversion_label}
                </span>
              </div>
              <div className="flex items-end justify-between gap-2">
                <span className="font-kpi text-kpi-hero text-on-surface tabular-nums">
                  {simulation.kpis.redemptions_label}
                </span>
              </div>
              <span className="font-body text-mono-sm text-on-surface-muted">{activeBusiness.default_offer_label}</span>
            </article>

            <article className="col-span-12 sm:col-span-6 lg:col-span-3 bg-surface border border-border-stone rounded-lg p-5 shadow-[0_2px_12px_rgba(28,25,23,0.04)] hover:-translate-y-1 hover:-rotate-[0.3deg] transition-transform duration-200 flex flex-col justify-between gap-3">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-micro uppercase tracking-wider text-on-surface-muted">
                  Estimated ROI
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-soft text-on-emerald-soft font-mono text-mono-sm tabular-nums">
                  {simulation.kpis.roi_badge}
                </span>
              </div>
              <div className="flex items-end justify-between gap-2">
                <span className="font-kpi text-kpi-hero text-on-surface tabular-nums">
                  {simulation.kpis.revenue_formatted}
                </span>
              </div>
              <span className="font-body text-mono-sm text-on-surface-muted">Simulated 7-day net lift</span>
            </article>

            {/* ROW 2: Recharts 7-Day Campaign Performance Chart (7 cols) */}
            <div className="col-span-12 lg:col-span-7 bg-surface border border-border-stone rounded-lg p-6 shadow-[0_2px_12px_rgba(28,25,23,0.04)] flex flex-col justify-between gap-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-title text-title-lg text-on-surface">7-Day Campaign Performance</h3>
                    <span className="px-2 py-0.5 rounded-full bg-surface-tinted border border-border-stone font-mono text-mono-sm text-on-surface-muted">
                      Simulated data
                    </span>
                  </div>
                  <p className="font-body text-body-md text-on-surface-muted">
                    WhatsApp Broadcasts vs. Instagram Posts (Mon–Sun)
                  </p>
                </div>

                {/* Channel Filter Pills */}
                <div className="inline-flex p-1 rounded-md bg-surface-tinted border border-border-stone gap-1">
                  {(
                    [
                      { id: 'all', label: 'All' },
                      { id: 'wa', label: 'WhatsApp' },
                      { id: 'ig', label: 'Instagram' },
                    ] as const
                  ).map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setChartFilter(f.id)}
                      className={`px-2.5 py-1 rounded-sm font-label text-mono-sm transition-colors ${
                        chartFilter === f.id
                          ? 'bg-surface text-on-surface shadow-sm'
                          : 'text-on-surface-muted hover:text-on-surface'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Active Highlight Pill */}
              <div className="inline-flex self-start items-center gap-2.5 px-3.5 py-2 rounded-md bg-spotlight text-on-spotlight border border-spotlight-border shadow-md">
                <span className="w-2 h-2 rounded-full bg-emerald shrink-0" />
                <span className="font-mono text-mono-sm tabular-nums">
                  {fridayPoint?.tooltipLabel || 'Fri 6:00 PM • 68 WhatsApp Clicks • ₹9,400 Est. Sales'}
                </span>
              </div>

              {/* Interactive Recharts AreaChart */}
              <div className="w-full h-60">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="waFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#059669" stopOpacity={0.26} />
                        <stop offset="95%" stopColor="#059669" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="igFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#EA580C" stopOpacity={0.2} />
                        <stop offset="95%" stopColor="#EA580C" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="4 4" stroke="#E7E5E4" vertical={false} />
                    <XAxis
                      dataKey="day"
                      tick={{ fill: '#57534E', fontSize: 12, fontFamily: 'Plus Jakarta Sans' }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      tickFormatter={(v) => `₹${Math.round(Number(v) / 1000)}k`}
                      tick={{ fill: '#57534E', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                      axisLine={false}
                      tickLine={false}
                      width={46}
                    />
                    <Tooltip content={<ChartTooltip />} />
                    {(chartFilter === 'all' || chartFilter === 'ig') && (
                      <Area
                        type="monotone"
                        dataKey="instagramSales"
                        name="Instagram"
                        stroke="#EA580C"
                        strokeWidth={2.5}
                        fill="url(#igFill)"
                        animationDuration={450}
                      />
                    )}
                    {(chartFilter === 'all' || chartFilter === 'wa') && (
                      <Area
                        type="monotone"
                        dataKey="whatsappSales"
                        name="WhatsApp"
                        stroke="#059669"
                        strokeWidth={2.5}
                        fill="url(#waFill)"
                        animationDuration={450}
                      />
                    )}
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              {/* Legend */}
              <div className="flex flex-wrap items-center gap-6 pt-2 border-t border-border-stone">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-emerald" />
                  <span className="font-body text-body-medium text-on-surface">
                    WhatsApp Broadcasts (2.4x conv.)
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-primary" />
                  <span className="font-body text-body-medium text-on-surface">Instagram Posts &amp; Reels</span>
                </div>
              </div>
            </div>

            {/* ROW 2: AI Optimization Coach (5 cols) */}
            <div className="col-span-12 lg:col-span-5 bg-spotlight text-on-spotlight border border-spotlight-border rounded-lg p-6 flex flex-col justify-between gap-5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-marigold" strokeWidth={1.75} aria-hidden="true" />
                  <h3 className="font-title text-title-lg text-on-spotlight">AI Optimization Coach</h3>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-spotlight-border text-on-spotlight font-mono text-mono-sm">
                  {insights.length} Insights
                </span>
              </div>

              <div className="flex flex-col gap-4">
                {insights.map((ins, idx) => {
                  const isApplied = appliedOptimizations.includes(ins.id);
                  const isTiming = ins.cta_type === 'apply_planner' || idx === 0;
                  return (
                    <div
                      key={ins.id}
                      className="p-4 rounded-md bg-spotlight-border/60 border border-spotlight-border flex flex-col gap-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`px-2.5 py-0.5 rounded-full font-label text-mono-sm font-semibold ${
                            isTiming
                              ? 'bg-marigold-soft text-on-marigold-soft'
                              : 'bg-emerald-soft text-on-emerald-soft'
                          }`}
                        >
                          {ins.badge}
                        </span>
                        <span className="font-mono text-mono-sm text-spotlight-muted">{ins.category}</span>
                      </div>
                      <p className="font-body text-body-md text-on-spotlight leading-relaxed">
                        {ins.finding} {ins.action}
                      </p>
                      <div>
                        {isTiming ? (
                          <button
                            type="button"
                            onClick={() => onApplyInsight(ins)}
                            disabled={isApplied}
                            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md font-label text-mono-sm transition-all duration-state-change ${
                              isApplied
                                ? 'bg-emerald-soft text-on-emerald-soft cursor-default'
                                : 'bg-primary-hover text-surface hover:bg-primary hover:text-on-primary'
                            }`}
                          >
                            <span>{isApplied ? 'Applied to Planner ✓' : 'Apply to Planner →'}</span>
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => onPrefillOfferCopy(ins.recommended_product, ins.recommended_price)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md border border-spotlight-muted/40 text-on-spotlight hover:bg-spotlight-border font-label text-mono-sm transition-all duration-state-change"
                          >
                            <span>Generate Offer Copy →</span>
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
