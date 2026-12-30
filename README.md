# Meridian Ops

Interactive business operations dashboard demo built for Indian MSMEs with **Next.js, React, TypeScript, Tailwind CSS, Recharts, and optional Supabase Auth**.

> **Current persistence scope:** Demo workspace data is fictional and stored in browser `localStorage`. Even when Supabase environment variables are configured, Supabase is currently wired for **authentication only** — workspace CRUD records (`orders`, `customers`, `products`, `payments`, `suppliers`, `tasks`, `documents`, `settings`) are **not yet synced** to the PostgreSQL tables in `supabase/schema.sql`.

## Features Implemented
- **12 dashboard views:** Overview, Orders, Customers, Inventory, Payments, Suppliers, Tasks, Documents, Activity timeline, AI Assistant (rule-based), Reports, and Settings
- **Client-side CRUD:** Add, edit, and delete records with modal forms and `localStorage` persistence
- **Charts & alerts:** Recharts line/bar visualizations, low-stock checks, and overdue payment alerts
- **Search:** Global topbar search and wired table search inputs on Orders and Customers
- **Rule-based Business Copilot:** Keyword-matching queries over live workspace data (delayed orders, outstanding receivables, low stock, daily focus, top customers) — designed to be swapped for an LLM later
- **PWA shell:** `public/manifest.webmanifest` and basic cache service worker (`public/sw.js`)

## Tech Stack
- Next.js `^16.3.5`, React `^19.1.1`, TypeScript `^5.7.2`
- Tailwind CSS `^3.4.17`, `lucide-react ^0.468.0`, Recharts `^3.1.2`
- `@supabase/supabase-js ^2.57.0` + PostgreSQL RLS schema (`supabase/schema.sql`)

## Demo Mode (No Setup Required)
```bash
npm install
npm run dev
```
Open `http://localhost:3000` and sign in with the fictional demo account:
- **Email:** `demo@meridianops.in`
- **Password:** `Demo@12345`

## Optional Supabase Auth Setup
1. Create a Supabase project.
2. Run `supabase/schema.sql` in the SQL Editor *(includes RLS policy fix for `public.businesses` using `id = public.my_business_id()`).*
3. Copy `.env.example` to `.env.local` and set:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
4. Run `npm install && npm run dev` (or deploy to Vercel with the same environment variables).

## Known Limitations
- Workspace records stay in browser `localStorage` and are not yet persisted to Supabase tables.
- The 7-day revenue trend chart uses a fixed sample series, and the default demo reference date is pinned to `2026-09-18` to match the fictional seed orders.
- The **AI Assistant** view uses deterministic keyword matching, not an external LLM.
- `public/manifest.webmanifest` currently has an empty `"icons": []` array.
- UI views live inside a single `app/page.tsx` file.
