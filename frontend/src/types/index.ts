export type LanguageCode = 'en' | 'hinglish' | 'hi';
export type AiMode = 'gemini' | 'fallback';

export type AuthProviderType = 'email' | 'otp' | 'google' | 'demo';

export interface AuthUser {
  id: string;
  fullName: string;
  email?: string;
  phone?: string;
  plan: string;
  provider: AuthProviderType;
  businessId: string;
  createdAt: string;
  lastLoginAt: string;
}

export interface AuthSession {
  user: AuthUser;
  rememberMe: boolean;
  expiresAt: number;
}

export interface Product {
  id: string;
  business_id: string;
  name: string;
  price_inr: number;
  original_price_inr: number;
  margin_pct: number;
  description: string;
  is_hero: boolean;
}

export interface CustomerSegment {
  id: string;
  name: string;
  emoji: string;
  match_pct: number;
  est_reach: number;
  peak_hours: string;
  description: string;
  best_channel: string;
  recommended_offer: string;
  recommended_product?: string;
  recommended_price?: number;
  bar_color: 'emerald' | 'primary' | 'marigold' | string;
  hook: string;
}

export interface CampaignDay {
  day: string;
  channel: string;
  time: string;
  action: string;
  budget_inr: number;
}

export interface Campaign {
  id: string;
  business_id: string;
  event: string;
  goal: string;
  segment: string;
  budget_inr: number;
  status: string;
  applied_optimizations: string[];
  days: CampaignDay[];
}

export interface Business {
  id: string;
  key: 'cafe' | 'boutique' | 'baker' | 'custom' | string;
  name: string;
  emoji: string;
  category: string;
  city: string;
  locality: string;
  address_hint: string;
  vibe: string;
  language: LanguageCode;
  plan: string;
  active_campaign_title: string;
  radius_label: string;
  default_offer_label: string;
  products: Product[];
  segments: CustomerSegment[];
  activeCampaign: Campaign | null;
}

export interface DiscountGuardrail {
  original_price_inr: number;
  offer_price_inr: number;
  discount_pct: number;
  raw_discount_pct: number;
  guardrail_passed: boolean;
  guardrail_note: string;
}

export interface GeneratedContentKit {
  aiMode: AiMode;
  whatsapp_broadcast: {
    hook: string;
    body: string;
    cta: string;
    char_count: number;
  };
  instagram_caption: {
    headline: string;
    caption: string;
    hashtags: string[];
  };
  reel_script_20s: {
    hook: string;
    scenes: { time: string; visual: string; voiceover: string }[];
    cta: string;
  };
  promo_poster_copy: {
    badge: string;
    headline: string;
    price_tag: string;
    subtext: string;
    footer_cta: string;
  };
  discount_guardrail_check: DiscountGuardrail;
}

export interface DailyMetric {
  day: string;
  waReach: number;
  igReach: number;
  waClicks: number;
  igClicks: number;
  waInquiries: number;
  igInquiries: number;
  waRedemptions: number;
  igRedemptions: number;
  whatsappSales: number;
  instagramSales: number;
  totalSales: number;
  tooltipLabel: string;
}

export interface SimulationResult {
  simulated: boolean;
  business_id: string;
  offer_price_inr: number;
  applied_optimizations: string[];
  kpis: {
    reach: number;
    reach_formatted: string;
    reach_delta: string;
    inquiries: number;
    inquiries_delta: string;
    redemptions: number;
    redemptions_label: string;
    conversion_label: string;
    revenue_inr: number;
    revenue_formatted: string;
    spend_inr: number;
    roi_badge: string;
  };
  daily: DailyMetric[];
}

export interface OptimizationInsight {
  id: string;
  category: string;
  priority: string;
  badge: string;
  expected_uplift_pct: number;
  finding: string;
  action: string;
  recommended_product?: string;
  recommended_price?: number;
  cta_type: 'apply_planner' | 'prefill_studio' | string;
}

export interface FestivalMoment {
  id: string;
  name: string;
  emoji: string;
  date_label: string;
  date: string;
  tag: string;
  tag_tone: 'neutral' | 'emerald' | 'marigold';
  relevance_tags: string[];
  default_hook_cafe: string;
  default_hook_boutique: string;
  default_hook_baker: string;
  default_offer_price: number;
  is_active: boolean;
}
