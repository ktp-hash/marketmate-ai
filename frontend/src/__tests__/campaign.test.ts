import { describe, expect, it } from 'vitest';
import {
  buildClientFallbackContent,
  buildClientOptimizations,
  computeClientGuardrail,
  DEMO_BUSINESSES_LIST,
  simulateClientCampaign,
} from '../services/localFallback';
import { sanitizeIdentifier, sanitizePositiveNumber, sanitizeText } from '../utils/sanitize';

describe('Campaign Generator, Simulator & Guardrails', () => {
  it('generates localized WhatsApp, Instagram, Reel & Poster copy for English, Hinglish, and Hindi', () => {
    const cafe = DEMO_BUSINESSES_LIST[0];

    const hinglishKit = buildClientFallbackContent({
      business: cafe,
      product: cafe.products[0].name,
      goal: 'Boost Footfall',
      segment: cafe.segments[0].name,
      offerPrice: 199,
      language: 'hinglish',
    });
    expect(hinglishKit.whatsapp_broadcast.body).toContain('₹199');
    expect(hinglishKit.reel_script_20s.scenes).toHaveLength(3);

    const hindiKit = buildClientFallbackContent({
      business: cafe,
      product: cafe.products[0].name,
      goal: 'Festive Rush',
      segment: cafe.segments[0].name,
      offerPrice: 199,
      language: 'hi',
    });
    expect(hindiKit.whatsapp_broadcast.body).toContain('सिर्फ़ ₹199');
    expect(hindiKit.promo_poster_copy.price_tag).toBe('₹199');
  });

  it('enforces <=30% discount guardrail and flags excessive discounts', () => {
    const safe = computeClientGuardrail(199, 259, 62);
    expect(safe.guardrail_passed).toBe(true);
    expect(safe.discount_pct).toBeLessThanOrEqual(30);

    const risky = computeClientGuardrail(100, 260, 60);
    expect(risky.guardrail_passed).toBe(false);
    expect(risky.discount_pct).toBe(30);
    expect(risky.guardrail_note).toContain('exceeds 30% cap');
  });

  it('computes 7-day ROI simulation and lifts projected ROI when AI Coach timing optimization is applied', () => {
    const cafe = DEMO_BUSINESSES_LIST[0];

    const baseline = simulateClientCampaign({
      business: cafe,
      offerPrice: 199,
      appliedOptimizations: [],
    });
    expect(baseline.daily).toHaveLength(7);
    expect(baseline.kpis.revenue_inr).toBe(46800);
    expect(baseline.kpis.revenue_formatted).toBe('₹46,800');

    const optimized = simulateClientCampaign({
      business: cafe,
      offerPrice: 199,
      appliedOptimizations: ['opt_timing'],
    });
    expect(optimized.kpis.revenue_inr).toBe(59900);
    expect(optimized.kpis.revenue_inr).toBeGreaterThan(baseline.kpis.revenue_inr);
  });

  it('provides distinct demo profiles and optimization insights per business', () => {
    expect(DEMO_BUSINESSES_LIST.map((b) => b.key)).toEqual(['cafe', 'boutique', 'baker']);

    const boutique = DEMO_BUSINESSES_LIST[1];
    const opt = buildClientOptimizations(boutique);
    expect(opt.insights).toHaveLength(2);
    expect(opt.insights[1].recommended_product).toBe('Handblock Kurta + Dupatta Set');
    expect(opt.insights[1].recommended_price).toBe(1399);
  });

  it('sanitizes HTML tags, unsafe identifier chars, and out-of-range numbers', () => {
    expect(sanitizeText('<script>alert(1)</script>  Sri Lakshmi   Sweets ')).toBe('alert(1) Sri Lakshmi Sweets');
    expect(sanitizeIdentifier(`owner'<script>@shop.in`)).toBe('ownerscript@shop.in');
    expect(sanitizePositiveNumber(-50, 199, 10, 1000)).toBe(10);
    expect(sanitizePositiveNumber('not-a-number', 199, 10, 1000)).toBe(199);
  });
});
