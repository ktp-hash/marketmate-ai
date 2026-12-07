# MarketMate AI — Implementation Plan

## 1. Executive Summary & Architecture Decisions

We are building **MarketMate AI – Smart Marketing Assistant for Indian Small Businesses**, combining the functional depth of [MarketMate AI – Hackathon PRD.md](file:///c:/Users/Khuteja%20Tahreem/OneDrive/Desktop/MarketMateAI/MarketMate%20AI%20%E2%80%93%20Hackathon%20PRD.md) with the warm, tactile Indian-shopkeeper visual system in [marketmate_ai_smart_marketing_assistant.html](file:///c:/Users/Khuteja%20Tahreem/OneDrive/Desktop/MarketMateAI/marketmate_ai_smart_marketing_assistant.html).

### Chosen Tech Stack
- **Frontend (`/frontend`):** React 18 + Vite + TypeScript + Tailwind CSS v3 + `lucide-react` (`strokeWidth={1.75}`) + `recharts` (`<AreaChart>`, `<PieChart>`/`<BarChart>`) + `canvas-confetti`.
- **Backend (`/backend`):** Node.js (v26) + Express + Zod + `@google/genai` SDK (`responseMimeType: "application/json"` with strict `responseSchema`), with local JSON persistence (`backend/data/store.json`) so zero external DB setup blocks the hackathon demo.
  - *Environment note:* Python (`python.exe`/`py.exe`) is not installed/accessible on this host, whereas Node.js v26.13.1 and npm 11.20.0 are installed. Using Express + Zod + `@google/genai` preserves 100% of the PRD REST API contracts, structured JSON Gemini schemas, and deterministic fallback behavior while allowing full local execution and verification.

---

## 2. Monorepo Folder Structure

```text
MarketMateAI/
├── backend/
│   ├── .env.example
│   ├── package.json
│   ├── data/
│   │   ├── festivals.json          # 90-day Indian festival & local moment calendar
│   │   └── store.json              # Auto-persisted businesses, products, campaigns
│   └── src/
│       ├── index.js                # Express app, CORS, health, error handling
│       ├── config.js               # Env config (GEMINI_API_KEY, GEMINI_MODEL, PORT)
│       ├── seedData.js             # 3 rich Indian SMB demo personas + deterministic fallbacks
│       ├── aiService.js            # Google GenAI SDK structured JSON calls + Smart Fallback Layer
│       ├── analyticsEngine.js      # 7-day WhatsApp vs Instagram simulator + AI Coach math
│       └── routes/
│           ├── businesses.js       # CRUD businesses & products + 1-click demo loader
│           ├── ai.js               # /api/generate-content, /api/ai/content, segments, offers
│           ├── campaigns.js        # Festivals, 7-day campaign planner, plan patching
│           └── analytics.js        # /api/analytics/simulate, /api/optimize & campaign aliases
├── frontend/
│   ├── index.html                  # Google Fonts: Fraunces, Plus Jakarta Sans, JetBrains Mono, Noto Sans Devanagari
│   ├── package.json
│   ├── tailwind.config.js          # Exact Stitch design tokens
│   ├── postcss.config.js
│   └── src/
│       ├── main.tsx
│       ├── App.tsx                 # Global state provider + layout shell
│       ├── types/index.ts          # Shared TypeScript interfaces
│       ├── services/api.ts         # Typed API client with graceful offline fallback
│       ├── data/demoSeeds.ts       # Client-side instant preview & fallback mirror
│       └── components/
│           ├── Navbar.tsx          # Sticky header + AI Live/Fallback badge + 1-Click Demo CTA
│           ├── HeroSection.tsx     # Updated literal hero copy + Espresso live preview card
│           ├── CommandCenter.tsx   # Left rail, KPI cards, Recharts AreaChart, AI Optimization Coach
│           ├── ContentStudio.tsx   # 50/50 builder + WhatsApp #075E54 phone frame + Poster + Reel
│           ├── SegmentsFestivals.tsx # 3 Persona cards + Donut/affinity + 90-day Festival Timeline
│           ├── OnboardingPricing.tsx # 60-sec shop & product manager + INR Pricing strip
│           ├── MobileNav.tsx       # Fixed bottom mobile bar (<768px)
│           └── Toast.tsx           # Espresso toast notification
└── README.md                       # 2-step setup + 3-minute hackathon demo checklist
```

---

## 3. REST API Contracts & Schemas

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/api/health` | Health check + `{ aiMode: 'gemini' \| 'fallback', model }` |
| `GET` | `/api/businesses` | List all saved businesses (seeded with 3 demo SMBs) |
| `POST` | `/api/businesses` | Create custom business profile + initial products |
| `POST` | `/api/businesses/demo` | Load demo business (`cafe` \| `boutique` \| `baker`) |
| `PATCH` | `/api/businesses/:id` | Update business profile (name, category, city, locality, vibe, language) |
| `GET` / `POST` | `/api/businesses/:id/products` | List / add products (with ₹ price, margin %, hero flag) |
| `PATCH` / `DELETE` | `/api/products/:id` | Edit / delete product |
| `POST` | `/api/generate-content` (alias `/api/ai/content`) | Generate `whatsapp_broadcast`, `instagram_caption`, `reel_script_20s`, `promo_poster_copy`, `discount_guardrail_check` |
| `POST` | `/api/businesses/:id/segments` | Generate 3 hyper-local Indian customer personas |
| `POST` | `/api/businesses/:id/offers` | Generate 3 INR offers with ≤30% discount guardrail |
| `GET` | `/api/festivals?days=90&category=` | Upcoming Indian festivals & local moments |
| `POST` | `/api/campaigns` | Generate 7-day campaign plan for an event/moment |
| `PATCH` | `/api/campaigns/:id/plan` | Apply AI Coach insight to active campaign |
| `POST` | `/api/analytics/simulate` (alias `/api/campaigns/:id/simulate`) | Run 7-day Mon–Sun WhatsApp vs Instagram simulation |
| `POST` | `/api/optimize` (alias `/api/campaigns/:id/optimize`) | Generate 2–3 quantified AI Optimization Coach actions |

---

## 4. State Architecture & End-to-End Wiring

1. **Global Active Business & Language:** Switching between `Brew & Bake Café, Indiranagar`, `Jaipur Ethnic Studio, MI Road`, `Mumbai Home Baker, Bandra`, or a newly created **Custom Business** updates:
   - Hero Live Preview card
   - Command Center subtitle, KPIs, 7-Day Recharts AreaChart, and AI Coach insights
   - Content Studio products, audience dropdown, and generated copy
   - Customer Personas and Festival Moment offers
2. **Closed-Loop Optimization:**
   - Clicking **Simulate 7-Day Campaign** calls `/api/analytics/simulate`, animates KPIs and the Recharts `<AreaChart>` day-by-day, and fires `canvas-confetti`.
   - Clicking **Apply to Planner →** in the AI Optimization Coach calls `/api/campaigns/:id/plan`, updates the campaign plan, lifts the 7-day chart & projected INR ROI, and fires `canvas-confetti`.
   - Clicking **Generate Offer Copy →** pre-fills the recommended product and ₹199 price in Content Studio and smoothly scrolls there.
   - Clicking **Target Segment** on any Persona card pre-selects that segment in Content Studio and scrolls there.

---

## 5. Verification Plan

1. **Backend API Verification:** Start Express server, verify `/api/health`, `/api/businesses/demo`, `/api/generate-content` (English, Hinglish, Hindi), `/api/analytics/simulate`, and `/api/optimize` via `Invoke-RestMethod` / `curl`.
2. **Frontend Build & Runtime Verification:** Build React + Vite (`npm run build`) with zero TypeScript errors, start dev server, and inspect in browser at `1440px` desktop and `390px` mobile:
   - Verify zero console errors.
   - Verify 1-Click Demo switch across all 3 businesses.
   - Verify English / Hinglish / हिंदी toggle.
   - Verify Recharts AreaChart renders and `All | WhatsApp | Instagram` filters work.
   - Verify Simulate 7-Day Campaign + Apply to Planner + Generate Offer Copy + Target Segment + Custom Business creation.
