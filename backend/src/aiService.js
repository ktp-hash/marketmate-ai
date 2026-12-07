import { GoogleGenAI, Type } from '@google/genai';
import { config, hasValidGeminiKey } from './config.js';
import { buildFallbackContent, computeDiscountGuardrail, formatINR } from './seedData.js';
import { buildDeterministicOptimizations } from './analyticsEngine.js';

let aiClient = null;
function getAiClient() {
  if (!hasValidGeminiKey()) return null;
  if (!aiClient) {
    aiClient = new GoogleGenAI({ apiKey: config.geminiApiKey });
  }
  return aiClient;
}

const contentResponseSchema = {
  type: Type.OBJECT,
  properties: {
    whatsapp_broadcast: {
      type: Type.OBJECT,
      properties: {
        hook: { type: Type.STRING },
        body: { type: Type.STRING },
        cta: { type: Type.STRING },
        char_count: { type: Type.INTEGER },
      },
      required: ['hook', 'body', 'cta', 'char_count'],
    },
    instagram_caption: {
      type: Type.OBJECT,
      properties: {
        headline: { type: Type.STRING },
        caption: { type: Type.STRING },
        hashtags: { type: Type.ARRAY, items: { type: Type.STRING } },
      },
      required: ['headline', 'caption', 'hashtags'],
    },
    reel_script_20s: {
      type: Type.OBJECT,
      properties: {
        hook: { type: Type.STRING },
        scenes: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              time: { type: Type.STRING },
              visual: { type: Type.STRING },
              voiceover: { type: Type.STRING },
            },
            required: ['time', 'visual', 'voiceover'],
          },
        },
        cta: { type: Type.STRING },
      },
      required: ['hook', 'scenes', 'cta'],
    },
    promo_poster_copy: {
      type: Type.OBJECT,
      properties: {
        badge: { type: Type.STRING },
        headline: { type: Type.STRING },
        price_tag: { type: Type.STRING },
        subtext: { type: Type.STRING },
        footer_cta: { type: Type.STRING },
      },
      required: ['badge', 'headline', 'price_tag', 'subtext', 'footer_cta'],
    },
  },
  required: ['whatsapp_broadcast', 'instagram_caption', 'reel_script_20s', 'promo_poster_copy'],
};

const segmentsResponseSchema = {
  type: Type.OBJECT,
  properties: {
    segments: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          emoji: { type: Type.STRING },
          match_pct: { type: Type.INTEGER },
          est_reach: { type: Type.INTEGER },
          peak_hours: { type: Type.STRING },
          description: { type: Type.STRING },
          best_channel: { type: Type.STRING },
          recommended_offer: { type: Type.STRING },
          recommended_price: { type: Type.INTEGER },
          hook: { type: Type.STRING },
        },
        required: ['name', 'emoji', 'match_pct', 'est_reach', 'peak_hours', 'description', 'best_channel', 'recommended_offer', 'recommended_price', 'hook'],
      },
    },
  },
  required: ['segments'],
};

const optimizeResponseSchema = {
  type: Type.OBJECT,
  properties: {
    summary: { type: Type.STRING },
    insights: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          category: { type: Type.STRING },
          priority: { type: Type.STRING },
          badge: { type: Type.STRING },
          expected_uplift_pct: { type: Type.INTEGER },
          finding: { type: Type.STRING },
          action: { type: Type.STRING },
          cta_type: { type: Type.STRING },
        },
        required: ['id', 'category', 'priority', 'badge', 'expected_uplift_pct', 'finding', 'action', 'cta_type'],
      },
    },
  },
  required: ['summary', 'insights'],
};

export async function generateContentKit({ business, product, goal, segment, offerPrice, language, originalPrice, marginPct }) {
  const guardrail = computeDiscountGuardrail(Number(offerPrice) || 199, originalPrice, marginPct);
  const client = getAiClient();

  if (!client) {
    return {
      aiMode: 'fallback',
      ...buildFallbackContent({ business, product, goal, segment, offerPrice, language, originalPrice, marginPct }),
    };
  }

  const langLabel = language === 'hi' ? 'Hindi in Devanagari script (keep ₹ prices and phone CTAs in Latin digits)' : language === 'en' ? 'Simple friendly Indian English' : 'Hinglish (natural Hindi + English in Roman script)';
  const prompt = `You are MarketMate, an AI marketing assistant for small Indian businesses.
Business: ${business.name} (${business.category}) in ${business.locality}, ${business.city}. Brand vibe: ${business.vibe}.
Product/Combo: ${product}. Offer price: ₹${offerPrice} (original ₹${guardrail.original_price_inr}).
Goal: ${goal}. Target customer segment: ${segment}.
Write all copy in: ${langLabel}.
Keep WhatsApp broadcast under 500 chars with a clear reply/walk-in CTA. Keep Reel script under 20s with 3 scenes. Use ₹ for all prices.`;

  try {
    const response = await client.models.generateContent({
      model: config.geminiModel,
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: contentResponseSchema,
        temperature: 0.75,
      },
    });

    const parsed = JSON.parse(response.text);
    return {
      aiMode: 'gemini',
      ...parsed,
      discount_guardrail_check: guardrail,
    };
  } catch (err) {
    console.warn('[MarketMate AI] Gemini content fallback triggered:', err.message);
    return {
      aiMode: 'fallback',
      ...buildFallbackContent({ business, product, goal, segment, offerPrice, language, originalPrice, marginPct }),
    };
  }
}

export async function generateSegmentsForBusiness({ business, existingSegments = [] }) {
  const client = getAiClient();
  if (!client) {
    if (existingSegments.length > 0) {
      return { aiMode: 'fallback', segments: existingSegments };
    }
    return {
      aiMode: 'fallback',
      segments: [
        {
          id: `seg_${business.id}_1`,
          name: `${business.locality} Regulars`,
          emoji: '🛍️',
          match_pct: 91,
          est_reach: 5200,
          peak_hours: '5–8 PM',
          description: `Within 2km of ${business.locality}, ${business.city} • High-intent evening walk-ins.`,
          best_channel: 'WhatsApp Broadcast',
          recommended_offer: `Starter Combo ${formatINR(199)}`,
          recommended_price: 199,
          bar_color: 'emerald',
          hook: `Exclusive evening offer for ${business.locality} neighbors!`,
        },
        {
          id: `seg_${business.id}_2`,
          name: 'Weekend Local Explorers',
          emoji: '✨',
          match_pct: 85,
          est_reach: 4100,
          peak_hours: 'Sat–Sun 12–7 PM',
          description: `Young shoppers in ${business.city} discovering local gems via Instagram Reels.`,
          best_channel: 'Instagram Reels',
          recommended_offer: `Weekend Special ${formatINR(299)}`,
          recommended_price: 299,
          bar_color: 'primary',
          hook: `Best-kept local secret in ${business.locality}!`,
        },
        {
          id: `seg_${business.id}_3`,
          name: 'Festive & Family Buyers',
          emoji: '👨‍👩‍👧‍👦',
          match_pct: 78,
          est_reach: 3400,
          peak_hours: '6–9 PM',
          description: 'Families ordering festive gift boxes and bulk weekend packs on WhatsApp.',
          best_channel: 'WhatsApp Broadcast',
          recommended_offer: `Family Pack ${formatINR(499)}`,
          recommended_price: 499,
          bar_color: 'marigold',
          hook: 'Pre-order festive & family packs on WhatsApp.',
        },
      ],
    };
  }

  try {
    const prompt = `Generate 3 hyper-local Indian customer personas for:
Business: ${business.name}, Category: ${business.category}, Locality: ${business.locality}, City: ${business.city}, Vibe: ${business.vibe}.
Each persona must include match_pct (75-96), est_reach (2500-8000), peak_hours, recommended_offer with ₹ price, and best_channel.`;
    const response = await client.models.generateContent({
      model: config.geminiModel,
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: segmentsResponseSchema,
        temperature: 0.6,
      },
    });
    const parsed = JSON.parse(response.text);
    const colors = ['emerald', 'primary', 'marigold'];
    const segments = (parsed.segments || []).slice(0, 3).map((s, idx) => ({
      ...s,
      id: `seg_${business.id}_${idx + 1}`,
      bar_color: colors[idx % colors.length],
    }));
    return { aiMode: 'gemini', segments };
  } catch (err) {
    console.warn('[MarketMate AI] Gemini segments fallback triggered:', err.message);
    return { aiMode: 'fallback', segments: existingSegments };
  }
}

export async function generateOptimizationInsights({ business, metrics }) {
  const client = getAiClient();
  const fallback = buildDeterministicOptimizations({ business, metrics });

  if (!client) {
    return { aiMode: 'fallback', ...fallback };
  }

  try {
    const summaryMetrics = {
      reach: metrics?.kpis?.reach,
      inquiries: metrics?.kpis?.inquiries,
      redemptions: metrics?.kpis?.redemptions,
      revenue_inr: metrics?.kpis?.revenue_inr,
      friday_wa_clicks: metrics?.daily?.[4]?.waClicks,
      friday_ig_clicks: metrics?.daily?.[4]?.igClicks,
    };
    const prompt = `You are MarketMate AI Optimization Coach for ${business.name} (${business.locality}, ${business.city}).
Analyze these 7-day campaign metrics: ${JSON.stringify(summaryMetrics)}.
Return 2 concrete, quantified optimization actions. Cite only numbers from the input. Set cta_type to "apply_planner" for the timing insight and "prefill_studio" for the offer pricing insight.`;

    const response = await client.models.generateContent({
      model: config.geminiModel,
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: optimizeResponseSchema,
        temperature: 0.3,
      },
    });
    const parsed = JSON.parse(response.text);
    return {
      aiMode: 'gemini',
      summary: parsed.summary || fallback.summary,
      insights: (parsed.insights || fallback.insights).map((ins, i) => ({
        ...fallback.insights[i],
        ...ins,
      })),
    };
  } catch (err) {
    console.warn('[MarketMate AI] Gemini optimize fallback triggered:', err.message);
    return { aiMode: 'fallback', ...fallback };
  }
}
