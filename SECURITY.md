# Security Policy & Architecture

## Environment Variable & Secret Handling

- **Server-Side AI Keys Only:** `GEMINI_API_KEY` is read exclusively by the backend/serverless runtime ([`backend/src/config.js`](backend/src/config.js)) and is never exposed to the browser bundle (`VITE_*` variables contain no secrets).
- **Zero Tracked Secrets:** All `.env`, `.env.local`, and `.env.*.local` files are excluded via [`.gitignore`](.gitignore). Only non-secret placeholder files ([`backend/.env.example`](backend/.env.example) and [`frontend/.env.example`](frontend/.env.example)) are committed.
- **Resilient Fallback Mode:** If `GEMINI_API_KEY` is absent or rate-limited, MarketMate AI activates its deterministic fallback generator so no credentials are required to evaluate or demo the application.

## Client-Side Data & Input Protection

- **Password Hashing:** Registered shop passwords are salted and hashed in the browser using Web Crypto **SHA-256** (`crypto.subtle.digest`) via [`frontend/src/services/authService.ts`](frontend/src/services/authService.ts) before persisting to `localStorage` (`marketmate_accounts_v1`) or syncing to `/api/auth/*`. Raw passwords are never stored.
- **Input Sanitization:** User-entered business names, localities, product descriptions, and auth identifiers pass through [`frontend/src/utils/sanitize.ts`](frontend/src/utils/sanitize.ts) to strip HTML tags and control characters, and backend payloads are validated with **Zod** schemas.
- **HTTP Security Headers:** [`vercel.json`](vercel.json) enforces `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`, and `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`.

## Reporting a Vulnerability

If you discover a security issue in this hackathon repository, please open a private security advisory or contact the repository maintainer via GitHub (`ktp-hash`).
