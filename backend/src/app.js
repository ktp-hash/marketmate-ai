import express from 'express';
import cors from 'cors';
import { z } from 'zod';
import { config, hasValidGeminiKey } from './config.js';
import { loadStore, saveStore, loadFestivals } from './store.js';
import { computeDiscountGuardrail } from './seedData.js';
import { generateContentKit, generateSegmentsForBusiness, generateOptimizationInsights } from './aiService.js';
import { simulateSevenDayCampaign } from './analyticsEngine.js';

const app = express();
const allowedOrigins = (process.env.ALLOWED_ORIGINS || 'http://localhost:5173,http://127.0.0.1:4173,https://marketmate-ai-chi.vercel.app')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin) || /^https:\/\/[a-z0-9-]+\.vercel\.app$/i.test(origin)) {
        return callback(null, true);
      }
      return callback(new Error('Origin not allowed by CORS'));
    },
  })
);
app.use(express.json({ limit: '1mb' }));

// Health check
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    aiMode: hasValidGeminiKey() ? 'gemini' : 'fallback',
    model: config.geminiModel,
    timestamp: new Date().toISOString(),
  });
});

// List all businesses with their products, segments, and active campaign
app.get('/api/businesses', (_req, res) => {
  const store = loadStore();
  const enriched = store.businesses.map((biz) => ({
    ...biz,
    products: store.products.filter((p) => p.business_id === biz.id),
    segments: store.segmentsByBusiness[biz.id] || [],
    activeCampaign: store.campaigns.find((c) => c.business_id === biz.id) || null,
  }));
  res.json({ businesses: enriched });
});

// 1-Click Demo Business Loader
app.post('/api/businesses/demo', (req, res) => {
  const key = req.body?.key || 'cafe';
  const store = loadStore();
  const biz = store.businesses.find((b) => b.key === key) || store.businesses[0];
  const products = store.products.filter((p) => p.business_id === biz.id);
  const segments = store.segmentsByBusiness[biz.id] || [];
  const activeCampaign = store.campaigns.find((c) => c.business_id === biz.id) || null;
  res.json({ business: { ...biz, products, segments, activeCampaign } });
});

// Create Custom Business Profile
const createBusinessSchema = z.object({
  name: z.string().min(2).max(80),
  category: z.string().min(2).max(60),
  city: z.string().min(2).max(50).default('Bengaluru'),
  locality: z.string().min(2).max(60),
  vibe: z.string().min(2).max(40).default('Cozy & Hip'),
  language: z.enum(['en', 'hinglish', 'hi']).default('hinglish'),
  heroProductName: z.string().optional(),
  heroProductPrice: z.number().min(10).max(100000).optional(),
});

app.post('/api/businesses', async (req, res) => {
  const parsed = createBusinessSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: 'Invalid business input', details: parsed.error.flatten() });
  }
  const data = parsed.data;
  const store = loadStore();
  const id = `biz_custom_${Date.now()}`;

  const newBiz = {
    id,
    key: 'custom',
    name: data.name,
    emoji: '🏪',
    category: data.category,
    city: data.city,
    locality: data.locality,
    address_hint: `${data.locality}, ${data.city}`,
    vibe: data.vibe,
    language: data.language,
    plan: 'Starter Free',
    active_campaign_title: 'Custom Local Launch Campaign',
    radius_label: `2km ${data.locality} radius`,
    default_offer_label: `₹${data.heroProductPrice || 199} Special`,
    created_at: new Date().toISOString(),
  };

  const defaultProd = {
    id: `prod_${Date.now()}`,
    business_id: id,
    name: data.heroProductName || `${data.name} Signature Combo`,
    price_inr: data.heroProductPrice || 199,
    original_price_inr: Math.round((data.heroProductPrice || 199) * 1.25),
    margin_pct: 60,
    description: `Signature local favorite from ${data.name} in ${data.locality}.`,
    is_hero: true,
  };

  store.businesses.push(newBiz);
  store.products.push(defaultProd);

  const segResult = await generateSegmentsForBusiness({ business: newBiz });
  store.segmentsByBusiness[id] = segResult.segments;

  const newCampaign = {
    id: `cmp_${id}`,
    business_id: id,
    event: 'Weekend Rush',
    goal: 'Boost Footfall',
    segment: segResult.segments[0]?.name || `${data.locality} Regulars`,
    budget_inr: 1500,
    status: 'active',
    applied_optimizations: [],
    days: [
      { day: 'Mon', channel: 'Instagram', time: '11:00 AM', action: 'Shop Story & Intro', budget_inr: 150 },
      { day: 'Tue', channel: 'WhatsApp', time: '6:00 PM', action: 'Broadcast to Contacts', budget_inr: 200 },
      { day: 'Wed', channel: 'Instagram', time: '1:00 PM', action: '20s Product Reel', budget_inr: 250 },
      { day: 'Thu', channel: 'WhatsApp', time: '5:30 PM', action: 'Combo Reminder', budget_inr: 200 },
      { day: 'Fri', channel: 'WhatsApp', time: '6:00 PM', action: 'Weekend Rush Push', budget_inr: 300 },
      { day: 'Sat', channel: 'Instagram', time: '4:00 PM', action: 'Customer Repost', budget_inr: 200 },
      { day: 'Sun', channel: 'WhatsApp', time: '5:00 PM', action: 'Evening Last Call', budget_inr: 200 },
    ],
    created_at: new Date().toISOString(),
  };
  store.campaigns.push(newCampaign);
  saveStore();

  res.status(201).json({
    business: {
      ...newBiz,
      products: [defaultProd],
      segments: segResult.segments,
      activeCampaign: newCampaign,
    },
  });
});

// Get / Update Business
app.get('/api/businesses/:id', (req, res) => {
  const store = loadStore();
  const biz = store.businesses.find((b) => b.id === req.params.id);
  if (!biz) return res.status(404).json({ error: 'Business not found' });
  res.json({
    business: {
      ...biz,
      products: store.products.filter((p) => p.business_id === biz.id),
      segments: store.segmentsByBusiness[biz.id] || [],
      activeCampaign: store.campaigns.find((c) => c.business_id === biz.id) || null,
    },
  });
});

const patchBusinessSchema = z.object({
  name: z.string().min(2).max(80).optional(),
  category: z.string().min(2).max(60).optional(),
  city: z.string().min(2).max(50).optional(),
  locality: z.string().min(2).max(60).optional(),
  vibe: z.string().min(2).max(40).optional(),
  language: z.enum(['en', 'hinglish', 'hi']).optional(),
  address_hint: z.string().max(120).optional(),
});

app.patch('/api/businesses/:id', (req, res) => {
  const parsed = patchBusinessSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: 'Invalid business update', details: parsed.error.flatten() });
  const store = loadStore();
  const idx = store.businesses.findIndex((b) => b.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Business not found' });
  Object.assign(store.businesses[idx], parsed.data);
  saveStore();
  res.json({ business: store.businesses[idx] });
});

// Products CRUD
app.get('/api/businesses/:id/products', (req, res) => {
  const store = loadStore();
  res.json({ products: store.products.filter((p) => p.business_id === req.params.id) });
});

const productSchema = z.object({
  name: z.string().min(2).max(100),
  price_inr: z.number().min(5).max(100000),
  original_price_inr: z.number().min(5).max(100000).optional(),
  margin_pct: z.number().min(5).max(95).default(60),
  description: z.string().max(240).default(''),
  is_hero: z.boolean().default(false),
});

app.post('/api/businesses/:id/products', (req, res) => {
  const parsed = productSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: 'Invalid product', details: parsed.error.flatten() });
  const store = loadStore();
  const prod = {
    id: `prod_${Date.now()}`,
    business_id: req.params.id,
    ...parsed.data,
    original_price_inr: parsed.data.original_price_inr || Math.round(parsed.data.price_inr * 1.25),
  };
  store.products.push(prod);
  saveStore();
  res.status(201).json({ product: prod });
});

app.patch('/api/products/:id', (req, res) => {
  const store = loadStore();
  const idx = store.products.findIndex((p) => p.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Product not found' });
  Object.assign(store.products[idx], req.body);
  saveStore();
  res.json({ product: store.products[idx] });
});

app.delete('/api/products/:id', (req, res) => {
  const store = loadStore();
  const before = store.products.length;
  store.products = store.products.filter((p) => p.id !== req.params.id);
  if (store.products.length === before) return res.status(404).json({ error: 'Product not found' });
  saveStore();
  res.json({ deleted: true });
});

// AI Content Studio Generator
const contentReqSchema = z.object({
  businessId: z.string().optional(),
  businessContext: z
    .object({
      id: z.string().optional(),
      key: z.string().optional(),
      name: z.string().optional(),
      category: z.string().optional(),
      city: z.string().optional(),
      locality: z.string().optional(),
      address_hint: z.string().optional(),
      vibe: z.string().optional(),
    })
    .optional(),
  product: z.string().min(2),
  goal: z.string().default('Boost Footfall'),
  segment: z.string().default('Tech Park Office Crowd (2km)'),
  offerPrice: z.number().min(10).max(100000).default(199),
  language: z.enum(['en', 'hinglish', 'hi']).default('hinglish'),
});

async function handleGenerateContent(req, res) {
  const parsed = contentReqSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: 'Invalid content request', details: parsed.error.flatten() });
  const store = loadStore();
  const business =
    store.businesses.find((b) => b.id === parsed.data.businessId) ||
    (parsed.data.businessContext?.name ? parsed.data.businessContext : null) ||
    store.businesses[0];
  const matchedProd = store.products.find((p) => p.business_id === business.id && p.name === parsed.data.product);

  const result = await generateContentKit({
    business,
    product: parsed.data.product,
    goal: parsed.data.goal,
    segment: parsed.data.segment,
    offerPrice: parsed.data.offerPrice,
    language: parsed.data.language,
    originalPrice: matchedProd?.original_price_inr,
    marginPct: matchedProd?.margin_pct || 60,
  });

  res.json(result);
}

app.post('/api/generate-content', handleGenerateContent);
app.post('/api/ai/content', handleGenerateContent);

// Customer Segments
app.post('/api/businesses/:id/segments', async (req, res) => {
  const store = loadStore();
  const business = store.businesses.find((b) => b.id === req.params.id);
  if (!business) return res.status(404).json({ error: 'Business not found' });
  const existing = store.segmentsByBusiness[business.id] || [];
  const result = await generateSegmentsForBusiness({ business, existingSegments: existing });
  store.segmentsByBusiness[business.id] = result.segments;
  saveStore();
  res.json(result);
});

// Offers with INR Guardrail
app.post('/api/businesses/:id/offers', (req, res) => {
  const store = loadStore();
  const products = store.products.filter((p) => p.business_id === req.params.id);
  const hero = products[0] || { name: 'Signature Combo', price_inr: 199, original_price_inr: 259, margin_pct: 60 };
  const comboGuard = computeDiscountGuardrail(hero.price_inr, hero.original_price_inr, hero.margin_pct);

  res.json({
    offers: [
      {
        id: 'off_combo',
        type: 'combo',
        title: `${hero.name} @ ₹${hero.price_inr}`,
        price_inr: hero.price_inr,
        discount_pct: comboGuard.discount_pct,
        est_redemption_pct: '28–35%',
        guardrail: comboGuard,
      },
      {
        id: 'off_discount',
        type: 'discount',
        title: `Flat ${Math.min(20, comboGuard.discount_pct)}% Off Evening Walk-In`,
        price_inr: Math.round(hero.original_price_inr * 0.8),
        discount_pct: 20,
        est_redemption_pct: '18–24%',
        guardrail: computeDiscountGuardrail(Math.round(hero.original_price_inr * 0.8), hero.original_price_inr, hero.margin_pct),
      },
      {
        id: 'off_loyalty',
        type: 'loyalty',
        title: 'Repeat Buyer Free Add-On Bite',
        price_inr: hero.price_inr,
        discount_pct: 15,
        est_redemption_pct: '32–40%',
        guardrail: computeDiscountGuardrail(hero.price_inr, hero.original_price_inr, hero.margin_pct),
      },
    ],
  });
});

// Festivals & Campaign Planner
app.get('/api/festivals', (_req, res) => {
  const festivals = loadFestivals();
  res.json({ festivals });
});

const createCampaignSchema = z.object({
  businessId: z.string().optional(),
  event: z.string().min(2).max(80).default('Weekend Rush'),
  goal: z.string().min(2).max(60).default('Boost Footfall'),
  segment: z.string().min(2).max(80).default('Local Regulars'),
  budget_inr: z.number().min(100).max(500000).default(1500),
});

app.post('/api/campaigns', (req, res) => {
  const parsed = createCampaignSchema.safeParse(req.body || {});
  if (!parsed.success) return res.status(400).json({ error: 'Invalid campaign input', details: parsed.error.flatten() });
  const store = loadStore();
  const { businessId, event, goal, segment, budget_inr } = parsed.data;
  const business = store.businesses.find((b) => b.id === businessId) || store.businesses[0];

  const campaign = {
    id: `cmp_${Date.now()}`,
    business_id: business.id,
    event,
    goal,
    segment,
    budget_inr,
    status: 'active',
    applied_optimizations: [],
    days: [
      { day: 'Mon', channel: 'Instagram', time: '11:00 AM', action: `${event} Teaser Story`, budget_inr: Math.round(budget_inr * 0.1) },
      { day: 'Tue', channel: 'WhatsApp', time: '6:00 PM', action: `${event} VIP Broadcast`, budget_inr: Math.round(budget_inr * 0.15) },
      { day: 'Wed', channel: 'Instagram', time: '1:00 PM', action: '20s Product Reel', budget_inr: Math.round(budget_inr * 0.15) },
      { day: 'Thu', channel: 'WhatsApp', time: '5:30 PM', action: 'Early-Bird Offer Reminder', budget_inr: Math.round(budget_inr * 0.15) },
      { day: 'Fri', channel: 'WhatsApp', time: '6:00 PM', action: `${event} Peak Rush Push`, budget_inr: Math.round(budget_inr * 0.2) },
      { day: 'Sat', channel: 'Instagram', time: '4:00 PM', action: 'Customer Repost + Combo', budget_inr: Math.round(budget_inr * 0.15) },
      { day: 'Sun', channel: 'WhatsApp', time: '5:00 PM', action: 'Final Evening Countdown', budget_inr: Math.round(budget_inr * 0.1) },
    ],
    created_at: new Date().toISOString(),
  };

  store.campaigns = store.campaigns.map((c) => (c.business_id === business.id ? { ...c, status: 'archived' } : c));
  store.campaigns.push(campaign);
  const bizIdx = store.businesses.findIndex((b) => b.id === business.id);
  if (bizIdx !== -1) {
    store.businesses[bizIdx].active_campaign_title = `${event} Campaign Active`;
  }
  saveStore();
  res.status(201).json({ campaign });
});

app.patch('/api/campaigns/:id/plan', (req, res) => {
  const store = loadStore();
  const idx = store.campaigns.findIndex((c) => c.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Campaign not found' });

  const insightId = req.body?.insightId || 'opt_timing';
  const applied = new Set(store.campaigns[idx].applied_optimizations || []);
  applied.add(insightId);
  store.campaigns[idx].applied_optimizations = Array.from(applied);

  if (insightId === 'opt_timing') {
    store.campaigns[idx].days = store.campaigns[idx].days.map((d) =>
      d.day === 'Sat' || d.day === 'Wed'
        ? { ...d, channel: 'WhatsApp', time: '6:00 PM', action: `${d.action} (6 PM WA Shift)` }
        : d
    );
  }
  saveStore();
  res.json({ campaign: store.campaigns[idx] });
});

// Simulated 7-Day Analytics Engine
function handleSimulateAnalytics(req, res) {
  const store = loadStore();
  const { businessId, businessContext, offerPrice = 199, appliedOptimizations = [] } = req.body || {};
  const business =
    store.businesses.find((b) => b.id === businessId) ||
    (businessContext?.name ? businessContext : null) ||
    store.businesses[0];
  const result = simulateSevenDayCampaign({ business, offerPrice, appliedOptimizations });
  store.simulationsByCampaign[business.id] = result;
  saveStore();
  res.json(result);
}

app.post('/api/analytics/simulate', handleSimulateAnalytics);
app.post('/api/campaigns/:id/simulate', (req, res) => {
  const store = loadStore();
  const cmp = store.campaigns.find((c) => c.id === req.params.id);
  const business = store.businesses.find((b) => b.id === cmp?.business_id) || store.businesses[0];
  const result = simulateSevenDayCampaign({
    business,
    offerPrice: req.body?.offerPrice || 199,
    appliedOptimizations: cmp?.applied_optimizations || req.body?.appliedOptimizations || [],
  });
  res.json(result);
});

// Closed-Loop AI Optimization Coach
async function handleOptimize(req, res) {
  const store = loadStore();
  const { businessId, businessContext, metrics } = req.body || {};
  const business =
    store.businesses.find((b) => b.id === businessId) ||
    (businessContext?.name ? businessContext : null) ||
    store.businesses[0];
  const effectiveMetrics = metrics || store.simulationsByCampaign[business.id] || simulateSevenDayCampaign({ business });
  const result = await generateOptimizationInsights({ business, metrics: effectiveMetrics });
  res.json(result);
}

app.post('/api/optimize', handleOptimize);
app.post('/api/campaigns/:id/optimize', handleOptimize);

const authRegisterSchema = z.object({
  id: z.string().max(80).optional(),
  fullName: z.string().min(2).max(80),
  email: z.string().email().optional().nullable(),
  phone: z.string().min(10).max(15).optional().nullable(),
  passwordHash: z.string().min(8).max(128),
  businessId: z.string().max(80).optional(),
});

const authLoginSchema = z.object({
  identifier: z.string().min(3).max(100),
  passwordHash: z.string().min(8).max(128),
});

// Auth Session Endpoints (stores SHA-256 hashed credentials only)
app.post('/api/auth/register', (req, res) => {
  const parsed = authRegisterSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: 'Invalid registration payload', details: parsed.error.flatten() });
  }
  const { id, fullName, email, phone, passwordHash, businessId } = parsed.data;
  const store = loadStore();
  store.users = store.users || [];
  store.users.push({
    id: id || `usr_${Date.now()}`,
    fullName,
    email: email || null,
    phone: phone || null,
    passwordHash,
    businessId: businessId || 'biz_cafe',
    createdAt: new Date().toISOString(),
  });
  saveStore();
  res.status(201).json({ ok: true });
});

app.post('/api/auth/login', (req, res) => {
  const parsed = authLoginSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: 'Invalid login payload', details: parsed.error.flatten() });
  }
  const { identifier, passwordHash } = parsed.data;
  const store = loadStore();
  const users = store.users || [];
  const found = users.find(
    (u) =>
      ((u.email && u.email === String(identifier).toLowerCase()) || (u.phone && u.phone === identifier)) &&
      u.passwordHash === passwordHash
  );
  if (!found) {
    return res.status(200).json({ ok: true, synced: false });
  }
  res.json({
    ok: true,
    synced: true,
    user: { id: found.id, fullName: found.fullName, email: found.email, phone: found.phone, businessId: found.businessId },
  });
});

export default app;
