# MarketMate AI — Smart Marketing Assistant for Indian Small Businesses

> *"Every other tool gives you a blank canvas. MarketMate gives you a result: the content, the audience, the offer, and then it tells you what to change next, in Hinglish, in rupees."*

**Live Production Demo:** [https://marketmate-ai-chi.vercel.app/](https://marketmate-ai-chi.vercel.app/)  
**Repository:** [https://github.com/ktp-hash/marketmate-ai](https://github.com/ktp-hash/marketmate-ai) (`main` branch only)

---

## 1. Chosen Vertical

**Small Business Marketing Campaign Assistant** — enabling Indian micro and small businesses (cafés, ethnic boutiques, home bakers, kirana stores, salons, and local retail shops) to plan, write, target, and optimize multi-channel marketing campaigns without hiring an expensive marketing agency.

### Why This Vertical
- Over **60 million Indian MSMEs** have no dedicated marketing team and cannot afford **₹15,000–₹30,000/month** agency retainers.
- Generic global tools leave owners with a blank canvas and lack **Hinglish / Hindi** phrasing, **WhatsApp-first** broadcast workflows, **Indian festival calendars** (Diwali, IPL Match Night, Monsoon, Weekend Rush), and **₹** margin guardrails.

---

## 2. Approach and Logic

MarketMate AI treats **Business Context** as the single source of truth driving every AI generation, segment recommendation, offer guardrail, and performance simulation:

1. **Context-Driven Prompting & Structured JSON Generation:**
   - Every request captures `{ name, category, city, locality, vibe, language, heroProduct, offerPrice }`.
   - When `GEMINI_API_KEY` is configured on the server, the backend invokes the Google Gemini SDK (`@google/genai`) with `responseMimeType: "application/json"` and strict schemas to produce structured, ready-to-use outputs.
   - When `GEMINI_API_KEY` is absent or offline, a deterministic context-aware **Smart Fallback Layer** (both server-side and client-side in `localFallback.ts`) mirrors the exact same JSON schema tailored to the active business, product, offer price, and language.
2. **Channel Adaptation (`WhatsApp` vs. `Instagram` vs. `Reels` vs. `Poster`):**
   - **WhatsApp Broadcasts:** Conversational, short (`< 500` chars), reply-triggered CTAs (`Reply "COMBO"`), plus 1-click `wa.me` deep links.
   - **Instagram & 20s Reel Scripts:** Localized hooks, 3-scene visual/voiceover breakdowns, and locality hashtags (`#Indiranagar`, `#MIRoad`, `#Bandra`).
   - **Promo Poster Copy:** High-contrast coupon-ticket copy with savings callouts.
3. **INR Discount Guardrails:**
   - Automatically calculates discount depth and compares the offer price against estimated item cost (`margin_pct`), capping recommended discounts at `≤30%` and flagging margin-risk offers before an owner publishes them.
4. **7-Day Performance Simulation & Closed-Loop Optimization:**
   - Models Mon–Sun WhatsApp vs. Instagram reach, clicks, inquiries, redemptions, and net INR ROI using category/ticket-size weights and repeatable multipliers.
   - The **AI Optimization Coach** inspects the 7-day breakdown and returns quantified, clickable actions (e.g., shifting weekend effort to 6 PM WhatsApp broadcasts or testing a sub-₹249 combo) that directly update the active 7-day plan and recalculate projected ROI.

---

## 3. How the Solution Works

1. **Shop Onboarding & Auth (`/login`, `/signup`, or 1-Click Demo):**
   - Evaluators or owners can click **Launch 1-Click Demo**, sign in via **Email & Password** or **`+91` Mobile OTP**, or complete the **2-Step Shop Registration** (credentials with Web Crypto SHA-256 hashing + shop profile setup).
   - Registered shops and product catalogs persist across reloads and immediately become the active workspace context.
2. **Command Center & Language Switching:**
   - Switch between **Brew & Bake Café (Indiranagar)**, **Jaipur Ethnic Studio (MI Road)**, **Mumbai Home Baker (Bandra)**, or your custom shop, and toggle output language live between **English**, **Hinglish**, and **हिंदी**.
3. **AI Content Studio (`Module A`):**
   - Choose a hero product, campaign goal (`Boost Footfall`, `Clear Stock`, `Festive Rush`), target customer segment, and `₹` offer price slider.
   - Preview the generated **WhatsApp**, **Instagram**, **20s Reel**, and **Promo Poster** copy inside the interactive mobile frame, copy text, regenerate hooks, or open directly in WhatsApp.
4. **Customer Segments & Indian Festival Calendar (`Module B`):**
   - Review 3 AI-estimated local customer personas; click **Target Segment** to pre-fill Content Studio for that audience.
   - Pick an upcoming Indian moment (**Weekend Rush**, **Monsoon Special**, **IPL Match Night**, **Diwali Gifting Sale**) to activate a structured 7-day channel-and-timing schedule.
5. **7-Day Campaign Simulation & AI Coach Loop:**
   - Click **Simulate 7-Day Campaign** to animate the Mon–Sun Recharts `<AreaChart>` and INR KPIs.
   - Click **Apply to Planner →** in the **AI Optimization Coach** to update the 7-day schedule and lift projected ROI (`₹46,800 → ₹59,900`), or **Generate Offer Copy →** to jump straight into Content Studio with the recommended combo pre-filled.

---

## 4. Assumptions Made

- **Simulated Marketing Analytics & OTP:** To keep the hackathon prototype self-contained with zero paid ad-account or SMS-gateway dependencies, 7-day campaign metrics (`/api/analytics/simulate`) and `+91` 6-digit OTP verification are simulated deterministically (clearly badged `Simulated data` and `Demo OTP` in the UI).
- **AI-Estimated Customer Segments:** Local personas and match percentages are AI-estimated from business category and locality rather than measured from live CRM/POS exports, and are labeled as such in the UI.
- **Demo Fallback Mode:** When `GEMINI_API_KEY` is omitted or unreachable (or when running the static frontend preview without a backend), the app automatically operates in **Demo Fallback Mode** using deterministic templates and `localStorage` persistence so every feature remains functional.
- **Local & Serverless Persistence:** Registered accounts (SHA-256 hashed passwords), sessions, and custom shops persist in browser `localStorage`; backend persistence uses local JSON (`backend/data/store.json`) locally and `/tmp` in stateless Vercel serverless functions.
- **Pricing & Agency Benchmarks:** Agency cost savings (`₹15,000–₹30,000/mo` vs. `₹0 / ₹299 / ₹799`) are illustrative India SMB benchmarks for the product pitch.

---

## System Architecture & Tech Stack

- **Frontend (`/frontend`):** React 18, TypeScript, Vite, Tailwind CSS, Recharts, Lucide React, `canvas-confetti`
- **Backend & Serverless API (`/backend`, `/api`):** Node.js, Express, Zod, `@google/genai` SDK
- **Testing & Quality:** Vitest, `@vitest/coverage-v8`, React Testing Library, `jest-dom`, `jsdom`, ESLint 9
- **Hosting & Security:** Vercel (`vercel.json` SPA rewrites + HSTS, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`), input sanitization (`frontend/src/utils/sanitize.ts`)

---

## Installation & Testing

### Frontend & Automated Tests
```bash
cd frontend
npm install
npm run lint           # ESLint check (0 errors / 0 warnings)
npm test               # Vitest unit & component tests
npm run test:coverage  # Vitest v8 coverage report
npm run build          # TypeScript + Vite production build
npm run dev            # Start local dev server at http://localhost:5173
```

### Optional Local Backend
```bash
cd backend
npm install
cp .env.example .env   # Optional: add GEMINI_API_KEY for live Gemini output
npm run dev            # Start Express API at http://localhost:8000
```
