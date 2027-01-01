# trackrev_test_app (Lunova)
Next.js (App Router) on Cloudflare Workers via OpenNext. Clerk auth, Supabase DB, Stripe Payment Links.

1. Run `supabase/schema.sql` in the Supabase SQL editor.
2. Local: secrets in `.env.local` / `.dev.vars`; `pnpm dev`.
3. Prod: `wrangler secret put` for CLERK_SECRET_KEY, SUPABASE_SERVICE_ROLE_KEY, STRIPE_WEBHOOK_SECRET, TRK_SECRET_KEY (reports referred signups), STRIPE_SECRET_KEY (checkout needs it to pass the TrackRev visitor id); then `pnpm deploy`.
