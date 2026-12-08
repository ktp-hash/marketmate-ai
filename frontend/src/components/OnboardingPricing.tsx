import { FormEvent, useEffect, useState } from 'react';
import { Check, Plus, ShieldCheck, Store, Trash2 } from 'lucide-react';
import { formatINR } from '../data/demoSeeds';
import { Business, LanguageCode } from '../types';
import { sanitizePositiveNumber, sanitizeText } from '../utils/sanitize';

interface OnboardingPricingProps {
  activeBusiness: Business;
  language: LanguageCode;
  onCreateCustomBusiness: (payload: {
    name: string;
    category: string;
    city: string;
    locality: string;
    vibe: string;
    language: LanguageCode;
    heroProductName: string;
    heroProductPrice: number;
  }) => Promise<void>;
  onAddProduct: (payload: {
    name: string;
    price_inr: number;
    margin_pct: number;
    description: string;
    is_hero: boolean;
  }) => Promise<void>;
  onDeleteProduct: (productId: string) => Promise<void>;
  onToast: (msg: string) => void;
}

const CATEGORIES = [
  'Specialty Café / Bakery',
  'Ethnic Boutique / Apparel',
  'Home Baker / Cloud Kitchen',
  'Kirana / Local Retail',
];

const VIBES = ['Cozy & Hip', 'Traditional', 'Budget-Friendly'];

export function OnboardingPricing({
  activeBusiness,
  language,
  onCreateCustomBusiness,
  onAddProduct,
  onDeleteProduct,
  onToast,
}: OnboardingPricingProps) {
  const [name, setName] = useState(activeBusiness.name);
  const [category, setCategory] = useState(activeBusiness.category);
  const [city, setCity] = useState(activeBusiness.city);
  const [locality, setLocality] = useState(activeBusiness.locality);
  const [vibe, setVibe] = useState(activeBusiness.vibe);
  const [heroProductName, setHeroProductName] = useState(activeBusiness.products[0]?.name || '');
  const [heroProductPrice, setHeroProductPrice] = useState(activeBusiness.products[0]?.price_inr || 199);
  const [isSaving, setIsSaving] = useState(false);

  const [newProdName, setNewProdName] = useState('');
  const [newProdPrice, setNewProdPrice] = useState(249);
  const [newProdMargin, setNewProdMargin] = useState(60);

  useEffect(() => {
    setName(activeBusiness.name);
    setCategory(activeBusiness.category);
    setCity(activeBusiness.city);
    setLocality(activeBusiness.locality);
    setVibe(activeBusiness.vibe);
    setHeroProductName(activeBusiness.products[0]?.name || '');
    setHeroProductPrice(activeBusiness.products[0]?.price_inr || 199);
  }, [activeBusiness]);

  const handleSaveShop = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !locality.trim()) {
      onToast('Please enter your Business Name and Locality');
      return;
    }
    setIsSaving(true);
    try {
      const cleanName = sanitizeText(name, 80);
      const cleanCity = sanitizeText(city, 50) || 'Bengaluru';
      const cleanLocality = sanitizeText(locality, 60);
      const cleanHero = sanitizeText(heroProductName, 100) || `${cleanName} Combo`;
      await onCreateCustomBusiness({
        name: cleanName,
        category,
        city: cleanCity,
        locality: cleanLocality,
        vibe,
        language,
        heroProductName: cleanHero,
        heroProductPrice: sanitizePositiveNumber(heroProductPrice, 199, 10, 100000),
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleAddProduct = async (e: FormEvent) => {
    e.preventDefault();
    const cleanProd = sanitizeText(newProdName, 100);
    if (!cleanProd) {
      onToast('Enter a product name first');
      return;
    }
    await onAddProduct({
      name: cleanProd,
      price_inr: sanitizePositiveNumber(newProdPrice, 199, 5, 100000),
      margin_pct: sanitizePositiveNumber(newProdMargin, 60, 5, 95),
      description: `Added for ${activeBusiness.name}`,
      is_hero: false,
    });
    setNewProdName('');
  };

  return (
    <section id="onboarding" className="max-w-7xl mx-auto px-6 py-8 flex flex-col gap-10">
      {/* 60-Second Onboarding + Product Catalog Card */}
      <div className="bg-surface border border-border-stone rounded-xl p-6 lg:p-8 shadow-[0_2px_12px_rgba(28,25,23,0.04)] flex flex-col gap-8">
        <form onSubmit={handleSaveShop} className="grid grid-cols-12 gap-6 items-start">
          <div className="col-span-12 lg:col-span-5 flex flex-col gap-3">
            <span className="font-label text-label-micro uppercase tracking-wider text-primary-hover">
              Module C • 60-Second Onboarding
            </span>
            <h2 className="font-headline text-headline-md text-on-surface">
              Set Up Once. Every AI Campaign Speaks Your Shop&apos;s Voice.
            </h2>
            <p className="font-body text-body-md text-on-surface-muted">
              No marketing skills needed. Enter your shop details or load a demo shop to tailor every WhatsApp message,
              offer, and festival plan.
            </p>
            <div className="pt-2">
              <button
                type="submit"
                disabled={isSaving}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-primary-hover text-surface hover:bg-primary hover:text-on-primary border-2 border-on-canvas shadow-[3px_3px_0px_#18181B] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none font-label text-label-lg transition-all"
              >
                <Store className="w-4 h-4" strokeWidth={1.75} />
                <span>{isSaving ? 'Saving Shop...' : 'Save & Activate My Shop'}</span>
              </button>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="ob-name" className="block font-label text-mono-sm text-on-surface-muted mb-1">
                Business Name
              </label>
              <input
                id="ob-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-md border border-border-stone bg-surface-tinted px-3.5 py-2 font-body text-body-md text-on-surface"
              />
            </div>

            <div>
              <label htmlFor="ob-cat" className="block font-label text-mono-sm text-on-surface-muted mb-1">
                Category
              </label>
              <select
                id="ob-cat"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-md border border-border-stone bg-surface-tinted px-3.5 py-2 font-body text-body-md text-on-surface"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="ob-loc" className="block font-label text-mono-sm text-on-surface-muted mb-1">
                Locality (e.g., Indiranagar)
              </label>
              <input
                id="ob-loc"
                type="text"
                value={locality}
                onChange={(e) => setLocality(e.target.value)}
                className="w-full rounded-md border border-border-stone bg-surface-tinted px-3.5 py-2 font-body text-body-md text-on-surface"
              />
            </div>

            <div>
              <label htmlFor="ob-city" className="block font-label text-mono-sm text-on-surface-muted mb-1">
                City
              </label>
              <input
                id="ob-city"
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full rounded-md border border-border-stone bg-surface-tinted px-3.5 py-2 font-body text-body-md text-on-surface"
              />
            </div>

            <div>
              <label htmlFor="ob-hero-prod" className="block font-label text-mono-sm text-on-surface-muted mb-1">
                Hero Product / Combo
              </label>
              <input
                id="ob-hero-prod"
                type="text"
                value={heroProductName}
                onChange={(e) => setHeroProductName(e.target.value)}
                className="w-full rounded-md border border-border-stone bg-surface-tinted px-3.5 py-2 font-body text-body-md text-on-surface"
              />
            </div>

            <div>
              <label htmlFor="ob-hero-price" className="block font-label text-mono-sm text-on-surface-muted mb-1">
                Offer Price (₹)
              </label>
              <input
                id="ob-hero-price"
                type="number"
                min={10}
                value={heroProductPrice}
                onChange={(e) => setHeroProductPrice(Number(e.target.value))}
                className="w-full rounded-md border border-border-stone bg-surface-tinted px-3.5 py-2 font-mono text-body-md text-on-surface tabular-nums"
              />
            </div>

            <div className="sm:col-span-2">
              <span className="block font-label text-mono-sm text-on-surface-muted mb-1.5">Brand Vibe</span>
              <div className="flex flex-wrap gap-2">
                {VIBES.map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setVibe(v)}
                    className={`px-3 py-1.5 rounded-full font-label text-mono-sm border transition-colors ${
                      vibe === v
                        ? 'bg-primary-soft text-on-primary-soft border-primary'
                        : 'bg-surface-tinted text-on-surface-muted border-border-stone hover:text-on-surface'
                    }`}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </form>

        {/* Active Shop Product Catalog (PRD US-2) */}
        <div className="pt-6 border-t border-dashed border-border-stone flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-title text-title-md text-on-surface">
              Products &amp; Combos for {activeBusiness.name} ({activeBusiness.products.length})
            </h3>
            <span className="font-mono text-mono-sm text-on-surface-muted">Synced to AI Content Studio</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {activeBusiness.products.map((prod) => (
              <div
                key={prod.id}
                className="p-3.5 rounded-md bg-surface-tinted border border-border-stone flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="font-label text-body-medium text-on-surface truncate">{prod.name}</p>
                  <p className="font-mono text-mono-sm text-on-surface-muted tabular-nums">
                    {formatINR(prod.price_inr)} • {prod.margin_pct}% margin
                  </p>
                </div>
                {activeBusiness.products.length > 1 && (
                  <button
                    type="button"
                    onClick={() => onDeleteProduct(prod.id)}
                    aria-label={`Remove ${prod.name}`}
                    className="p-1.5 rounded-sm text-on-surface-muted hover:text-primary-hover hover:bg-surface transition-colors"
                  >
                    <Trash2 className="w-4 h-4" strokeWidth={1.75} />
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* Quick Add Product Row */}
          <form onSubmit={handleAddProduct} className="flex flex-wrap items-end gap-3">
            <div className="flex-1 min-w-[200px]">
              <label htmlFor="new-prod-name" className="block font-label text-mono-sm text-on-surface-muted mb-1">
                Add New Product / Combo
              </label>
              <input
                id="new-prod-name"
                type="text"
                placeholder="e.g., Iced Latte + Cinnamon Roll"
                value={newProdName}
                onChange={(e) => setNewProdName(e.target.value)}
                className="w-full rounded-md border border-border-stone bg-surface px-3.5 py-2 font-body text-body-md text-on-surface"
              />
            </div>
            <div className="w-28">
              <label htmlFor="new-prod-price" className="block font-label text-mono-sm text-on-surface-muted mb-1">
                Price (₹)
              </label>
              <input
                id="new-prod-price"
                type="number"
                min={10}
                value={newProdPrice}
                onChange={(e) => setNewProdPrice(Number(e.target.value))}
                className="w-full rounded-md border border-border-stone bg-surface px-3 py-2 font-mono text-body-md text-on-surface tabular-nums"
              />
            </div>
            <div className="w-28">
              <label htmlFor="new-prod-margin" className="block font-label text-mono-sm text-on-surface-muted mb-1">
                Margin %
              </label>
              <input
                id="new-prod-margin"
                type="number"
                min={5}
                max={95}
                value={newProdMargin}
                onChange={(e) => setNewProdMargin(Number(e.target.value))}
                className="w-full rounded-md border border-border-stone bg-surface px-3 py-2 font-mono text-body-md text-on-surface tabular-nums"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-surface border border-border-stone hover:bg-surface-tinted font-label text-label-lg text-on-surface transition-colors"
            >
              <Plus className="w-4 h-4" strokeWidth={1.75} />
              <span>Add Product</span>
            </button>
          </form>
        </div>
      </div>

      {/* India-First INR Pricing Row */}
      <div id="pricing" className="flex flex-col gap-6">
        <div className="text-center max-w-2xl mx-auto">
          <span className="font-label text-label-micro uppercase tracking-wider text-primary-hover">
            Transparent INR Pricing
          </span>
          <h2 className="font-headline text-headline-lg text-on-surface mt-1">
            Built for Indian Shops—Not ₹25,000/mo Agency Retainers
          </h2>
          <p className="font-body text-body-md text-on-surface-muted mt-2">
            Save ₹14,000–₹29,000/month (~95%) compared to local agencies and freelancers. Pay easily via UPI / Razorpay
            AutoPay.
          </p>
        </div>

        <div className="grid grid-cols-12 gap-6 items-stretch">
          {/* Tier 1: Starter Free */}
          <article className="col-span-12 md:col-span-4 bg-surface border border-border-stone rounded-xl p-6 shadow-[0_2px_12px_rgba(28,25,23,0.04)] flex flex-col justify-between gap-6">
            <div>
              <h3 className="font-title text-title-lg text-on-surface">Starter Free</h3>
              <p className="font-body text-body-md text-on-surface-muted mt-1">Try the full demo &amp; 1st campaign</p>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="font-kpi text-headline-lg text-on-surface tabular-nums">₹0</span>
                <span className="font-mono text-mono-sm text-on-surface-muted">/mo</span>
              </div>
              <ul className="mt-5 flex flex-col gap-2.5 font-body text-body-md text-on-surface-muted">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald shrink-0" strokeWidth={2} /> 1 business profile
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald shrink-0" strokeWidth={2} /> 10 AI generations / month
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald shrink-0" strokeWidth={2} /> 7-day simulated analytics
                </li>
              </ul>
            </div>
            <button
              type="button"
              onClick={() => onToast('Started Free Plan')}
              className="w-full py-2.5 rounded-md bg-surface-tinted hover:bg-border-stone text-on-surface font-label text-label-lg transition-colors"
            >
              Start Free
            </button>
          </article>

          {/* Tier 2: Growth Popular ₹299/mo */}
          <article className="col-span-12 md:col-span-4 bg-marigold-soft/40 border-2 border-marigold rounded-xl p-6 shadow-[4px_4px_0px_#D97706] hover:-translate-y-1 hover:-rotate-[0.3deg] transition-transform duration-200 flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <h3 className="font-title text-title-lg text-on-surface">Growth Popular</h3>
                <span className="px-2.5 py-0.5 rounded-full bg-marigold-soft text-on-marigold-soft border border-marigold font-label text-mono-sm font-semibold">
                  ★ Most Popular
                </span>
              </div>
              <p className="font-body text-body-md text-on-surface-muted">
                Everything for daily WhatsApp &amp; Reel growth
              </p>
              <div className="mt-4 pb-4 border-b border-dashed border-marigold/60 flex items-center gap-1.5">
                <span className="font-kpi text-headline-lg text-on-surface tabular-nums">₹299</span>
                <span className="font-mono text-mono-sm text-on-surface-muted">/mo</span>
                <span className="ml-auto px-2 py-0.5 rounded-full bg-emerald-soft text-on-emerald-soft font-mono text-[11px] font-semibold">
                  ₹10/day
                </span>
              </div>
              <ul className="mt-5 flex flex-col gap-2.5 font-body text-body-md text-on-surface">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald shrink-0" strokeWidth={2} /> 100 AI generations / month
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald shrink-0" strokeWidth={2} /> English, Hinglish &amp; Hindi
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald shrink-0" strokeWidth={2} /> 90-day Indian Festival Calendar
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald shrink-0" strokeWidth={2} /> Local Customer Segments
                </li>
              </ul>
            </div>
            <button
              type="button"
              onClick={() => onToast('UPI / Razorpay checkout ready for Growth ₹299/mo')}
              className="w-full py-2.5 rounded-md bg-primary-hover text-surface hover:bg-primary hover:text-on-primary border-2 border-on-canvas shadow-[3px_3px_0px_#18181B] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none font-label text-label-lg transition-all"
            >
              Choose Growth • ₹299/mo
            </button>
          </article>

          {/* Tier 3: Pro Multi-Outlet ₹799/mo */}
          <article className="col-span-12 md:col-span-4 bg-surface border border-border-stone rounded-xl p-6 shadow-[0_2px_12px_rgba(28,25,23,0.04)] flex flex-col justify-between gap-6">
            <div>
              <h3 className="font-title text-title-lg text-on-surface">Pro Multi-Outlet</h3>
              <p className="font-body text-body-md text-on-surface-muted mt-1">Unlimited AI + optimization loop</p>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="font-kpi text-headline-lg text-on-surface tabular-nums">₹799</span>
                <span className="font-mono text-mono-sm text-on-surface-muted">/mo</span>
              </div>
              <ul className="mt-5 flex flex-col gap-2.5 font-body text-body-md text-on-surface-muted">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald shrink-0" strokeWidth={2} /> Unlimited AI generations
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald shrink-0" strokeWidth={2} /> Up to 3 shop outlets
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald shrink-0" strokeWidth={2} /> AI Optimization Coach + Posters
                </li>
              </ul>
            </div>
            <button
              type="button"
              onClick={() => onToast('UPI / Razorpay checkout ready for Pro ₹799/mo')}
              className="w-full py-2.5 rounded-md bg-surface-tinted hover:bg-border-stone text-on-surface font-label text-label-lg transition-colors"
            >
              Choose Pro • ₹799/mo
            </button>
          </article>
        </div>

        {/* Trust Badge */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-soft text-on-emerald-soft font-label text-mono-sm">
            <ShieldCheck className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            Pay easily via UPI / Razorpay • Cancel anytime
          </span>
        </div>
      </div>
    </section>
  );
}
