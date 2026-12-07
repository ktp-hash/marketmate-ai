import { useCallback, useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { CommandCenter } from './components/CommandCenter';
import { ContentStudio } from './components/ContentStudio';
import { HeroSection } from './components/HeroSection';
import { MobileNav } from './components/MobileNav';
import { Navbar } from './components/Navbar';
import { OnboardingPricing } from './components/OnboardingPricing';
import { SegmentsFestivals } from './components/SegmentsFestivals';
import { Toast } from './components/Toast';
import { api } from './services/api';
import {
  AiMode,
  Business,
  CustomerSegment,
  FestivalMoment,
  GeneratedContentKit,
  LanguageCode,
  OptimizationInsight,
  SimulationResult,
} from './types';

const INITIAL_BUSINESS: Business = {
  id: 'biz_cafe',
  key: 'cafe',
  name: 'Brew & Bake Café',
  emoji: '☕',
  category: 'Specialty Café / Bakery',
  city: 'Bengaluru',
  locality: 'Indiranagar',
  address_hint: '100 Feet Rd, Indiranagar',
  vibe: 'Cozy & Hip',
  language: 'hinglish',
  plan: 'Starter Free',
  active_campaign_title: 'Monsoon Weekend Campaign Active',
  radius_label: '2km Indiranagar radius',
  default_offer_label: '₹199 Monsoon Combo',
  products: [
    {
      id: 'prod_cafe_1',
      business_id: 'biz_cafe',
      name: 'Filter Coffee + Butter Croissant Combo',
      price_inr: 199,
      original_price_inr: 259,
      margin_pct: 62,
      description: 'Authentic South Indian filter kaapi paired with a warm flaky butter croissant.',
      is_hero: true,
    },
    {
      id: 'prod_cafe_2',
      business_id: 'biz_cafe',
      name: 'Cold Brew + Warm Walnut Brownie',
      price_inr: 199,
      original_price_inr: 260,
      margin_pct: 65,
      description: '18-hour slow-steeped Chikmagalur cold brew with gooey walnut brownie.',
      is_hero: true,
    },
    {
      id: 'prod_cafe_3',
      business_id: 'biz_cafe',
      name: 'Monsoon Masala Chai + Samosa Duo',
      price_inr: 199,
      original_price_inr: 245,
      margin_pct: 68,
      description: 'Adrak-elaichi masala chai with two crispy Punjabi samosas.',
      is_hero: false,
    },
  ],
  segments: [
    {
      id: 'seg_cafe_1',
      name: 'Tech Park Office Crowd',
      emoji: '💼',
      match_pct: 92,
      est_reach: 6400,
      peak_hours: '4–7 PM',
      description: 'Within 2km • Peak 4–7 PM • Remote workers & startup teams looking for afternoon caffeine.',
      best_channel: 'WhatsApp Broadcast',
      recommended_offer: 'Cold Brew + Brownie ₹199',
      recommended_product: 'Cold Brew + Warm Walnut Brownie',
      recommended_price: 199,
      bar_color: 'emerald',
      hook: 'Beat the 4 PM slump with our ₹199 Cold Brew + Brownie combo!',
    },
    {
      id: 'seg_cafe_2',
      name: 'Weekend Café Hoppers',
      emoji: '☕',
      match_pct: 87,
      est_reach: 5100,
      peak_hours: 'Sat–Sun 11 AM–8 PM',
      description: 'Ages 20–30 • Sat–Sun • Drawn to aesthetic Reels, artisanal bakes, and rain-day combos.',
      best_channel: 'Instagram Reels',
      recommended_offer: '2 Coffees + Tart ₹349',
      recommended_product: 'Filter Coffee + Butter Croissant Combo',
      recommended_price: 349,
      bar_color: 'primary',
      hook: 'Rainy Indiranagar vibes + artisanal bakes under ₹350.',
    },
    {
      id: 'seg_cafe_3',
      name: 'Local Family Shoppers',
      emoji: '👨‍👩‍👧‍👦',
      match_pct: 79,
      est_reach: 4200,
      peak_hours: '6–9 PM',
      description: 'Festive Bulk Buyers • High-intent evening walk-ins & WhatsApp pre-order gift hampers.',
      best_channel: 'WhatsApp Broadcast',
      recommended_offer: 'Family Box of 6 ₹499',
      recommended_product: 'Monsoon Masala Chai + Samosa Duo',
      recommended_price: 499,
      bar_color: 'marigold',
      hook: 'Pre-order warm evening snack boxes for the whole family.',
    },
  ],
  activeCampaign: null,
};

const INITIAL_SIMULATION: SimulationResult = {
  simulated: true,
  business_id: 'biz_cafe',
  offer_price_inr: 199,
  applied_optimizations: [],
  kpis: {
    reach: 18420,
    reach_formatted: '18,420',
    reach_delta: '+38%',
    inquiries: 312,
    inquiries_delta: '+64%',
    redemptions: 94,
    redemptions_label: '94 orders',
    conversion_label: '30.1% conv.',
    revenue_inr: 46800,
    revenue_formatted: '₹46,800',
    spend_inr: 1500,
    roi_badge: '4.8x return',
  },
  daily: [
    { day: 'Mon', waReach: 920, igReach: 640, waClicks: 33, igClicks: 10, waInquiries: 16, igInquiries: 2, waRedemptions: 5, igRedemptions: 1, whatsappSales: 2450, instagramSales: 1120, totalSales: 3570, tooltipLabel: 'Mon 6:00 PM • 33 WhatsApp Clicks • ₹3,570 Est. Sales' },
    { day: 'Tue', waReach: 1100, igReach: 720, waClicks: 40, igClicks: 11, waInquiries: 19, igInquiries: 3, waRedemptions: 6, igRedemptions: 1, whatsappSales: 3100, instagramSales: 1380, totalSales: 4480, tooltipLabel: 'Tue 6:00 PM • 40 WhatsApp Clicks • ₹4,480 Est. Sales' },
    { day: 'Wed', waReach: 1280, igReach: 810, waClicks: 46, igClicks: 12, waInquiries: 22, igInquiries: 3, waRedemptions: 7, igRedemptions: 1, whatsappSales: 3800, instagramSales: 1650, totalSales: 5450, tooltipLabel: 'Wed 6:00 PM • 46 WhatsApp Clicks • ₹5,450 Est. Sales' },
    { day: 'Thu', waReach: 1510, igReach: 900, waClicks: 54, igClicks: 14, waInquiries: 26, igInquiries: 3, waRedemptions: 9, igRedemptions: 1, whatsappSales: 4650, instagramSales: 2100, totalSales: 6750, tooltipLabel: 'Thu 6:00 PM • 54 WhatsApp Clicks • ₹6,750 Est. Sales' },
    { day: 'Fri', waReach: 1860, igReach: 1020, waClicks: 68, igClicks: 15, waInquiries: 33, igInquiries: 4, waRedemptions: 11, igRedemptions: 2, whatsappSales: 6400, instagramSales: 3000, totalSales: 9400, tooltipLabel: 'Fri 6:00 PM • 68 WhatsApp Clicks • ₹9,400 Est. Sales' },
    { day: 'Sat', waReach: 2050, igReach: 1120, waClicks: 74, igClicks: 17, waInquiries: 35, igInquiries: 4, waRedemptions: 12, igRedemptions: 2, whatsappSales: 6900, instagramSales: 3150, totalSales: 10050, tooltipLabel: 'Sat 6:00 PM • 74 WhatsApp Clicks • ₹10,050 Est. Sales' },
    { day: 'Sun', waReach: 1990, igReach: 1180, waClicks: 71, igClicks: 18, waInquiries: 34, igInquiries: 4, waRedemptions: 11, igRedemptions: 2, whatsappSales: 5100, instagramSales: 2000, totalSales: 7100, tooltipLabel: 'Sun 6:00 PM • 71 WhatsApp Clicks • ₹7,100 Est. Sales' },
  ],
};

const INITIAL_INSIGHTS: OptimizationInsight[] = [
  {
    id: 'opt_timing',
    category: 'Timing',
    priority: 'high',
    badge: 'High Impact • +28% ROI',
    expected_uplift_pct: 28,
    finding: '6 PM WhatsApp promos converted 2.4x higher than morning Instagram posts.',
    action: 'Shift 60% of weekend effort to evening WhatsApp broadcasts.',
    cta_type: 'apply_planner',
  },
  {
    id: 'opt_pricing',
    category: 'Margin Safe',
    priority: 'medium',
    badge: 'Offer Pricing',
    expected_uplift_pct: 14,
    finding: 'Combo offers priced under ₹249 drove 71% of redemptions.',
    action: 'Test a ₹199 Monsoon Chai + Samosa Duo on Sunday.',
    recommended_product: 'Monsoon Masala Chai + Samosa Duo',
    recommended_price: 199,
    cta_type: 'prefill_studio',
  },
];

export default function App() {
  const [businesses, setBusinesses] = useState<Business[]>([INITIAL_BUSINESS]);
  const [activeBusinessId, setActiveBusinessId] = useState<string>(INITIAL_BUSINESS.id);
  const [language, setLanguage] = useState<LanguageCode>('hinglish');
  const [aiMode, setAiMode] = useState<AiMode>('fallback');

  const [simulation, setSimulation] = useState<SimulationResult>(INITIAL_SIMULATION);
  const [visibleDaysCount, setVisibleDaysCount] = useState<number>(7);
  const [isSimulating, setIsSimulating] = useState<boolean>(false);
  const [insights, setInsights] = useState<OptimizationInsight[]>(INITIAL_INSIGHTS);
  const [appliedOptimizations, setAppliedOptimizations] = useState<string[]>([]);

  const [festivals, setFestivals] = useState<FestivalMoment[]>([]);

  // Content Studio state
  const [selectedProduct, setSelectedProduct] = useState<string>(INITIAL_BUSINESS.products[0].name);
  const [selectedGoal, setSelectedGoal] = useState<string>('Boost Footfall');
  const [selectedSegment, setSelectedSegment] = useState<string>(INITIAL_BUSINESS.segments[0].name);
  const [offerPrice, setOfferPrice] = useState<number>(INITIAL_BUSINESS.products[0].price_inr);
  const [studioTab, setStudioTab] = useState<'whatsapp' | 'instagram' | 'reel' | 'poster'>('whatsapp');
  const [generatedKit, setGeneratedKit] = useState<GeneratedContentKit | null>(null);
  const [isGeneratingKit, setIsGeneratingKit] = useState<boolean>(false);

  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMsg(null), 3000);
  }, []);

  const activeBusiness = businesses.find((b) => b.id === activeBusinessId) || businesses[0];

  const refreshContentKit = useCallback(
    async (bizId: string, prod: string, goal: string, seg: string, price: number, lang: LanguageCode) => {
      setIsGeneratingKit(true);
      try {
        const kit = await api.generateContent({
          businessId: bizId,
          product: prod,
          goal,
          segment: seg,
          offerPrice: price,
          language: lang,
        });
        setGeneratedKit(kit);
        setAiMode(kit.aiMode);
      } catch {
        // Keep current kit if offline
      } finally {
        setIsGeneratingKit(false);
      }
    },
    []
  );

  const runSimulationAndCoach = useCallback(
    async (bizId: string, price: number, appliedOpts: string[], animateDays = false) => {
      try {
        const sim = await api.simulateAnalytics({
          businessId: bizId,
          offerPrice: price,
          appliedOptimizations: appliedOpts,
        });

        if (animateDays) {
          setIsSimulating(true);
          setVisibleDaysCount(1);
          for (let d = 2; d <= 7; d++) {
            await new Promise((r) => setTimeout(r, 140));
            setVisibleDaysCount(d);
          }
          setIsSimulating(false);
          confetti({ particleCount: 55, spread: 60, origin: { y: 0.7 } });
        } else {
          setVisibleDaysCount(7);
        }

        setSimulation(sim);
        const optRes = await api.optimizeCampaign({ businessId: bizId, metrics: sim });
        setInsights(optRes.insights);
        setAiMode(optRes.aiMode);
      } catch {
        setIsSimulating(false);
      }
    },
    []
  );

  // Initial hydrate from backend
  useEffect(() => {
    (async () => {
      try {
        const [health, bizRes, festRes] = await Promise.all([
          api.health(),
          api.listBusinesses(),
          api.getFestivals(),
        ]);
        setAiMode(health.aiMode);
        if (bizRes.businesses.length > 0) {
          setBusinesses(bizRes.businesses);
          const first = bizRes.businesses[0];
          setActiveBusinessId(first.id);
          setSelectedProduct(first.products[0]?.name || '');
          setSelectedSegment(first.segments[0]?.name || '');
          setOfferPrice(first.products[0]?.price_inr || 199);
          refreshContentKit(
            first.id,
            first.products[0]?.name || 'Signature Combo',
            'Boost Footfall',
            first.segments[0]?.name || 'Local Regulars',
            first.products[0]?.price_inr || 199,
            'hinglish'
          );
          runSimulationAndCoach(first.id, first.products[0]?.price_inr || 199, [], false);
        }
        setFestivals(festRes.festivals);
      } catch {
        // Fallback if backend isn't reachable
      }
    })();
  }, [refreshContentKit, runSimulationAndCoach]);

  const switchBusiness = async (biz: Business) => {
    setActiveBusinessId(biz.id);
    setAppliedOptimizations(biz.activeCampaign?.applied_optimizations || []);
    const firstProd = biz.products[0]?.name || 'Signature Combo';
    const firstPrice = biz.products[0]?.price_inr || 199;
    const firstSeg = biz.segments[0]?.name || 'Local Regulars';
    setSelectedProduct(firstProd);
    setOfferPrice(firstPrice);
    setSelectedSegment(firstSeg);

    await Promise.all([
      refreshContentKit(biz.id, firstProd, selectedGoal, firstSeg, firstPrice, language),
      runSimulationAndCoach(biz.id, firstPrice, biz.activeCampaign?.applied_optimizations || [], false),
    ]);
  };

  const handleSelectDemoBusiness = async (key: 'cafe' | 'boutique' | 'baker') => {
    try {
      const { business } = await api.loadDemoBusiness(key);
      setBusinesses((prev) => {
        const exists = prev.some((b) => b.id === business.id);
        return exists ? prev.map((b) => (b.id === business.id ? business : b)) : [...prev, business];
      });
      await switchBusiness(business);
      showToast(`Loaded ${business.name}, ${business.locality}`);
    } catch {
      const local = businesses.find((b) => b.key === key);
      if (local) await switchBusiness(local);
    }
  };

  const handleLaunchCafeDemo = async () => {
    await handleSelectDemoBusiness('cafe');
    document.getElementById('workspace')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleChangeLanguage = async (lang: LanguageCode) => {
    setLanguage(lang);
    const label = lang === 'hi' ? 'हिंदी' : lang === 'en' ? 'English' : 'Hinglish';
    showToast(`Language switched to ${label}`);
    await refreshContentKit(activeBusiness.id, selectedProduct, selectedGoal, selectedSegment, offerPrice, lang);
  };

  const handleSimulate = async () => {
    await runSimulationAndCoach(activeBusiness.id, offerPrice, appliedOptimizations, true);
    showToast(`7-Day Campaign Simulation complete: ${simulation.kpis.revenue_formatted} Est. ROI`);
  };

  const handleApplyInsight = async (insight: OptimizationInsight) => {
    if (appliedOptimizations.includes(insight.id)) return;
    const nextApplied = [...appliedOptimizations, insight.id];
    setAppliedOptimizations(nextApplied);

    if (activeBusiness.activeCampaign?.id) {
      try {
        const { campaign } = await api.applyPlanOptimization(activeBusiness.activeCampaign.id, insight.id);
        setBusinesses((prev) =>
          prev.map((b) => (b.id === activeBusiness.id ? { ...b, activeCampaign: campaign } : b))
        );
      } catch {
        // continue with simulation lift
      }
    }

    await runSimulationAndCoach(activeBusiness.id, offerPrice, nextApplied, false);
    confetti({ particleCount: 45, spread: 55, origin: { y: 0.7 } });
    showToast(`Applied optimization (+${insight.expected_uplift_pct}% projected ROI)`);
  };

  const handlePrefillOfferCopy = async (product?: string, price?: number) => {
    const prod = product || activeBusiness.products[activeBusiness.products.length - 1]?.name || selectedProduct;
    const pr = price || 199;
    setSelectedProduct(prod);
    setOfferPrice(pr);
    setStudioTab('whatsapp');
    document.getElementById('content-studio')?.scrollIntoView({ behavior: 'smooth' });
    await refreshContentKit(activeBusiness.id, prod, selectedGoal, selectedSegment, pr, language);
    showToast(`Pre-filled ${prod} @ ₹${pr} in Content Studio`);
  };

  const handleTargetSegment = async (segment: CustomerSegment) => {
    setSelectedSegment(segment.name);
    const prod = segment.recommended_product || selectedProduct;
    const price = segment.recommended_price || offerPrice;
    setSelectedProduct(prod);
    setOfferPrice(price);
    document.getElementById('content-studio')?.scrollIntoView({ behavior: 'smooth' });
    await refreshContentKit(activeBusiness.id, prod, selectedGoal, segment.name, price, language);
    showToast(`Content Studio targeted to ${segment.name}`);
  };

  const handleLaunchFestivalCampaign = async (festival: FestivalMoment) => {
    try {
      const { campaign } = await api.createCampaign({
        businessId: activeBusiness.id,
        event: festival.name,
        goal: selectedGoal,
        segment: selectedSegment,
        budget_inr: 1500,
      });
      setBusinesses((prev) =>
        prev.map((b) =>
          b.id === activeBusiness.id
            ? { ...b, active_campaign_title: `${festival.name} Campaign Active`, activeCampaign: campaign }
            : b
        )
      );
      showToast(`${festival.name} 7-day campaign plan activated`);
    } catch {
      showToast(`${festival.name} 7-day campaign added to Command Center`);
    }
  };

  const handleCreateCustomBusiness = async (payload: {
    name: string;
    category: string;
    city: string;
    locality: string;
    vibe: string;
    language: LanguageCode;
    heroProductName: string;
    heroProductPrice: number;
  }) => {
    const { business } = await api.createBusiness(payload);
    setBusinesses((prev) => [...prev, business]);
    await switchBusiness(business);
    document.getElementById('workspace')?.scrollIntoView({ behavior: 'smooth' });
    confetti({ particleCount: 40, spread: 50, origin: { y: 0.7 } });
    showToast(`Created & activated ${business.name}!`);
  };

  const handleAddProduct = async (payload: {
    name: string;
    price_inr: number;
    margin_pct: number;
    description: string;
    is_hero: boolean;
  }) => {
    const { product } = await api.addProduct(activeBusiness.id, payload);
    setBusinesses((prev) =>
      prev.map((b) => (b.id === activeBusiness.id ? { ...b, products: [...b.products, product] } : b))
    );
    showToast(`Added ${product.name} (₹${product.price_inr})`);
  };

  const handleDeleteProduct = async (productId: string) => {
    await api.deleteProduct(productId);
    setBusinesses((prev) =>
      prev.map((b) =>
        b.id === activeBusiness.id ? { ...b, products: b.products.filter((p) => p.id !== productId) } : b
      )
    );
    showToast('Removed product');
  };

  const handleRegenerateHook = () => {
    if (!generatedKit) return;
    const hooks = [
      `${activeBusiness.locality} mein aaj shaam ka best ₹${offerPrice} treat! ☕`,
      `4 PM slump? ${activeBusiness.name} ka ₹${offerPrice} combo miss mat karo!`,
      `Limited batch today at ${activeBusiness.locality}—sirf ₹${offerPrice} mein!`,
    ];
    const nextHook = hooks[Math.floor(Math.random() * hooks.length)];
    setGeneratedKit({
      ...generatedKit,
      whatsapp_broadcast: {
        ...generatedKit.whatsapp_broadcast,
        hook: nextHook,
      },
    });
    showToast('Regenerated opening hook');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar aiMode={aiMode} onLaunchDemo={handleLaunchCafeDemo} />

      <main id="top" className="flex-1">
        <HeroSection
          activeBusiness={activeBusiness}
          language={language}
          onSelectDemoBusiness={handleSelectDemoBusiness}
          onChangeLanguage={handleChangeLanguage}
          onLaunchDemo={handleLaunchCafeDemo}
        />

        <CommandCenter
          businesses={businesses}
          activeBusiness={activeBusiness}
          language={language}
          simulation={simulation}
          visibleDaysCount={visibleDaysCount}
          isSimulating={isSimulating}
          insights={insights}
          appliedOptimizations={appliedOptimizations}
          onSwitchBusiness={async (id) => {
            const found = businesses.find((b) => b.id === id);
            if (found) await switchBusiness(found);
          }}
          onChangeLanguage={handleChangeLanguage}
          onSimulate={handleSimulate}
          onApplyInsight={handleApplyInsight}
          onPrefillOfferCopy={handlePrefillOfferCopy}
        />

        <ContentStudio
          activeBusiness={activeBusiness}
          language={language}
          selectedProduct={selectedProduct}
          selectedGoal={selectedGoal}
          selectedSegment={selectedSegment}
          offerPrice={offerPrice}
          activeTab={studioTab}
          generatedKit={generatedKit}
          isGenerating={isGeneratingKit}
          onChangeProduct={setSelectedProduct}
          onChangeGoal={setSelectedGoal}
          onChangeSegment={setSelectedSegment}
          onChangePrice={setOfferPrice}
          onChangeLanguage={handleChangeLanguage}
          onChangeTab={setStudioTab}
          onGenerateKit={async () => {
            await refreshContentKit(
              activeBusiness.id,
              selectedProduct,
              selectedGoal,
              selectedSegment,
              offerPrice,
              language
            );
            showToast('Generated fresh WhatsApp, Instagram, Reel & Poster kit');
          }}
          onRegenerateHook={handleRegenerateHook}
          onToast={showToast}
        />

        <SegmentsFestivals
          activeBusiness={activeBusiness}
          festivals={festivals}
          activeCampaign={activeBusiness.activeCampaign}
          onTargetSegment={handleTargetSegment}
          onLaunchFestivalCampaign={handleLaunchFestivalCampaign}
          onViewActiveMetrics={() => {
            document.getElementById('workspace')?.scrollIntoView({ behavior: 'smooth' });
            handleSimulate();
          }}
        />

        <OnboardingPricing
          activeBusiness={activeBusiness}
          language={language}
          onCreateCustomBusiness={handleCreateCustomBusiness}
          onAddProduct={handleAddProduct}
          onDeleteProduct={handleDeleteProduct}
          onToast={showToast}
        />
      </main>

      <MobileNav />
      <Toast message={toastMsg} />
    </div>
  );
}
