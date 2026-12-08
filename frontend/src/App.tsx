import { useCallback, useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { AccountSettingsModal } from './components/AccountSettingsModal';
import { AuthModal } from './components/AuthModal';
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
  buildClientFallbackContent,
  DEFAULT_FESTIVALS,
  DEMO_BUSINESSES_LIST,
} from './services/localFallback';
import {
  buildLocalCustomBusiness,
  clearSession,
  getAccountBusinessSnapshot,
  getStoredSession,
  registerShopAccount,
  saveAccountBusinessSnapshot,
  signInWithDemoCafe,
} from './services/authService';
import {
  AiMode,
  AuthSession,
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
  const [session, setSession] = useState<AuthSession | null>(() => getStoredSession());
  const [authModalOpen, setAuthModalOpen] = useState<boolean>(() => {
    const p = window.location.pathname;
    return p === '/login' || p === '/signup';
  });
  const [authModalMode, setAuthModalMode] = useState<'login' | 'signup'>(() =>
    window.location.pathname === '/signup' ? 'signup' : 'login'
  );
  const [accountSettingsOpen, setAccountSettingsOpen] = useState(false);

  const [businesses, setBusinesses] = useState<Business[]>(DEMO_BUSINESSES_LIST);
  const businessesRef = useRef<Business[]>(businesses);
  businessesRef.current = businesses;
  const didHydrateRef = useRef(false);
  const [activeBusinessId, setActiveBusinessId] = useState<string>(INITIAL_BUSINESS.id);
  const [language, setLanguage] = useState<LanguageCode>('hinglish');
  const [aiMode, setAiMode] = useState<AiMode>('fallback');

  const [simulation, setSimulation] = useState<SimulationResult>(INITIAL_SIMULATION);
  const [visibleDaysCount, setVisibleDaysCount] = useState<number>(7);
  const [isSimulating, setIsSimulating] = useState<boolean>(false);
  const [insights, setInsights] = useState<OptimizationInsight[]>(INITIAL_INSIGHTS);
  const [appliedOptimizations, setAppliedOptimizations] = useState<string[]>([]);

  const [festivals, setFestivals] = useState<FestivalMoment[]>(DEFAULT_FESTIVALS);

  // Content Studio state
  const [selectedProduct, setSelectedProduct] = useState<string>(INITIAL_BUSINESS.products[0].name);
  const [selectedGoal, setSelectedGoal] = useState<string>('Boost Footfall');
  const [selectedSegment, setSelectedSegment] = useState<string>(INITIAL_BUSINESS.segments[0].name);
  const [offerPrice, setOfferPrice] = useState<number>(INITIAL_BUSINESS.products[0].price_inr);
  const [studioTab, setStudioTab] = useState<'whatsapp' | 'instagram' | 'reel' | 'poster'>('whatsapp');
  const [generatedKit, setGeneratedKit] = useState<GeneratedContentKit | null>(() =>
    buildClientFallbackContent({
      business: INITIAL_BUSINESS,
      product: INITIAL_BUSINESS.products[0].name,
      goal: 'Boost Footfall',
      segment: INITIAL_BUSINESS.segments[0].name,
      offerPrice: INITIAL_BUSINESS.products[0].price_inr,
      language: 'hinglish',
    })
  );
  const [isGeneratingKit, setIsGeneratingKit] = useState<boolean>(false);

  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMsg(null), 3200);
  }, []);

  // Sync /login & /signup browser history
  useEffect(() => {
    const onPopState = () => {
      const p = window.location.pathname;
      if (p === '/login') {
        setAuthModalMode('login');
        setAuthModalOpen(true);
      } else if (p === '/signup') {
        setAuthModalMode('signup');
        setAuthModalOpen(true);
      } else {
        setAuthModalOpen(false);
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const openAuthModal = useCallback((mode: 'login' | 'signup') => {
    setAuthModalMode(mode);
    setAuthModalOpen(true);
    const targetPath = mode === 'signup' ? '/signup' : '/login';
    if (window.location.pathname !== targetPath) {
      window.history.pushState({ auth: mode }, '', targetPath);
    }
  }, []);

  const closeAuthModal = useCallback(() => {
    setAuthModalOpen(false);
    if (window.location.pathname === '/login' || window.location.pathname === '/signup') {
      window.history.pushState({}, '', '/');
    }
  }, []);

  const activeBusiness = businesses.find((b) => b.id === activeBusinessId) || businesses[0];

  const refreshContentKit = useCallback(
    async (
      bizId: string,
      prod: string,
      goal: string,
      seg: string,
      price: number,
      lang: LanguageCode,
      bizOverride?: Business
    ) => {
      setIsGeneratingKit(true);
      const list = businessesRef.current;
      const ctx = bizOverride || list.find((b) => b.id === bizId) || list[0];
      try {
        const kit = await api.generateContent({
          businessId: bizId,
          businessContext: {
            id: ctx.id,
            key: ctx.key,
            name: ctx.name,
            category: ctx.category,
            city: ctx.city,
            locality: ctx.locality,
            address_hint: ctx.address_hint,
            vibe: ctx.vibe,
          },
          product: prod,
          goal,
          segment: seg,
          offerPrice: price,
          language: lang,
        });
        setGeneratedKit(kit);
        setAiMode(kit.aiMode);
      } catch {
        // Keep existing kit if offline
      } finally {
        setIsGeneratingKit(false);
      }
    },
    []
  );

  const runSimulationAndCoach = useCallback(
    async (
      bizId: string,
      price: number,
      appliedOpts: string[],
      animateDays = false,
      bizOverride?: Business
    ): Promise<SimulationResult | null> => {
      const list = businessesRef.current;
      const ctx = bizOverride || list.find((b) => b.id === bizId) || list[0];
      const businessContext = {
        id: ctx.id,
        key: ctx.key,
        name: ctx.name,
        category: ctx.category,
        city: ctx.city,
        locality: ctx.locality,
      };
      try {
        const sim = await api.simulateAnalytics({
          businessId: bizId,
          businessContext,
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
        const optRes = await api.optimizeCampaign({ businessId: bizId, businessContext, metrics: sim });
        setInsights(optRes.insights);
        setAiMode(optRes.aiMode);
        return sim;
      } catch {
        setIsSimulating(false);
        return null;
      }
    },
    []
  );

  const switchBusiness = useCallback(
    async (biz: Business, overrideLang?: LanguageCode) => {
      const targetLang = overrideLang || language;
      setActiveBusinessId(biz.id);
      setAppliedOptimizations(biz.activeCampaign?.applied_optimizations || []);
      const firstProd = biz.products[0]?.name || 'Signature Combo';
      const firstPrice = biz.products[0]?.price_inr || 199;
      const firstSeg = biz.segments[0]?.name || 'Local Regulars';
      setSelectedProduct(firstProd);
      setOfferPrice(firstPrice);
      setSelectedSegment(firstSeg);

      await Promise.all([
        refreshContentKit(biz.id, firstProd, selectedGoal, firstSeg, firstPrice, targetLang, biz),
        runSimulationAndCoach(biz.id, firstPrice, biz.activeCampaign?.applied_optimizations || [], false, biz),
      ]);
    },
    [language, refreshContentKit, runSimulationAndCoach, selectedGoal]
  );

  // Initial hydrate from backend + restore saved custom user shop if signed in (run once)
  useEffect(() => {
    if (didHydrateRef.current) return;
    didHydrateRef.current = true;
    (async () => {
      try {
        const [health, bizRes, festRes] = await Promise.all([
          api.health(),
          api.listBusinesses(),
          api.getFestivals(),
        ]);
        setAiMode(health.aiMode);
        setFestivals(festRes.festivals);

        const storedSession = getStoredSession();
        const savedSnapshot = storedSession
          ? getAccountBusinessSnapshot(storedSession.user.businessId)
          : null;

        const mergedList = [...bizRes.businesses];
        if (savedSnapshot && !mergedList.some((b) => b.id === savedSnapshot.id)) {
          mergedList.push(savedSnapshot);
        }

        if (mergedList.length > 0) {
          setBusinesses(mergedList);
          const preferred =
            (storedSession && mergedList.find((b) => b.id === storedSession.user.businessId)) ||
            mergedList[0];
          const preferredLang = preferred.language || 'hinglish';
          setLanguage(preferredLang);
          setActiveBusinessId(preferred.id);
          setSelectedProduct(preferred.products[0]?.name || '');
          setSelectedSegment(preferred.segments[0]?.name || '');
          setOfferPrice(preferred.products[0]?.price_inr || 199);

          refreshContentKit(
            preferred.id,
            preferred.products[0]?.name || 'Signature Combo',
            'Boost Footfall',
            preferred.segments[0]?.name || 'Local Regulars',
            preferred.products[0]?.price_inr || 199,
            preferredLang
          );
          runSimulationAndCoach(preferred.id, preferred.products[0]?.price_inr || 199, [], false);
        }
      } catch {
        // Fallback if backend isn't reachable
      }
    })();
  }, [refreshContentKit, runSimulationAndCoach]);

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
    const demoSession = signInWithDemoCafe();
    setSession(demoSession);
    await handleSelectDemoBusiness('cafe');
    document.getElementById('workspace')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleAuthSuccess = async ({
    session: newSession,
    businessSnapshot,
    welcomeToast,
  }: {
    session: AuthSession;
    businessSnapshot?: Business;
    welcomeToast: string;
  }) => {
    setSession(newSession);
    closeAuthModal();

    if (businessSnapshot) {
      setBusinesses((prev) => {
        const exists = prev.some((b) => b.id === businessSnapshot.id);
        return exists
          ? prev.map((b) => (b.id === businessSnapshot.id ? businessSnapshot : b))
          : [...prev, businessSnapshot];
      });
      setLanguage(businessSnapshot.language || 'hinglish');
      await switchBusiness(businessSnapshot, businessSnapshot.language || 'hinglish');
    } else {
      const target = businesses.find((b) => b.id === newSession.user.businessId) || businesses[0];
      if (target) await switchBusiness(target);
    }

    confetti({ particleCount: 45, spread: 55, origin: { y: 0.7 } });
    showToast(welcomeToast);
    document.getElementById('workspace')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleRegisterShop = async (params: {
    fullName: string;
    contact: string;
    password: string;
    businessName: string;
    category: string;
    cityLocality: string;
    language: LanguageCode;
  }) => {
    const parts = params.cityLocality.split(',').map((s) => s.trim()).filter(Boolean);
    const locality = parts[0] || params.cityLocality;
    const city = parts[1] || parts[0] || 'Bengaluru';

    let createdBusiness: Business;
    try {
      const res = await api.createBusiness({
        name: params.businessName,
        category: params.category,
        city,
        locality,
        vibe: 'Cozy & Hip',
        language: params.language,
      });
      createdBusiness = res.business;
    } catch {
      createdBusiness = buildLocalCustomBusiness({
        name: params.businessName,
        category: params.category,
        city,
        locality,
        language: params.language,
      });
    }

    const newSession = await registerShopAccount({
      fullName: params.fullName,
      contact: params.contact,
      password: params.password,
      business: createdBusiness,
    });

    setSession(newSession);
    setBusinesses((prev) => [...prev, createdBusiness]);
    setLanguage(params.language);
    closeAuthModal();
    await switchBusiness(createdBusiness, params.language);

    confetti({ particleCount: 60, spread: 65, origin: { y: 0.7 } });
    showToast(`Welcome ${params.fullName}! ${createdBusiness.name} workspace is live.`);
    document.getElementById('workspace')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSignOut = () => {
    clearSession();
    setSession(null);
    showToast('Signed out cleanly. Your saved shop stays safe for next login.');
  };

  const handleChangeLanguage = async (lang: LanguageCode) => {
    setLanguage(lang);
    const label = lang === 'hi' ? 'हिंदी' : lang === 'en' ? 'English' : 'Hinglish';
    showToast(`Language switched to ${label}`);
    await refreshContentKit(activeBusiness.id, selectedProduct, selectedGoal, selectedSegment, offerPrice, lang);
  };

  const handleSimulate = async () => {
    const sim = await runSimulationAndCoach(activeBusiness.id, offerPrice, appliedOptimizations, true);
    showToast(`7-Day Campaign Simulation complete: ${(sim || simulation).kpis.revenue_formatted} Est. ROI`);
  };

  const handleApplyInsight = async (insight: OptimizationInsight) => {
    if (appliedOptimizations.includes(insight.id)) return;
    const nextApplied = [...appliedOptimizations, insight.id];
    setAppliedOptimizations(nextApplied);

    if (activeBusiness.activeCampaign) {
      try {
        const { campaign } = await api.applyPlanOptimization(activeBusiness.activeCampaign, insight.id);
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
    let business: Business;
    try {
      const res = await api.createBusiness(payload);
      business = res.business;
    } catch {
      business = buildLocalCustomBusiness({
        name: payload.name,
        category: payload.category,
        city: payload.city,
        locality: payload.locality,
        language: payload.language,
      });
    }
    setBusinesses((prev) => [...prev, business]);
    if (session) saveAccountBusinessSnapshot(business, session.user.id);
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
    let product = {
      id: `prod_${Date.now()}`,
      business_id: activeBusiness.id,
      ...payload,
      original_price_inr: Math.round(payload.price_inr * 1.25),
    };
    try {
      const res = await api.addProduct(activeBusiness.id, payload);
      product = res.product;
    } catch {
      // Keep local product fallback
    }
    setBusinesses((prev) =>
      prev.map((b) => {
        if (b.id !== activeBusiness.id) return b;
        const updated = { ...b, products: [...b.products, product] };
        if (session) saveAccountBusinessSnapshot(updated, session.user.id);
        return updated;
      })
    );
    showToast(`Added ${product.name} (₹${product.price_inr})`);
  };

  const handleDeleteProduct = async (productId: string) => {
    try {
      await api.deleteProduct(productId);
    } catch {
      // Ignore 404 on stateless serverless instance
    }
    setBusinesses((prev) =>
      prev.map((b) => {
        if (b.id !== activeBusiness.id) return b;
        const updated = { ...b, products: b.products.filter((p) => p.id !== productId) };
        if (session) saveAccountBusinessSnapshot(updated, session.user.id);
        return updated;
      })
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
    <div id="top" className="min-h-screen flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-md focus:bg-spotlight focus:text-on-spotlight focus:font-label focus:text-label-lg focus:shadow-lg"
      >
        Skip to main content
      </a>

      <Navbar
        aiMode={aiMode}
        session={session}
        activeBusiness={activeBusiness}
        onLaunchDemo={handleLaunchCafeDemo}
        onOpenAuth={openAuthModal}
        onOpenAccountSettings={() => setAccountSettingsOpen(true)}
        onSwitchDemoShop={handleSelectDemoBusiness}
        onSignOut={handleSignOut}
      />

      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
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
          session={session}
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
          onOpenAuth={openAuthModal}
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
          onChangeProduct={(prod) => {
            setSelectedProduct(prod);
            const found = activeBusiness.products.find((p) => p.name === prod);
            const nextPrice = found ? found.price_inr : offerPrice;
            setOfferPrice(nextPrice);
            setGeneratedKit(
              buildClientFallbackContent({
                business: activeBusiness,
                product: prod,
                goal: selectedGoal,
                segment: selectedSegment,
                offerPrice: nextPrice,
                language,
              })
            );
          }}
          onChangeGoal={(goal) => {
            setSelectedGoal(goal);
            setGeneratedKit(
              buildClientFallbackContent({
                business: activeBusiness,
                product: selectedProduct,
                goal,
                segment: selectedSegment,
                offerPrice,
                language,
              })
            );
          }}
          onChangeSegment={(seg) => {
            setSelectedSegment(seg);
            setGeneratedKit(
              buildClientFallbackContent({
                business: activeBusiness,
                product: selectedProduct,
                goal: selectedGoal,
                segment: seg,
                offerPrice,
                language,
              })
            );
          }}
          onChangePrice={(price) => {
            setOfferPrice(price);
            setGeneratedKit(
              buildClientFallbackContent({
                business: activeBusiness,
                product: selectedProduct,
                goal: selectedGoal,
                segment: selectedSegment,
                offerPrice: price,
                language,
              })
            );
          }}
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

      <footer className="border-t border-border-stone bg-surface/80 py-8 px-6 mt-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex flex-col gap-1">
            <span className="font-headline text-title-md text-on-surface">
              MarketMate AI — Built for 60M+ Indian Small Businesses
            </span>
            <span className="font-body text-mono-sm text-on-surface-muted">
              Localized WhatsApp &amp; Instagram campaigns in English, Hinglish &amp; हिंदी • ₹0 / ₹299 / ₹799
            </span>
          </div>
          <nav aria-label="Footer navigation" className="flex items-center gap-5 font-label text-mono-sm text-on-surface-muted">
            <a href="#workspace" className="hover:text-on-surface">
              Command Center
            </a>
            <a href="#content-studio" className="hover:text-on-surface">
              Content Studio
            </a>
            <a href="#pricing" className="hover:text-on-surface">
              Pricing in ₹
            </a>
          </nav>
        </div>
      </footer>

      <MobileNav />
      <Toast message={toastMsg} />

      <AuthModal
        isOpen={authModalOpen}
        initialMode={authModalMode}
        onClose={closeAuthModal}
        onAuthSuccess={handleAuthSuccess}
        onRegisterShop={handleRegisterShop}
        onToast={showToast}
      />

      <AccountSettingsModal
        isOpen={accountSettingsOpen}
        session={session}
        activeShopName={activeBusiness.name}
        onClose={() => setAccountSettingsOpen(false)}
        onToast={showToast}
      />
    </div>
  );
}
