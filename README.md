# Meridian Ops

Production-looking AI-powered Business Operating System for Indian MSMEs, optimized for a fast demo and Supabase/Vercel deployment.

## Demo mode
No environment variables required.
- Email: `demo@meridianops.in`
- Password: `Demo@12345`

Demo data is fictional and stored in browser localStorage.

## Production mode
1. Create a Supabase project.
2. Run `supabase/schema.sql` in SQL Editor.
3. Put `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` in `.env.local`.
4. `npm install`
5. `npm run dev`
6. Deploy the repository to Vercel and add the same environment variables.

Supabase Auth + RLS should be configured before using real business data.
