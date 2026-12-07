# MarketMate AI — Smart Marketing Assistant for Indian Small Businesses

> *"Every other tool gives you a blank canvas. MarketMate gives you a result: the content, the audience, the offer, and then it tells you what to change next, in Hinglish, in rupees."*

**Live Demo:** [https://marketmate-ai-chi.vercel.app](https://marketmate-ai-chi.vercel.app)

MarketMate AI is an AI marketing co-pilot built for 60M+ Indian MSMEs (cafés, ethnic boutiques, home bakers, kirana stores). Enter your shop and products once—get localized **WhatsApp broadcasts**, **Instagram captions**, **20-second Reel scripts**, **hyper-local customer personas**, **90-day Indian festival campaigns**, **INR margin guardrails**, and a **closed-loop AI Optimization Coach**.

---

## Core Features

- **1-Click Indian SMB Demos + Custom Onboarding:** Switch instantly between **Brew & Bake Café (Indiranagar)**, **Jaipur Ethnic Studio (MI Road)**, and **Mumbai Home Baker (Bandra)**, or set up your own shop & product catalog in 60 seconds.
- **AI Content Studio (`English` | `Hinglish` | `हिंदी`):** Structured Gemini JSON outputs (with automatic **Demo Fallback Mode**) generating WhatsApp broadcasts (`wa.me` ready), Instagram captions, 20s Reel scripts, and promo poster copy.
- **INR Discount Guardrails:** Automatic `≤30%` discount cap and cost-margin check on every offer.
- **Local Customer Personas & 90-Day Indian Festival Calendar:** Target hyper-local segments and launch 7-day plans for Weekend Rush, Monsoon Special, IPL Match Night, and Diwali Gifting Sale.
- **Closed-Loop Analytics & AI Optimization Coach:** Interactive Recharts 7-day WhatsApp vs. Instagram performance chart with clickable insights (`Apply to Planner →` & `Generate Offer Copy →`) that recalculate projected INR ROI.

---

## Tech Stack

- **Frontend (`/frontend`):** React 18, TypeScript, Vite, Tailwind CSS, Recharts, Lucide React, `canvas-confetti`
- **Backend & Serverless API (`/backend`, `/api`):** Node.js, Express, Zod, `@google/genai` SDK (structured JSON outputs + deterministic fallback layer)
- **Deployment:** Vercel (Vite SPA + Express Serverless Function via `vercel.json`)

---

## Local Setup (2 Steps)

### 1. Start the Backend (`/backend`)
```bash
cd backend
npm install
cp .env.example .env   # Optional: add GEMINI_API_KEY for live Gemini JSON output
npm run dev
```
Backend runs on `http://localhost:8000`.
> **Resilience:** If `GEMINI_API_KEY` is omitted or rate-limited, MarketMate AI automatically runs in **Demo Fallback Mode** with context-aware deterministic responses.

### 2. Start the Frontend (`/frontend`)
```bash
cd frontend
npm install
npm run dev
```
Frontend runs on `http://localhost:5173` (proxying `/api` to `http://localhost:8000`).

---

## 3-Minute Hackathon Demo Checklist

1. **0:00–0:25 | Hero & 1-Click Demo Switcher:** Toggle between **Brew & Bake Café**, **Jaipur Ethnic Studio**, and **Mumbai Home Baker** in the live preview card, or click **Launch 1-Click Café Demo**.
2. **0:25–0:55 | Command Center & Language Toggle:** Switch live between **English**, **Hinglish**, and **हिंदी**. Click **Simulate 7-Day Campaign** to watch the Recharts `<AreaChart>` and INR KPIs animate.
3. **0:55–1:30 | Closed-Loop AI Optimization Coach:** Click **Apply to Planner →** on the 6 PM WhatsApp insight to lift projected ROI (`₹46,800 → ₹59,900`), then click **Generate Offer Copy →** to pre-fill Content Studio.
4. **1:30–2:15 | AI Content Studio:** Adjust the ₹ offer price slider, switch between **WhatsApp**, **Instagram**, **20s Reel**, and **Promo Poster** tabs, and test **Copy Text** or **WhatsApp**.
5. **2:15–3:00 | Segments, Festival Calendar & Custom Shop:** Click **Target Segment** on a local persona card, launch an **IPL Match Night** or **Diwali Gifting Sale** 7-day plan, or create a custom shop in **60-Second Onboarding**.
