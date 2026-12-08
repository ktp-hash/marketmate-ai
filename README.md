# MarketMate AI — Smart Marketing Assistant for Indian Small Businesses

> *"Every other tool gives you a blank canvas. MarketMate gives you a result: the content, the audience, the offer, and then it tells you what to change next, in Hinglish, in rupees."*

---

## Live Demo

- **Production Web App:** [https://marketmate-ai-chi.vercel.app/](https://marketmate-ai-chi.vercel.app/)
- **Routes:** `/` (Command Center & Studio), `/login` (Email & `+91` OTP Sign In), `/signup` (2-Step Shop Registration)

---

## Problem Statement (Indian SMB Marketing Gap)

Over **60 million Indian MSMEs**—neighbourhood cafés, ethnic boutiques, home bakers, and kirana stores—have zero dedicated marketing staff and cannot afford **₹15,000–₹30,000/month** agency retainers. Existing global SaaS tools fail Indian shopkeepers in three ways:
1. **Blank-canvas friction:** Generic design/scheduling tools still expect owners to write copy and plan campaigns themselves.
2. **No India-first context:** They lack native **Hinglish / Hindi** tone, **WhatsApp-first** broadcast workflows, Indian festival moments (Diwali, IPL, Monsoon), and **₹** pricing guardrails.
3. **No closed-loop guidance:** Owners never know *which* discount or evening slot actually drove walk-in orders.

---

## Solution Overview

**MarketMate AI** gives an Indian small business owner a full localized marketing campaign—**copy, local customer segments, festival calendar, INR-safe offers, simulated 7-day ROI analytics, and AI Coach optimizations**—in under 2 minutes, starting at **₹0 / ₹299 / ₹799 per month** via UPI / Razorpay.

---

## Key Features

- **1-Click Demo Switcher & 60-Second Onboarding:** Instantly switch between **Brew & Bake Café (Indiranagar)**, **Jaipur Ethnic Studio (MI Road)**, and **Mumbai Home Baker (Bandra)**, or onboard a custom shop & product catalog.
- **India-First Authentication & Session Management:** Email/Password login, **`+91` Mobile OTP** verification, inline password reset, Google quick entry, 2-step shop registration with password strength meter, and Web Crypto **SHA-256** credential hashing.
- **AI Content Studio (`English` | `Hinglish` | `हिंदी`):** Structured JSON Gemini generation (with automatic deterministic fallback) producing WhatsApp broadcasts (`wa.me` shareable), Instagram captions, 20-second Reel scripts, and promo poster copy.
- **INR Discount Guardrails:** Enforces a `≤30%` discount cap and item-margin check on every offer.
- **Local Customer Personas & 90-Day Indian Festival Calendar:** Identifies hyper-local customer segments and launches 7-day plans for Weekend Rush, Monsoon Special, IPL Match Night, and Diwali Gifting Sale.
- **Closed-Loop Analytics & AI Optimization Coach:** Interactive Recharts 7-day WhatsApp vs. Instagram chart with clickable actions (`Apply to Planner →` and `Generate Offer Copy →`) that recalculate projected INR ROI.

---

## System Architecture

```text
React 18 + TypeScript + Tailwind + Recharts  (/frontend)
        │  REST/JSON + 3s timeout + clientFallback (localStorage)
        ▼
Vercel Serverless Function (/api/index.js) ──▶ Express + Zod (/backend/src/app.js)
                                                    ├── Google Gemini SDK (structured JSON)
                                                    ├── Smart Fallback Layer (English/Hinglish/Hindi)
                                                    └── 7-Day Simulator & AI Optimization Coach
```

---

## Tech Stack

- **Frontend (`/frontend`):** React 18, TypeScript, Vite, Tailwind CSS, Recharts, Lucide React, `canvas-confetti`
- **Backend & Serverless API (`/backend`, `/api`):** Node.js, Express, Zod, `@google/genai` SDK
- **Testing & Quality:** Vitest, `@vitest/coverage-v8`, React Testing Library, `jest-dom`, `jsdom`, ESLint 9
- **Deployment & Security:** Vercel (`vercel.json` SPA rewrites + HSTS, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`), input sanitization (`src/utils/sanitize.ts`)

---

## Installation & Testing (`npm test`)

### 1. Run Frontend Locally & Execute Tests
```bash
cd frontend
npm install
npm run lint           # ESLint (0 errors / 0 warnings)
npm test               # Vitest unit & component tests
npm run test:coverage  # Vitest v8 coverage report
npm run build          # TypeScript + Vite production build
npm run dev            # Local dev server at http://localhost:5173
```

### 2. Run Backend Locally (Optional — Client Fallback Works Automatically)
```bash
cd backend
npm install
cp .env.example .env   # Optional: set GEMINI_API_KEY for live Gemini JSON output
npm run dev            # Express API at http://localhost:8000
```

---

## 3-Minute Hackathon Demo Checklist

1. **0:00–0:25 | Hero & 1-Click Demo Switcher:** Toggle between **Brew & Bake Café**, **Jaipur Ethnic Studio**, and **Mumbai Home Baker**, or click **Launch 1-Click Demo**.
2. **0:25–0:55 | Command Center & Language Toggle:** Switch live between **English**, **Hinglish**, and **हिंदी**. Click **Simulate 7-Day Campaign** to animate the Recharts `<AreaChart>` and INR KPIs.
3. **0:55–1:30 | Closed-Loop AI Optimization Coach:** Click **Apply to Planner →** on the 6 PM WhatsApp insight to lift projected ROI (`₹46,800 → ₹59,900`), then click **Generate Offer Copy →**.
4. **1:30–2:15 | AI Content Studio:** Adjust the ₹ offer price slider, switch between **WhatsApp**, **Instagram**, **20s Reel**, and **Promo Poster** tabs, and test **Copy Text** or **WhatsApp**.
5. **2:15–3:00 | Auth, Segments & Festival Calendar:** Test **Create Account** (2-step shop registration) or **`+91` OTP**, click **Target Segment**, or launch an **IPL Match Night** / **Diwali Gifting Sale** 7-day plan.
