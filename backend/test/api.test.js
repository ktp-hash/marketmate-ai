import assert from 'node:assert/strict';
import http from 'node:http';
import { after, before, describe, it } from 'node:test';
import app from '../src/app.js';

let server;
let baseUrl;

before(async () => {
  process.env.VERCEL = '1'; // Use /tmp store during tests so repo data/ stays clean
  server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  baseUrl = `http://127.0.0.1:${port}`;
});

after(async () => {
  if (server) {
    await new Promise((resolve) => server.close(resolve));
  }
});

describe('MarketMate AI Backend API', () => {
  it('GET /api/health returns ok and aiMode', async () => {
    const res = await fetch(`${baseUrl}/api/health`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.status, 'ok');
    assert.ok(['gemini', 'fallback'].includes(body.aiMode));
  });

  it('GET /api/businesses and POST /api/businesses/demo return 3 Indian SMB profiles', async () => {
    const res = await fetch(`${baseUrl}/api/businesses`);
    assert.equal(res.status, 200);
    const data = await res.json();
    assert.ok(data.businesses.length >= 3);

    const demoRes = await fetch(`${baseUrl}/api/businesses/demo`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ key: 'boutique' }),
    });
    assert.equal(demoRes.status, 200);
    const demoData = await demoRes.json();
    assert.equal(demoData.business.name, 'Jaipur Ethnic Studio');
  });

  it('POST /api/generate-content validates input and returns localized structured JSON', async () => {
    const badRes = await fetch(`${baseUrl}/api/generate-content`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ product: 'x' }),
    });
    assert.equal(badRes.status, 400);

    const okRes = await fetch(`${baseUrl}/api/generate-content`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        businessId: 'biz_cafe',
        product: 'Filter Coffee + Butter Croissant Combo',
        goal: 'Boost Footfall',
        segment: 'Tech Park Office Crowd',
        offerPrice: 199,
        language: 'hinglish',
      }),
    });
    assert.equal(okRes.status, 200);
    const kit = await okRes.json();
    assert.ok(kit.whatsapp_broadcast.body.includes('₹199'));
    assert.equal(kit.discount_guardrail_check.guardrail_passed, true);
  });

  it('POST /api/analytics/simulate and POST /api/optimize return 7-day metrics and uplift insights', async () => {
    const simRes = await fetch(`${baseUrl}/api/analytics/simulate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ businessId: 'biz_cafe', offerPrice: 199, appliedOptimizations: [] }),
    });
    assert.equal(simRes.status, 200);
    const sim = await simRes.json();
    assert.equal(sim.daily.length, 7);
    assert.equal(sim.kpis.revenue_formatted, '₹46,800');

    const optRes = await fetch(`${baseUrl}/api/optimize`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ businessId: 'biz_cafe', metrics: sim }),
    });
    assert.equal(optRes.status, 200);
    const opt = await optRes.json();
    assert.ok(opt.insights.length >= 2);
  });

  it('POST /api/auth/register validates payloads with Zod and accepts valid hashed credentials', async () => {
    const invalid = await fetch(`${baseUrl}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fullName: 'A' }),
    });
    assert.equal(invalid.status, 400);

    const valid = await fetch(`${baseUrl}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fullName: 'Karthik Rao',
        email: 'karthik@brewandbake.in',
        passwordHash: 'sha256_test_hash_123456',
        businessId: 'biz_cafe',
      }),
    });
    assert.equal(valid.status, 201);
    const body = await valid.json();
    assert.equal(body.ok, true);
  });
});
