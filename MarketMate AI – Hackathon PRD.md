# MarketMate AI – Hackathon PRD

*Smart Marketing Assistant for Indian Small Businesses · 24–48h prototype*

## 1. Executive Summary & The "Hackathon Winning Hook"

**One-liner:** MarketMate AI is an AI marketing co-pilot that gives a kirana store, café or home baker in India a full month of localized, ready-to-post marketing in under 5 minutes, for the price of two chai-and-samosa orders a day instead of a ₹15,000–₹30,000/month agency.

**The Hook (say this in the first 10 seconds):** *"Every other tool gives you a blank canvas. MarketMate gives you a result: the content, the audience, the offer, and then it tells you what to change next, in Hinglish, in rupees."*

**Why it wins**

| Judging axis | Our answer |
| --- | --- |
| Real problem | 60M+ Indian MSMEs, most with no marketing budget or skills |
| AI depth | Structured JSON generation, a closed optimization loop, and vernacular/Hinglish handling, not just a chatbot |
| India-first | WhatsApp-first channels, festivals, IPL, monsoon, ₹ pricing, UPI billing |
| Demo impact | One click to a populated business, one click to a simulated 7-day campaign, one click to AI advice |
| Feasibility | Single LLM, mock analytics, 6 screens, buildable in 24h |

**Closed loop:** Profile → Content → Campaign → Segments → Offers → Simulate → AI Optimize → (repeat with improved plan)

---

## 2. India-First Business Strategy

### 2.1 Personas

| Persona | Business | Pain | Winning feature |
| --- | --- | --- | --- |
| **Karthik, 31** | Specialty café, Indiranagar, Bengaluru | Weekday afternoon slump, competes with chains | Segment "Remote workers within 2km" + 4 PM WhatsApp combo (Cold brew + brownie ₹199) |
| **Meenakshi, 44** | Ethnic boutique, Jaipur (MI Road) | Relies on walk-ins, festive season only | Diwali/wedding-season campaign calendar, Hinglish Reel scripts |
| **Farah, 27** | Home baker, Bandra, Mumbai | Sells via Instagram DMs, no repeat-order system | WhatsApp broadcast templates, birthday/anniversary offers, pre-order combos |

### 2.2 INR Pricing Model (Freemium)

| Plan | Price | Includes |
| --- | --- | --- |
| **Free** | ₹0 | 1 business, 10 AI generations/month, 1 campaign plan, demo analytics |
| **Starter** | ₹299/mo | 100 generations, all languages, festival calendar, segments, 3 campaigns |
| **Growth** | ₹799/mo | Unlimited generations, AI poster generation, optimization loop, WhatsApp broadcast scheduler, 3 outlets |

Payments via UPI / Razorpay (UPI AutoPay). Annual plan at 2 months free.

### 2.3 Value Proposition: Time and Money Saved

|  | Local agency / freelancer | MarketMate Growth |
| --- | --- | --- |
| Monthly cost | ₹15,000–₹30,000 | ₹799 |
| Time to first campaign | 1–2 weeks | \~5 minutes |
| Owner's time per month | 8–10 hrs of briefing and review | \~1 hr |
| **Saving** |  | **\~₹14,000–₹29,000/mo (about 95%) and \~8 hrs/mo** |

*(Figures are illustrative assumptions for the pitch; validate with 5 owner interviews post-hackathon.)*

### 2.4 Competitor Comparison

|  | Canva | Buffer | Mailchimp | Local freelancer/agency | **MarketMate AI** |
| --- | --- | --- | --- | --- | --- |
| Designs posters | ✅ Strong | ❌ | ⚠️ Basic | ✅ | ✅ AI-generated |
| Knows Indian festivals/local moments | ❌ | ❌ | ❌ | ⚠️ Varies | ✅ Built-in calendar |
| Hinglish / regional copy | ❌ | ❌ | ❌ | ⚠️ Varies | ✅ Native |
| WhatsApp-first | ❌ | ❌ | ❌ | ⚠️ Manual | ✅ Broadcast copy and plan |
| Customer segmentation | ❌ | ❌ | ✅ (needs email list) | ⚠️ | ✅ From business profile, no list needed |
| Tells you *what to do next* | ❌ | ⚠️ Analytics only | ⚠️ | ✅ Slowly | ✅ AI optimization loop |
| Price in ₹/mo | \~₹500–₹4,000+ | \~₹500+ | \~₹1,000+ | ₹15,000–₹30,000 | **₹0 / ₹299 / ₹799** |
| Needs marketing skill | Medium | Medium | High | Low | **None** |

### 2.5 Expansion Roadmap

| Phase | Timeline | Focus |
| --- | --- | --- |
| **0** | Hackathon | Prototype, 3 persona demos |
| **1** | Months 1–3 | 50 pilot businesses in Bengaluru, Jaipur, Mumbai; Razorpay billing; real post scheduling |
| **2** | Months 3–6 | WhatsApp Business API integration (broadcasts, click tracking); real analytics via UTM links and QR/coupon redemptions |
| **3** | Months 6–12 | Tier-2/3 push: voice input (Hindi, Kannada, Tamil, Telugu, Marathi) via speech-to-text, vernacular-first UI, reseller partnerships with CAs, distributors and local business associations |
| **4** | Year 2 | ONDC / Zomato / Swiggy seller integrations (auto-generate listing copy and promos), festival-season marketplaces |

---

## 3. The 3-Minute Live Demo Flow

| Time | Action | What judges see |
| --- | --- | --- |
| **0:00–0:20** | Pitch the hook; open the landing page | Clean mobile-first UI |
| **0:20–0:35** | Click **"1-Click Demo Business"** | Profile auto-fills: *Brew & Bean Café, Indiranagar, Bengaluru, "Cozy & Hip", Hinglish*; products pre-loaded |
| **0:35–1:10** | Open **Content Studio**, pick *Diwali*, click **Generate** | 4 cards appear: Instagram caption, WhatsApp broadcast, 20-sec Reel script, offer. Toggle language Hinglish → Kannada live |
| **1:10–1:30** | **Campaign Planner**: calendar with festivals highlighted; click "Generate Campaign" | 7-day plan with channels, timing and budget in ₹ |
| **1:30–1:50** | **Segments** tab | Donut chart: Remote Workers 2km (38%), College Students (27%), Weekend Families (20%), Office Lunch Crowd (15%), each with a recommended offer |
| **1:50–2:10** | **Offers** panel | "Cold Brew + Brownie ₹199 (saves ₹60)" with expected redemption rate |
| **2:10–2:35** | Click **"Simulate 7-Day Campaign"** | Animated dashboard: Reach, Clicks, WhatsApp Inquiries, Redemptions, ROI in ₹ build day by day |
| **2:35–2:55** | Click **"Optimize with AI"** | Insight cards: *"6 PM WhatsApp converted 2.4x better than morning Instagram. Shift 60% of effort to 6 PM broadcasts."* Click **Apply** to update the plan |
| **2:55–3:00** | Close | "From zero to optimized campaign in 3 minutes, for ₹799/month." |

**Demo safety net:** cache one pre-generated response per demo step; if the API is slow or offline, serve cached JSON with the same UI animation.

---

## 4. Functional Requirements & User Stories

### Module 1: Business Profile & Onboarding

**US-1.** As a *shop owner*, I want to set up my business in under 60 seconds, so that all AI output is tailored to me.

**Acceptance criteria**

- Fields: business name, category (dropdown), city, locality, brand vibe (chips: Premium / Cozy / Fun / Traditional / Budget-friendly), language (English / Hinglish / Hindi / Kannada / Tamil)
- "1-Click Demo Business" fills the form and saves it
- Profile persists and is used as context in every AI call

### Module 2: Product / Service Input

**US-2.** As an *owner*, I want to add my products with prices, so that offers and captions mention the real items.

**Acceptance criteria**

- Add/edit/delete products: name, price (₹), margin % (optional), short description, "hero product" toggle
- Minimum 1, maximum 20 products
- Voice-to-text button on the description field (Web Speech API, stretch)

### Module 3: AI Content Studio

**US-3.** As an *owner*, I want ready-to-post captions, WhatsApp messages and Reel scripts for a festival or moment, so that I can post without writing anything.

**Acceptance criteria**

- Occasion selector: Diwali, Holi, Eid, Navratri, Monsoon, IPL, Weekend Rush, Wedding Season, Custom
- Output: 3 Instagram captions (with hashtags and emojis), 2 WhatsApp broadcasts (under 600 chars, CTA included), 1 Reel script (hook, scenes, voiceover, CTA, under 30s), 2 promotional offers
- Language toggle regenerates output in the chosen language
- Copy-to-clipboard and "Open in WhatsApp" (`wa.me` deep link with prefilled text) buttons
- Optional (stretch): "Generate Poster" returns an image with the offer text overlaid

### Module 4: Campaign Planner & Festival Calendar

**US-4.** As an *owner*, I want a structured campaign for upcoming festivals, so that I know what to post, where and when.

**Acceptance criteria**

- Calendar shows next 90 days of Indian festivals/events from a static JSON file, with relevance tag for the business category
- Click an event → "Generate Campaign" creates a 7-day plan: goal, target segment, day-wise actions, channel, time slot, budget (₹)
- Plan can be saved and marked "Active"

### Module 5: Customer Segmentation Dashboard

**US-5.** As an *owner*, I want to see who my likely local customers are, so that I can target messages and offers to them.

**Acceptance criteria**

- 3–5 segments generated from category and locality, each with: name, size % (estimated), description, best channel, best time, recommended hook
- Donut chart plus segment cards (Recharts)
- Labeled clearly as *AI-estimated, not measured*
- Clicking a segment pre-fills the Content Studio targeting it

### Module 6: Promotions + Simulated Analytics & AI Recommendations

**US-6.** As an *owner*, I want recommended offers priced in ₹ with expected results, so that I can pick one confidently.

**Acceptance criteria**

- 3 offers (combo, discount, loyalty) with price, discount depth, estimated margin impact, expected redemption range
- Discount guardrail: never recommend discounts above 30% or below cost if margin is provided

**US-7.** As an *owner*, I want to see how my campaign performed and what to change, so that I improve results next week.

**Acceptance criteria**

- Dashboard: KPI cards (Reach, Clicks, WhatsApp Inquiries, Redemptions, Revenue, Spend, ROI ₹/%), daily trend line chart, channel comparison bar chart, time-slot heatmap
- "Optimize with AI" produces 3–5 actionable insights, each with expected uplift and an "Apply to plan" button
- A visible "Simulated data" badge on every chart

---

## 5. Simulated Analytics Engine Spec

### 5.1 Mock Data Schema (`campaign_metrics`, one row per day × channel × time-slot)

```json
{
  "campaign_id": "cmp_001",
  "date": "2026-12-08",
  "channel": "whatsapp | instagram | facebook | google_business | in_store_qr",
  "time_slot": "morning | afternoon | evening | night",
  "segment": "remote_workers",
  "spend_inr": 150,
  "reach": 1840,
  "clicks": 212,
  "whatsapp_inquiries": 34,
  "redemptions": 11,
  "revenue_inr": 2189,
  "cost_of_goods_inr": 790
}
```

**Derived:** CTR = clicks/reach; Inquiry rate = inquiries/clicks; Conversion = redemptions/inquiries; ROI % = (revenue − COGS − spend)/spend × 100.

### 5.2 Generator Rules (client or server function `simulate(campaign, profile)`)

| Rule | Value |
| --- | --- |
| Base reach | WhatsApp 800–1,500/day (own contacts), Instagram 1,500–4,000/day |
| CTR | Instagram 1.5–3%, WhatsApp 12–25% (higher intent) |
| Inquiry rate | Instagram 6–10%, WhatsApp 15–25% |
| Redemption rate | 25–40% of inquiries |
| Time-slot multipliers | Evening ×1.4 (café/restaurant), Morning ×0.7, Weekend ×1.25 |
| Festival boost | ×1.3–1.6 if campaign is within 3 days of event |
| Noise | ±15% via seeded random (seed = campaign\_id, so results are repeatable) |
| **Planted insight** | Force WhatsApp evening to outperform Instagram morning \~2.4x so the AI finding is demo-reliable |

### 5.3 "Simulate 7-Day Campaign" Flow

1. User clicks the button on an Active campaign → `POST /api/campaigns/:id/simulate`
2. Backend runs the generator for 7 days × channels × slots and saves rows to `campaign_metrics`
3. Frontend streams results day by day (300ms interval) so charts animate
4. KPI cards and ROI count up
5. "Optimize with AI" becomes enabled → `POST /api/campaigns/:id/optimize` sends the aggregated metrics (not raw rows) to Gemini
6. Insights render; "Apply" calls `PATCH /api/campaigns/:id/plan`, and a "Re-simulate" shows projected uplift (+X% ROI)

---

## 6. AI & Prompt Engineering Architecture

### 6.1 Model Configuration

> ⚠️ **Verify model IDs before build day.** The brief names `gemini-4-hydrogen` and `gemini-nano-banana-2.1`, which I could not confirm exist. Keep them in env vars so you can swap to any available Gemini text and image model without code changes:
>
> `GEMINI_TEXT_MODEL=gemini-4-hydrogen` · `GEMINI_IMAGE_MODEL=gemini-nano-banana-2.1`

All text calls use `responseMimeType: "application/json"` with a `responseSchema`, temperature 0.8 (content) / 0.3 (optimization), and one automatic retry on schema failure.

### 6.2 Calls

| # | Call | Input | Output schema (key fields) |
| --- | --- | --- | --- |
| 1 | `generateContent` | profile, products, occasion, language | `{captions[3]{text,hashtags[]}, whatsapp[2]{text,cta}, reel{hook,scenes[]{visual,voiceover},cta}, offers[2]{title,price_inr}}` |
| 2 | `generateCampaign` | profile, products, event, budget\_inr | `{goal, segment, days[7]{day,channel,time,action,content_ref}, budget_inr_split{}}` |
| 3 | `generateSegments` | category, city, locality | `{segments[3-5]{name,size_pct,description,best_channel,best_time,hook}}` |
| 4 | `generateOffers` | products, margin, segment | `{offers[3]{type,title,price_inr,discount_pct,est_redemption_pct,rationale}}` |
| 5 | `optimizeCampaign` | aggregated metrics by channel/slot/segment | `{insights[3-5]{finding,evidence,action,expected_uplift_pct,priority}, summary}` |
| 6 (stretch) | `generatePoster` | offer text, vibe, language | image bytes (text rendered by frontend overlay for reliability) |

### 6.3 Example System Prompt (shared)

```text
You are MarketMate, a marketing assistant for small Indian businesses.
Business: {name}, {category}, {locality}, {city}. Vibe: {vibe}.
Write in: {language}. Use simple, friendly words an owner would say out loud.
Use ₹ for all prices. Reference local context (festivals, weather, IPL) only when relevant.
Return ONLY valid JSON matching the provided schema.
```

### 6.4 Example Schema: `optimizeCampaign`

```json
{
  "insights": [
    {
      "finding": "string",
      "evidence": "string (cite numbers from input only)",
      "action": "string (one concrete step)",
      "expected_uplift_pct": "number",
      "priority": "high | medium | low"
    }
  ],
  "summary": "string (max 2 sentences, plain language)"
}
```

### 6.5 Language Handling

- Language codes: `en`, `hinglish` (Hindi in Roman script, mixed with English), `hi` (Devanagari), `kn`, `ta`
- Prompt includes one few-shot example per language to anchor tone, e.g. Hinglish: *"Diwali special! Aaj shaam 6 baje tak koi bhi coffee + brownie sirf ₹199 mein."*
- JSON keys stay in English; only values are localized
- Render with Noto Sans (covers Devanagari, Kannada and Tamil)
- Keep CTA phone numbers and prices in Latin digits for consistency

### 6.6 Guardrails

| Risk | Mitigation |
| --- | --- |
| Invalid JSON | Schema-enforced output, retry once, then fallback to cached sample |
| Hallucinated stats | Optimization prompt: "Use only numbers present in input"; frontend verifies cited numbers exist |
| Unrealistic discounts | Post-process: clamp discount ≤ 30%, flag if below cost |
| Unsafe or false claims | Prompt bans health claims, "guaranteed", competitor bashing, fake testimonials |
| Cultural sensitivity | Festival content is neutral and respectful; no religious imagery generation |
| Segments seen as fact | UI label "AI-estimated" |
| Latency | Skeleton loaders, cache by hash(profile + occasion + language), 15s timeout |
| Abuse / cost | Rate limit 10 req/min/IP; per-plan monthly quota check |

---

## 7. Technical Architecture, Database Schema & REST API

### 7.1 Architecture

`React (Vite) + Tailwind + Recharts` → `REST/JSON` → `FastAPI (recommended)` → `Gemini API` and `Firestore`

**Backend recommendation:** FastAPI. Pydantic models double as Gemini response schemas and request validators, which is the fastest path to reliable structured output. Mock-data generator is plain Python.

**Deploy:** Frontend on Vercel/Netlify, backend on Render/Cloud Run, Firestore for storage. Gemini key stays server-side only.

### 7.2 Database Collections (Firestore)

| Collection | Key fields |
| --- | --- |
| `businesses` | id, owner\_id, name, category, city, locality, vibe, language, plan, created\_at |
| `products` | id, business\_id, name, price\_inr, margin\_pct, description, is\_hero |
| `content_items` | id, business\_id, occasion, language, type (caption/whatsapp/reel/offer), payload (json), created\_at |
| `campaigns` | id, business\_id, event, goal, segment, plan (json), budget\_inr, status (draft/active/simulated), created\_at |
| `segments` | id, business\_id, name, size\_pct, description, best\_channel, best\_time, hook |
| `offers` | id, business\_id, type, title, price\_inr, discount\_pct, est\_redemption\_pct |
| `campaign_metrics` | id, campaign\_id, date, channel, time\_slot, segment, spend\_inr, reach, clicks, whatsapp\_inquiries, redemptions, revenue\_inr, cost\_of\_goods\_inr |
| `insights` | id, campaign\_id, finding, evidence, action, expected\_uplift\_pct, priority, applied (bool) |
| `festivals` (static JSON) | date, name, region, relevance\_tags\[\] |

### 7.3 REST API Endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/businesses` | Create profile |
| POST | `/api/businesses/demo` | Create and return the demo business with products |
| GET / PATCH | `/api/businesses/:id` | Read / update profile |
| GET / POST | `/api/businesses/:id/products` | List / add products |
| PATCH / DELETE | `/api/products/:id` | Edit / remove product |
| POST | `/api/ai/content` | Generate captions, WhatsApp, reel, offers |
| POST | `/api/ai/poster` | (Stretch) Generate poster |
| GET | `/api/festivals?days=90&category=` | Upcoming festivals |
| POST | `/api/campaigns` | Generate and save campaign plan |
| GET | `/api/campaigns/:id` | Read campaign |
| PATCH | `/api/campaigns/:id/plan` | Apply insight to plan |
| POST | `/api/businesses/:id/segments` | Generate segments |
| POST | `/api/businesses/:id/offers` | Generate offer recommendations |
| POST | `/api/campaigns/:id/simulate` | Run 7-day simulation |
| GET | `/api/campaigns/:id/metrics` | Metrics for dashboard |
| POST | `/api/campaigns/:id/optimize` | AI optimization insights |

---

## 8. Hackathon Build Scope

| Priority | Item | Est. effort |
| --- | --- | --- |
| **Must-Have (24h MVP)** | Profile form with 1-Click Demo | 2h |
|  | Product input (CRUD, local state/Firestore) | 1.5h |
|  | Content Studio: captions, WhatsApp, reel, offers, language toggle, copy button | 5h |
|  | Festival calendar (static JSON) and campaign generation | 3h |
|  | Segmentation donut and cards | 2h |
|  | Simulation engine, dashboard (KPIs, line and bar charts) | 4h |
|  | AI optimization insights and "Apply" | 2.5h |
|  | Cached fallback responses, loaders, mobile-responsive polish | 3h |
|  | Demo rehearsal | 1h |
| **Stretch (24–48h)** | AI poster generation with text overlay | 3h |
|  | WhatsApp deep-link share (`wa.me`) | 0.5h |
|  | Voice input via Web Speech API (Hindi, Kannada) | 2h |
|  | Time-slot heatmap, before/after re-simulation | 2h |
|  | PDF export of campaign plan | 1.5h |
|  | Razorpay test-mode checkout screen | 2h |
| **Post-Hackathon** | Auth (phone OTP), multi-outlet | Month 1 |
|  | WhatsApp Business API sending and click tracking | Months 2–3 |
|  | Real analytics (UTM, coupon/QR redemptions, Meta/Google APIs) | Months 3–4 |
|  | Scheduling and auto-posting, ONDC/Zomato/Swiggy integrations | Months 6+ |

**Suggested 2-person split:** Dev A: backend, Gemini prompts and schemas, simulator. Dev B: React UI, charts, demo polish.

**Definition of done:** A first-time judge can run the full 3-minute flow on a phone-sized screen without errors, with fallbacks active if the API fails.
