import { useState } from 'react';
import { ArrowRight, Clock, IndianRupee, MessageCircle, TrendingUp } from 'lucide-react';
import { HERO_PREVIEW_DATA } from '../data/demoSeeds';
import { Business, LanguageCode } from '../types';

interface HeroSectionProps {
  activeBusiness: Business;
  language: LanguageCode;
  onSelectDemoBusiness: (key: 'cafe' | 'boutique' | 'baker') => void;
  onChangeLanguage: (lang: LanguageCode) => void;
  onLaunchDemo: () => void;
}

export function HeroSection({
  activeBusiness,
  language,
  onSelectDemoBusiness,
  onChangeLanguage,
  onLaunchDemo,
}: HeroSectionProps) {
  const [channel, setChannel] = useState<'whatsapp' | 'reel' | 'offer'>('whatsapp');

  const demoKey: 'cafe' | 'boutique' | 'baker' =
    activeBusiness.key === 'boutique' || activeBusiness.key === 'baker' ? activeBusiness.key : 'cafe';

  const preview = HERO_PREVIEW_DATA[demoKey];
  const isCustom = activeBusiness.key === 'custom';
  const heroProd = activeBusiness.products[0];

  const previewLoc = isCustom ? `${activeBusiness.locality}` : preview.loc;
  const previewTitle = isCustom
    ? `${heroProd?.name || activeBusiness.name} @ ₹${heroProd?.price_inr || 199}`
    : preview.title;
  const previewCopy = isCustom
    ? language === 'hi'
      ? `"${activeBusiness.locality} में ${activeBusiness.name} का स्पेशल ऑफर: ${heroProd?.name || 'कॉम्बो'} सिर्फ़ ₹${heroProd?.price_inr || 199} में! आज शाम 7 बजे से पहले आएं।"`
      : language === 'en'
        ? `"Visit ${activeBusiness.name} in ${activeBusiness.locality} before 7 PM today for ${heroProd?.name || 'our signature special'} at just ₹${heroProd?.price_inr || 199}."`
        : `"${activeBusiness.locality} mein aaj shaam 7 PM se pehle ${activeBusiness.name} aao aur pao ${heroProd?.name || 'special combo'} sirf ₹${heroProd?.price_inr || 199} mein!"`
    : preview[channel][language];

  const channelLabels = {
    whatsapp: 'WhatsApp Broadcast • 6:00 PM',
    reel: 'Instagram Reel Script • 20s',
    offer: 'Festive Combo Offer',
  };

  const langNames: Record<LanguageCode, string> = {
    hinglish: 'Hinglish',
    en: 'English',
    hi: 'हिंदी',
  };

  const cycleLang = () => {
    const order: LanguageCode[] = ['hinglish', 'en', 'hi'];
    const next = order[(order.indexOf(language) + 1) % order.length];
    onChangeLanguage(next);
  };

  return (
    <section>
      <div className="max-w-7xl mx-auto py-12 px-6">
        <div className="grid grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column (60% -> 7 cols on desktop) */}
          <div className="col-span-12 lg:col-span-7 flex flex-col items-start gap-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface border border-border-stone shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald animate-pulse" />
              <span className="font-label text-label-micro uppercase tracking-wider text-on-surface-muted">
                Built for Indian SMBs • English, Hinglish &amp; Hindi
              </span>
            </div>

            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
              Write WhatsApp promos, plan festival offers, and track what sells—in 2 minutes.
            </h1>

            <p className="font-body text-title-md text-on-surface-muted max-w-prose text-pretty">
              Enter your shop and products once. MarketMate AI creates ready-to-post WhatsApp broadcasts and Instagram
              captions, identifies your best local customer groups, and shows which discounts drive the most orders.
            </p>

            {/* Dual CTA Row */}
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onLaunchDemo}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-primary-hover text-surface hover:bg-primary hover:text-on-primary border-2 border-on-canvas shadow-[3px_3px_0px_#18181B] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none font-label text-label-lg transition-all duration-state-change"
              >
                <span>☕ Try Live Indiranagar Café Demo</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </button>
              <a
                href="#onboarding"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-surface text-on-surface border border-border-stone hover:bg-surface-tinted font-label text-label-lg transition-all duration-state-change hover:-translate-y-0.5"
              >
                <span>Set Up My Business</span>
              </a>
            </div>

            {/* Compact Value Strip */}
            <div className="pt-2 flex flex-wrap items-center gap-y-2 gap-x-5 text-on-surface-muted">
              <div className="flex items-center gap-2">
                <IndianRupee className="w-4 h-4 text-primary-hover" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-body text-body-medium text-on-surface tabular-nums">
                  Save ₹25,000/mo vs. agencies
                </span>
              </div>
              <span className="hidden sm:inline-block h-4 w-px bg-border-stone" aria-hidden="true" />
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-primary-hover" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-body text-body-medium text-on-surface">2-Min Campaign Launch</span>
              </div>
              <span className="hidden sm:inline-block h-4 w-px bg-border-stone" aria-hidden="true" />
              <div className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-emerald" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-body text-body-medium text-on-surface">WhatsApp + Instagram Ready</span>
              </div>
            </div>
          </div>

          {/* Right Column (40% -> 5 cols on desktop): Deep Espresso Obsidian Live Preview Card */}
          <div className="col-span-12 lg:col-span-5 relative pt-3">
            <div className="absolute -top-2 right-4 z-10 -rotate-2 px-3.5 py-1.5 rounded-full bg-marigold-soft text-on-marigold-soft border-2 border-on-canvas shadow-[2px_2px_0px_#18181B] font-mono text-mono-sm font-semibold tabular-nums">
              ✦ No Agency Needed • ₹10/day
            </div>

            <div className="bg-spotlight text-on-spotlight border border-spotlight-border rounded-lg p-6 lg:p-8 shadow-[0_12px_32px_rgba(28,25,23,0.12)] flex flex-col gap-5">
              {/* Business Selector Pills */}
              <div className="flex flex-wrap items-center gap-2 pt-1" role="group" aria-label="Select demo business">
                {(
                  [
                    { key: 'cafe', label: '☕ Brew & Bake Café' },
                    { key: 'boutique', label: '👗 Jaipur Ethnic Studio' },
                    { key: 'baker', label: '🧁 Mumbai Home Baker' },
                  ] as const
                ).map((item) => {
                  const isActive = activeBusiness.key === item.key;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => onSelectDemoBusiness(item.key)}
                      className={`px-3 py-1.5 rounded-full font-label text-mono-sm transition-all duration-state-change ${
                        isActive
                          ? 'bg-primary-hover text-surface'
                          : 'bg-spotlight-border text-spotlight-muted hover:text-on-spotlight'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>

              {/* Channel Toggle + Language Pill */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-spotlight-border">
                <div className="flex items-center gap-1.5">
                  {(
                    [
                      { id: 'whatsapp', label: 'WhatsApp Promo' },
                      { id: 'reel', label: 'Instagram Reel' },
                      { id: 'offer', label: 'Festive Offer' },
                    ] as const
                  ).map((ch) => (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => setChannel(ch.id)}
                      className={`px-2.5 py-1 rounded-sm font-label text-mono-sm transition-colors ${
                        channel === ch.id
                          ? 'bg-emerald-soft text-on-emerald-soft'
                          : 'text-spotlight-muted hover:text-on-spotlight'
                      }`}
                    >
                      {ch.label}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={cycleLang}
                  aria-label="Switch preview language"
                  className="px-2.5 py-1 rounded-full border border-spotlight-border text-on-spotlight font-mono text-mono-sm hover:bg-spotlight-border transition-colors"
                >
                  {langNames[language]}
                </button>
              </div>

              {/* Authentic WhatsApp / Instagram Preview Body */}
              <div className="bg-surface text-on-surface rounded-md p-4 border border-border-stone flex flex-col gap-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-label text-mono-sm text-on-emerald-soft bg-emerald-soft px-2 py-0.5 rounded-full">
                    {channelLabels[channel]}
                  </span>
                  <span className="font-mono text-mono-sm text-on-surface-muted">{previewLoc}</span>
                </div>
                <h2 className="font-title text-title-md text-on-surface">{previewTitle}</h2>
                <p
                  className={`font-body text-body-md text-on-surface-muted leading-relaxed ${
                    language === 'hi' ? 'font-devanagari' : ''
                  }`}
                >
                  {previewCopy}
                </p>
                <div className="pt-2 border-t border-dashed border-border-stone flex items-center justify-between text-mono-sm font-mono">
                  <span className="text-on-surface-muted">CTA: Reply &quot;COMBO&quot;</span>
                  <span className="text-primary-hover font-semibold">Valid Today 4–7 PM</span>
                </div>
              </div>

              {/* Floating Emerald ROI Badge */}
              <div className="flex items-center justify-between gap-3 px-4 py-3 rounded-md bg-emerald-soft text-on-emerald-soft border border-emerald/20">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald animate-pulse shrink-0" />
                  <TrendingUp className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                  <span className="font-label text-body-medium">Projected Weekend Lift</span>
                </div>
                <span className="font-mono text-mono-md font-semibold tabular-nums">
                  {isCustom ? '+₹12,400 (+2.2x)' : preview.roi}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
