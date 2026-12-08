import {
  AiMode,
  Business,
  Campaign,
  FestivalMoment,
  GeneratedContentKit,
  LanguageCode,
  OptimizationInsight,
  Product,
  SimulationResult,
} from '../types';
import {
  buildClientCampaign,
  buildClientFallbackContent,
  buildClientOptimizations,
  buildLocalSegments,
  DEFAULT_FESTIVALS,
  DEMO_BUSINESSES_LIST,
  simulateClientCampaign,
} from './localFallback';
import { sanitizePositiveNumber, sanitizeText } from '../utils/sanitize';

const API_BASE = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/$/, '');
const REQUEST_TIMEOUT_MS = 3000;
const CUSTOM_BUSINESSES_KEY = 'marketmate_custom_businesses_v1';

let backendKnownOffline = false;

/**
 * Returns whether the backend API was detected as unreachable in the current session.
 */
export function isBackendKnownOffline(): boolean {
  return backendKnownOffline;
}

function loadLocalCustomBusinesses(): Business[] {
  try {
    const raw = localStorage.getItem(CUSTOM_BUSINESSES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/**
 * Persists a custom business profile to browser localStorage for offline/serverless continuity.
 */
export function saveLocalCustomBusiness(business: Business) {
  try {
    const existing = loadLocalCustomBusinesses().filter((b) => b.id !== business.id);
    localStorage.setItem(CUSTOM_BUSINESSES_KEY, JSON.stringify([...existing, business]));
  } catch {
    // Ignore storage errors
  }
}

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  if (backendKnownOffline) {
    throw new Error('Backend offline — using client fallback');
  }

  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const res = await fetch(`${API_BASE}${path}`, {
      headers: { 'Content-Type': 'application/json', ...(options?.headers || {}) },
      signal: controller.signal,
      ...options,
    });
    if (!res.ok) {
      if (res.status === 404 || res.status >= 500) backendKnownOffline = true;
      const text = await res.text().catch(() => '');
      throw new Error(text || `HTTP ${res.status}`);
    }
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      backendKnownOffline = true;
      throw new Error('Non-JSON response');
    }
    backendKnownOffline = false;
    return res.json();
  } catch (err) {
    backendKnownOffline = true;
    throw err;
  } finally {
    window.clearTimeout(timer);
  }
}

export const api = {
  health: async (): Promise<{ status: string; aiMode: AiMode; model: string }> => {
    try {
      return await request<{ status: string; aiMode: AiMode; model: string }>('/health');
    } catch {
      backendKnownOffline = true;
      return { status: 'fallback', aiMode: 'fallback', model: 'client-fallback' };
    }
  },

  listBusinesses: async (): Promise<{ businesses: Business[] }> => {
    const custom = loadLocalCustomBusinesses();
    try {
      const res = await request<{ businesses: Business[] }>('/businesses');
      const merged = [...res.businesses];
      for (const c of custom) {
        if (!merged.some((b) => b.id === c.id)) merged.push(c);
      }
      return { businesses: merged };
    } catch {
      return { businesses: [...DEMO_BUSINESSES_LIST, ...custom] };
    }
  },

  loadDemoBusiness: async (key: 'cafe' | 'boutique' | 'baker'): Promise<{ business: Business }> => {
    try {
      return await request<{ business: Business }>('/businesses/demo', {
        method: 'POST',
        body: JSON.stringify({ key }),
      });
    } catch {
      const found = DEMO_BUSINESSES_LIST.find((b) => b.key === key) || DEMO_BUSINESSES_LIST[0];
      return { business: found };
    }
  },

  createBusiness: async (payload: {
    name: string;
    category: string;
    city: string;
    locality: string;
    vibe: string;
    language: LanguageCode;
    heroProductName?: string;
    heroProductPrice?: number;
  }): Promise<{ business: Business }> => {
    try {
      const res = await request<{ business: Business }>('/businesses', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
      saveLocalCustomBusiness(res.business);
      return res;
    } catch {
      const id = `biz_custom_${Date.now()}`;
      const price = payload.heroProductPrice || (payload.category.includes('Boutique') ? 1499 : payload.category.includes('Baker') ? 349 : 199);
      const prodName = payload.heroProductName || `${payload.name} Signature Combo`;
      const business: Business = {
        id,
        key: 'custom',
        name: payload.name,
        emoji: payload.category.includes('Boutique') ? '👗' : payload.category.includes('Baker') ? '🧁' : '🏪',
        category: payload.category,
        city: payload.city,
        locality: payload.locality,
        address_hint: `${payload.locality}, ${payload.city}`,
        vibe: payload.vibe,
        language: payload.language,
        plan: 'Starter Free',
        active_campaign_title: 'Custom Local Launch Campaign',
        radius_label: `2km ${payload.locality} radius`,
        default_offer_label: `₹${price} Special`,
        products: [
          {
            id: `prod_${Date.now()}`,
            business_id: id,
            name: prodName,
            price_inr: price,
            original_price_inr: Math.round(price * 1.25),
            margin_pct: 60,
            description: `Signature local offer from ${payload.name} in ${payload.locality}.`,
            is_hero: true,
          },
        ],
        segments: [],
        activeCampaign: buildClientCampaign({
          businessId: id,
          event: 'Weekend Rush',
          goal: 'Boost Footfall',
          segment: `${payload.locality} Regulars`,
        }),
      };
      business.segments = buildLocalSegments(business);
      saveLocalCustomBusiness(business);
      return { business };
    }
  },

  updateBusiness: async (id: string, payload: Partial<Business>): Promise<{ business: Partial<Business> }> => {
    try {
      return await request<{ business: Business }>(`/businesses/${id}`, {
        method: 'PATCH',
        body: JSON.stringify(payload),
      });
    } catch {
      return { business: { id, ...payload } };
    }
  },

  addProduct: async (
    businessId: string,
    payload: { name: string; price_inr: number; margin_pct: number; description: string; is_hero: boolean }
  ): Promise<{ product: Product }> => {
    try {
      return await request<{ product: Product }>(`/businesses/${businessId}/products`, {
        method: 'POST',
        body: JSON.stringify(payload),
      });
    } catch {
      return {
        product: {
          id: `prod_${Date.now()}`,
          business_id: businessId,
          ...payload,
          original_price_inr: Math.round(payload.price_inr * 1.25),
        },
      };
    }
  },

  deleteProduct: async (productId: string): Promise<{ deleted: boolean }> => {
    try {
      return await request<{ deleted: boolean }>(`/products/${productId}`, {
        method: 'DELETE',
      });
    } catch {
      return { deleted: true };
    }
  },

  generateContent: async (payload: {
    businessId: string;
    businessContext?: Partial<Business>;
    product: string;
    goal: string;
    segment: string;
    offerPrice: number;
    language: LanguageCode;
  }): Promise<GeneratedContentKit> => {
    const cleanPayload = {
      ...payload,
      product: sanitizeText(payload.product, 100),
      goal: sanitizeText(payload.goal, 60),
      segment: sanitizeText(payload.segment, 80),
      offerPrice: sanitizePositiveNumber(payload.offerPrice, 199, 10, 100000),
    };
    try {
      return await request<GeneratedContentKit>('/generate-content', {
        method: 'POST',
        body: JSON.stringify(cleanPayload),
      });
    } catch {
      return buildClientFallbackContent({
        business: cleanPayload.businessContext,
        product: cleanPayload.product,
        goal: cleanPayload.goal,
        segment: cleanPayload.segment,
        offerPrice: cleanPayload.offerPrice,
        language: cleanPayload.language,
      });
    }
  },

  generateSegments: async (business: Business): Promise<{ aiMode: AiMode; segments: Business['segments'] }> => {
    try {
      return await request<{ aiMode: AiMode; segments: Business['segments'] }>(`/businesses/${business.id}/segments`, {
        method: 'POST',
      });
    } catch {
      return { aiMode: 'fallback', segments: buildLocalSegments(business) };
    }
  },

  getFestivals: async (): Promise<{ festivals: FestivalMoment[] }> => {
    try {
      return await request<{ festivals: FestivalMoment[] }>('/festivals');
    } catch {
      return { festivals: DEFAULT_FESTIVALS };
    }
  },

  createCampaign: async (payload: {
    businessId: string;
    event: string;
    goal: string;
    segment: string;
    budget_inr?: number;
  }): Promise<{ campaign: Campaign }> => {
    try {
      return await request<{ campaign: Campaign }>('/campaigns', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
    } catch {
      return { campaign: buildClientCampaign(payload) };
    }
  },

  applyPlanOptimization: async (
    campaign: Campaign,
    insightId: string
  ): Promise<{ campaign: Campaign }> => {
    try {
      return await request<{ campaign: Campaign }>(`/campaigns/${campaign.id}/plan`, {
        method: 'PATCH',
        body: JSON.stringify({ insightId }),
      });
    } catch {
      const applied = Array.from(new Set([...(campaign.applied_optimizations || []), insightId]));
      const days =
        insightId === 'opt_timing'
          ? campaign.days.map((d) =>
              d.day === 'Sat' || d.day === 'Wed'
                ? { ...d, channel: 'WhatsApp', time: '6:00 PM', action: `${d.action} (6 PM WA Shift)` }
                : d
            )
          : campaign.days;
      return { campaign: { ...campaign, applied_optimizations: applied, days } };
    }
  },

  simulateAnalytics: async (payload: {
    businessId: string;
    businessContext?: Partial<Business>;
    offerPrice: number;
    appliedOptimizations: string[];
  }): Promise<SimulationResult> => {
    try {
      return await request<SimulationResult>('/analytics/simulate', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
    } catch {
      return simulateClientCampaign({
        business: payload.businessContext,
        offerPrice: payload.offerPrice,
        appliedOptimizations: payload.appliedOptimizations,
      });
    }
  },

  optimizeCampaign: async (payload: {
    businessId: string;
    businessContext?: Partial<Business>;
    metrics: SimulationResult;
  }): Promise<{ aiMode: AiMode; summary: string; insights: OptimizationInsight[] }> => {
    try {
      return await request<{ aiMode: AiMode; summary: string; insights: OptimizationInsight[] }>('/optimize', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
    } catch {
      return buildClientOptimizations(payload.businessContext);
    }
  },
};
