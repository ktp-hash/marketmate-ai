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

const API_BASE = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/$/, '');

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options?.headers || {}) },
    ...options,
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `HTTP ${res.status}`);
  }
  return res.json();
}

export const api = {
  health: () => request<{ status: string; aiMode: AiMode; model: string }>('/health'),

  listBusinesses: () => request<{ businesses: Business[] }>('/businesses'),

  loadDemoBusiness: (key: 'cafe' | 'boutique' | 'baker') =>
    request<{ business: Business }>('/businesses/demo', {
      method: 'POST',
      body: JSON.stringify({ key }),
    }),

  createBusiness: (payload: {
    name: string;
    category: string;
    city: string;
    locality: string;
    vibe: string;
    language: LanguageCode;
    heroProductName?: string;
    heroProductPrice?: number;
  }) =>
    request<{ business: Business }>('/businesses', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  updateBusiness: (id: string, payload: Partial<Business>) =>
    request<{ business: Business }>(`/businesses/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    }),

  addProduct: (
    businessId: string,
    payload: { name: string; price_inr: number; margin_pct: number; description: string; is_hero: boolean }
  ) =>
    request<{ product: Product }>(`/businesses/${businessId}/products`, {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  deleteProduct: (productId: string) =>
    request<{ deleted: boolean }>(`/products/${productId}`, {
      method: 'DELETE',
    }),

  generateContent: (payload: {
    businessId: string;
    businessContext?: Partial<Business>;
    product: string;
    goal: string;
    segment: string;
    offerPrice: number;
    language: LanguageCode;
  }) =>
    request<GeneratedContentKit>('/generate-content', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  generateSegments: (businessId: string) =>
    request<{ aiMode: AiMode; segments: Business['segments'] }>(`/businesses/${businessId}/segments`, {
      method: 'POST',
    }),

  getFestivals: () => request<{ festivals: FestivalMoment[] }>('/festivals'),

  createCampaign: (payload: {
    businessId: string;
    event: string;
    goal: string;
    segment: string;
    budget_inr?: number;
  }) =>
    request<{ campaign: Campaign }>('/campaigns', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  applyPlanOptimization: (campaignId: string, insightId: string) =>
    request<{ campaign: Campaign }>(`/campaigns/${campaignId}/plan`, {
      method: 'PATCH',
      body: JSON.stringify({ insightId }),
    }),

  simulateAnalytics: (payload: {
    businessId: string;
    businessContext?: Partial<Business>;
    offerPrice: number;
    appliedOptimizations: string[];
  }) =>
    request<SimulationResult>('/analytics/simulate', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  optimizeCampaign: (payload: {
    businessId: string;
    businessContext?: Partial<Business>;
    metrics: SimulationResult;
  }) =>
    request<{ aiMode: AiMode; summary: string; insights: OptimizationInsight[] }>('/optimize', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
};
