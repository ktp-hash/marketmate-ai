import { CalendarPlus, Copy, ExternalLink, RefreshCw, ShieldAlert, ShieldCheck, Sparkles } from 'lucide-react';
import { formatINR } from '../data/demoSeeds';
import { Business, GeneratedContentKit, LanguageCode } from '../types';

interface ContentStudioProps {
  activeBusiness: Business;
  language: LanguageCode;
  selectedProduct: string;
  selectedGoal: string;
  selectedSegment: string;
  offerPrice: number;
  activeTab: 'whatsapp' | 'instagram' | 'reel' | 'poster';
  generatedKit: GeneratedContentKit | null;
  isGenerating: boolean;
  onChangeProduct: (prod: string) => void;
  onChangeGoal: (goal: string) => void;
  onChangeSegment: (seg: string) => void;
  onChangePrice: (price: number) => void;
  onChangeLanguage: (lang: LanguageCode) => void;
  onChangeTab: (tab: 'whatsapp' | 'instagram' | 'reel' | 'poster') => void;
  onGenerateKit: () => void;
  onRegenerateHook: () => void;
  onToast: (msg: string) => void;
}

export function ContentStudio({
  activeBusiness,
  language,
  selectedProduct,
  selectedGoal,
  selectedSegment,
  offerPrice,
  activeTab,
  generatedKit,
  isGenerating,
  onChangeProduct,
  onChangeGoal,
  onChangeSegment,
  onChangePrice,
  onChangeLanguage,
  onChangeTab,
  onGenerateKit,
  onRegenerateHook,
  onToast,
}: ContentStudioProps) {
  const products = activeBusiness.products;
  const segments = activeBusiness.segments;
  const matchedProd = products.find((p) => p.name === selectedProduct) || products[0];
  const basePrice = matchedProd?.price_inr || 199;
  const minSlider = Math.max(49, Math.round(basePrice * 0.6));
  const maxSlider = Math.max(minSlider + 150, Math.round(basePrice * 1.8));

  const langLabel = language === 'hi' ? 'हिंदी' : language === 'en' ? 'English' : 'Hinglish';
  const tabLabel =
    activeTab === 'whatsapp'
      ? 'WhatsApp'
      : activeTab === 'instagram'
        ? 'Instagram'
        : activeTab === 'reel'
          ? '20s Reel'
          : 'Poster Copy';

  const getPlainTextForCopy = () => {
    if (!generatedKit) return '';
    if (activeTab === 'whatsapp') {
      const w = generatedKit.whatsapp_broadcast;
      return `${w.hook}\n\n${w.body}\n\n${w.cta}`;
    }
    if (activeTab === 'instagram') {
      const ig = generatedKit.instagram_caption;
      return `${ig.headline}\n\n${ig.caption}\n\n${ig.hashtags.join(' ')}`;
    }
    if (activeTab === 'reel') {
      const r = generatedKit.reel_script_20s;
      return `${r.hook}\n\n${r.scenes.map((s) => `[${s.time}] ${s.visual} — "${s.voiceover}"`).join('\n')}\n\n${r.cta}`;
    }
    const p = generatedKit.promo_poster_copy;
    return `${p.badge}\n${p.headline} — ${p.price_tag}\n${p.subtext}\n${p.footer_cta}`;
  };

  const handleCopy = () => {
    const text = getPlainTextForCopy();
    if (navigator.clipboard && text) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    onToast('Copied promo copy to clipboard');
  };

  const handleOpenWhatsApp = () => {
    const text = encodeURIComponent(getPlainTextForCopy());
    window.open(`https://wa.me/?text=${text}`, '_blank', 'noopener,noreferrer');
    onToast('Opened WhatsApp with pre-filled broadcast');
  };

  const guardrail = generatedKit?.discount_guardrail_check;

  return (
    <section id="content-studio" className="max-w-7xl mx-auto px-6 py-8">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="font-label text-label-micro uppercase tracking-wider text-primary-hover">
            Module A • AI Content Studio
          </span>
          <h2 className="font-headline text-headline-lg text-on-surface mt-1">
            Zero-Jargon Promo &amp; Reel Builder
          </h2>
        </div>
        <p className="font-body text-body-md text-on-surface-muted max-w-md">
          Pick a product, goal, and language—get ready-to-send WhatsApp broadcasts, Instagram captions, and 20-second
          Reel scripts.
        </p>
      </div>

      <div className="bg-surface border border-border-stone rounded-xl p-6 lg:p-8 shadow-[0_2px_12px_rgba(28,25,23,0.04)] grid grid-cols-12 gap-8 items-start">
        {/* Left Input Pane */}
        <div className="col-span-12 lg:col-span-6 flex flex-col gap-5">
          {/* Product Selector */}
          <div>
            <label htmlFor="studio-product" className="block font-label text-label-lg text-on-surface mb-2">
              Hero Product / Combo
            </label>
            <select
              id="studio-product"
              value={selectedProduct}
              onChange={(e) => {
                const name = e.target.value;
                onChangeProduct(name);
                const found = products.find((p) => p.name === name);
                if (found) onChangePrice(found.price_inr);
              }}
              className="w-full rounded-md border border-border-stone bg-surface-tinted px-4 py-2.5 font-body text-body-md text-on-surface focus:border-primary focus:ring-primary"
            >
              {products.map((p) => (
                <option key={p.id} value={p.name}>
                  {p.name} ({formatINR(p.price_inr)})
                </option>
              ))}
            </select>
          </div>

          {/* Campaign Goal Pills */}
          <div>
            <span className="block font-label text-label-lg text-on-surface mb-2">Campaign Goal</span>
            <div className="flex flex-wrap gap-2">
              {['Boost Footfall', 'Clear Stock', 'Festive Rush'].map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => onChangeGoal(g)}
                  className={`px-3.5 py-2 rounded-full font-label text-body-medium border transition-colors ${
                    selectedGoal === g
                      ? 'bg-primary-soft text-on-primary-soft border-primary'
                      : 'bg-surface text-on-surface-muted border-border-stone hover:bg-surface-tinted'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          {/* Target Audience Dropdown */}
          <div>
            <label htmlFor="studio-audience" className="block font-label text-label-lg text-on-surface mb-2">
              Target Customer Segment
            </label>
            <select
              id="studio-audience"
              value={selectedSegment}
              onChange={(e) => onChangeSegment(e.target.value)}
              className="w-full rounded-md border border-border-stone bg-surface-tinted px-4 py-2.5 font-body text-body-md text-on-surface focus:border-primary focus:ring-primary"
            >
              {segments.map((s) => (
                <option key={s.id} value={s.name}>
                  {s.emoji} {s.name} ({s.match_pct}% match)
                </option>
              ))}
            </select>
          </div>

          {/* Discount / Offer Price Slider + INR Guardrail */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label htmlFor="studio-price" className="font-label text-label-lg text-on-surface">
                Combo Offer Price
              </label>
              <span className="font-mono text-mono-md font-semibold text-primary-hover tabular-nums">
                {formatINR(offerPrice)}
              </span>
            </div>
            <input
              id="studio-price"
              type="range"
              min={minSlider}
              max={maxSlider}
              step={10}
              value={Math.min(maxSlider, Math.max(minSlider, offerPrice))}
              onChange={(e) => onChangePrice(Number(e.target.value))}
              className="w-full accent-primary cursor-pointer"
            />
            <div className="flex justify-between font-mono text-mono-sm text-on-surface-muted mt-1 tabular-nums">
              <span>{formatINR(minSlider)}</span>
              <span>Guardrail: ≤30% discount</span>
              <span>{formatINR(maxSlider)}</span>
            </div>
            {guardrail && (
              <div
                className={`mt-2 flex items-center gap-2 px-3 py-1.5 rounded-md font-mono text-[12px] ${
                  guardrail.guardrail_passed
                    ? 'bg-emerald-soft text-on-emerald-soft'
                    : 'bg-marigold-soft text-on-marigold-soft'
                }`}
              >
                {guardrail.guardrail_passed ? (
                  <ShieldCheck className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                ) : (
                  <ShieldAlert className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                )}
                <span>{guardrail.guardrail_note}</span>
              </div>
            )}
          </div>

          {/* Language Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <span className="font-label text-label-lg text-on-surface">Output Language</span>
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
                  onClick={() => onChangeLanguage(l.id)}
                  className={`px-3 py-1 rounded-sm text-mono-sm transition-colors ${l.cls} ${
                    language === l.id ? 'bg-surface text-on-surface shadow-sm' : 'text-on-surface-muted'
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>

          {/* Generate CTA */}
          <button
            type="button"
            onClick={onGenerateKit}
            disabled={isGenerating}
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-primary-hover text-surface hover:bg-primary hover:text-on-primary border-2 border-on-canvas shadow-[3px_3px_0px_#18181B] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none font-label text-label-lg transition-all duration-state-change disabled:opacity-70"
          >
            <Sparkles className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            <span>{isGenerating ? 'Generating AI Kit...' : 'Generate Campaign Kit'}</span>
          </button>
        </div>

        {/* Right Live Preview Stage: Interactive Mobile Device Frame */}
        <div className="col-span-12 lg:col-span-6 flex flex-col items-center p-4 lg:p-6 rounded-xl bg-canvas bg-[radial-gradient(#E5E0D8_1.15px,transparent_1.15px)] [background-size:20px_20px] border border-border-stone">
          <div className="w-full max-w-lg flex flex-col gap-4">
            {/* Tabs inside Preview */}
            <div
              role="tablist"
              aria-label="Preview channels"
              className="grid grid-cols-2 sm:grid-cols-4 p-1 rounded-md bg-surface border border-border-stone gap-1 shadow-sm"
            >
              {(
                [
                  { id: 'whatsapp', label: 'WhatsApp' },
                  { id: 'instagram', label: 'Instagram' },
                  { id: 'reel', label: '20s Reel' },
                  { id: 'poster', label: 'Promo Poster' },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === t.id}
                  onClick={() => onChangeTab(t.id)}
                  className={`px-2 py-1.5 rounded-sm font-label text-mono-sm transition-colors ${
                    activeTab === t.id
                      ? 'bg-primary-soft text-on-primary-soft'
                      : 'text-on-surface-muted hover:text-on-surface'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* Realistic Rounded Smartphone Bezel */}
            <div className="rounded-xl border-4 border-spotlight bg-spotlight p-2 shadow-xl">
              <div className="bg-surface rounded-lg overflow-hidden flex flex-col justify-between min-h-[300px]">
                {/* Authentic WhatsApp Green Header Bar (#075E54) */}
                <div
                  className="px-4 py-3 flex items-center justify-between text-surface"
                  style={{ backgroundColor: '#075E54' }}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-full bg-marigold-soft text-on-marigold-soft flex items-center justify-center font-headline text-body-medium font-bold">
                      {activeBusiness.emoji}
                    </span>
                    <div>
                      <p className="font-title text-body-medium text-surface leading-tight">{activeBusiness.name}</p>
                      <p className="font-mono text-[11px] text-emerald-soft/90">
                        {tabLabel} • {langLabel}
                      </p>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-soft text-on-emerald-soft font-mono text-[11px] font-semibold">
                    Live
                  </span>
                </div>

                {/* Message Bubble Well */}
                <div className="p-5 flex-1 flex flex-col justify-between gap-4 bg-canvas/50">
                  {generatedKit ? (
                    <div
                      className={`bg-surface border border-border-stone rounded-lg p-4 shadow-sm font-body text-body-md text-on-surface leading-relaxed ${
                        language === 'hi' ? 'font-devanagari' : ''
                      }`}
                    >
                      {activeTab === 'whatsapp' && (
                        <>
                          <p className="font-semibold mb-2">{generatedKit.whatsapp_broadcast.hook}</p>
                          <p className="text-on-surface-muted mb-3">{generatedKit.whatsapp_broadcast.body}</p>
                          <p className="font-mono text-mono-sm text-on-emerald-soft">
                            {generatedKit.whatsapp_broadcast.cta}
                          </p>
                        </>
                      )}

                      {activeTab === 'instagram' && (
                        <>
                          <p className="font-semibold mb-2">{generatedKit.instagram_caption.headline}</p>
                          <p className="text-on-surface-muted mb-3">{generatedKit.instagram_caption.caption}</p>
                          <p className="font-mono text-mono-sm text-primary-hover">
                            {generatedKit.instagram_caption.hashtags.join(' ')}
                          </p>
                        </>
                      )}

                      {activeTab === 'reel' && (
                        <div className="flex flex-col gap-2.5">
                          <p className="font-semibold text-primary-hover">{generatedKit.reel_script_20s.hook}</p>
                          {generatedKit.reel_script_20s.scenes.map((sc) => (
                            <div
                              key={sc.time}
                              className="p-2.5 rounded-sm bg-surface-tinted border border-border-stone text-[13px]"
                            >
                              <span className="font-mono font-semibold text-on-surface">{sc.time}: </span>
                              <span className="text-on-surface-muted">{sc.visual}</span>
                              <p className="mt-1 text-on-surface italic">&ldquo;{sc.voiceover}&rdquo;</p>
                            </div>
                          ))}
                          <p className="font-mono text-mono-sm text-on-emerald-soft">
                            {generatedKit.reel_script_20s.cta}
                          </p>
                        </div>
                      )}

                      {activeTab === 'poster' && (
                        <div className="p-5 rounded-md bg-spotlight text-on-spotlight text-center border-2 border-dashed border-marigold">
                          <p className="font-mono text-mono-sm text-marigold uppercase tracking-wider">
                            {generatedKit.promo_poster_copy.badge}
                          </p>
                          <p className="font-headline text-title-lg mt-1.5">
                            {generatedKit.promo_poster_copy.headline}
                          </p>
                          <p className="font-kpi text-kpi-hero text-emerald mt-2 tabular-nums">
                            {generatedKit.promo_poster_copy.price_tag}
                          </p>
                          <p className="font-body text-mono-sm text-spotlight-muted mt-1.5">
                            {generatedKit.promo_poster_copy.subtext}
                          </p>
                          <p className="mt-3 pt-2 border-t border-dashed border-spotlight-border font-mono text-[11px] text-marigold">
                            {generatedKit.promo_poster_copy.footer_cta}
                          </p>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="bg-surface border border-border-stone rounded-lg p-6 text-center text-on-surface-muted">
                      Generating campaign preview...
                    </div>
                  )}

                  {/* Instant Action Bar */}
                  <div className="pt-3 border-t border-dashed border-border-stone flex flex-wrap items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-surface hover:bg-surface-tinted border border-border-stone text-on-surface font-label text-mono-sm transition-colors"
                    >
                      <Copy className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                      <span>Copy Text</span>
                    </button>
                    <button
                      type="button"
                      onClick={onRegenerateHook}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-surface hover:bg-surface-tinted border border-border-stone text-on-surface font-label text-mono-sm transition-colors"
                    >
                      <RefreshCw className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                      <span>Regenerate Hook</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleOpenWhatsApp}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-emerald-soft text-on-emerald-soft hover:bg-emerald hover:text-on-emerald font-label text-mono-sm transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                      <span>WhatsApp</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onToast('Scheduled to Friday 6:00 PM Calendar')}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-surface hover:bg-surface-tinted border border-border-stone text-on-surface font-label text-mono-sm transition-colors"
                    >
                      <CalendarPlus className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                      <span>Schedule</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
