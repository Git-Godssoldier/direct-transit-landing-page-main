# Vercel environment variables reference

**Production env vars are managed in Doppler** and synced to Vercel via the [Doppler Vercel integration](https://vercel.com/marketplace/doppler). Configure the integration in Doppler (project **direct-transit**, config **prd** → Vercel Production). The Vercel env UI is for overrides only.

## What this app actually reads

| Variable | Used by | In Vercel? |
|----------|---------|------------|
| `NEXT_PUBLIC_SUPABASE_URL` | lib/supabase (client + server) | Yes |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | lib/supabase (client + server) | Yes |
| `NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN` | lib/mapbox, location search, route map | Yes |
| `STRIPE_SECRET_KEY` | checkout, portal, webhooks, confirmation | **No** |
| `STRIPE_WEBHOOK_SECRET` | webhooks/stripe/route.ts | **No** |
| `JWT_SECRET` | lib/tokens (magic links) | No (has fallback) |
| `NEXT_PUBLIC_BASE_URL` | sitemap, robots | No (has fallback) |
| `MEDIROUTES_*` | lib/mediroutes (if used) | No |

## Required for production

All of these live in Doppler (config **prd**); with the Doppler → Vercel integration they sync to Vercel automatically.

- **NEXT_PUBLIC_SUPABASE_URL**
- **NEXT_PUBLIC_SUPABASE_ANON_KEY**
- **NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN**
- **STRIPE_SECRET_KEY** – for checkout, portal, confirmation
- **STRIPE_WEBHOOK_SECRET** – for webhook signature verification (add in Doppler after creating the webhook in Stripe)
- **JWT_SECRET** (optional; app has fallback)
- **NEXT_PUBLIC_BASE_URL** (optional; app has fallback)

## Not used by this Next.js app (removed from Vercel)

These were removed from the project’s Vercel env; the app only needs the four variables listed under “Required for production” plus `STRIPE_SECRET_KEY`. If you use Prisma, Supabase CLI, or another service that needs `POSTGRES_*` or other `SUPABASE_*` vars, add them back in Vercel or in that service’s config.

## STRIPE_WEBHOOK_SECRET

Add it in **Doppler** (config **prd**) after you create a webhook in Stripe; it will sync to Vercel via the integration.

1. Stripe Dashboard → Developers → Webhooks → Add endpoint.
2. URL: `https://<your-vercel-domain>/api/webhooks/stripe`
3. Copy the **Signing secret** (starts with `whsec_`).
4. In Doppler: set `STRIPE_WEBHOOK_SECRET` in the **prd** config.

Until this is set, the webhook route returns 503 with a message pointing to this setup.

## Security note

Don’t paste full secret values in tickets or docs. In Vercel, mark secrets as sensitive so values aren’t shown in the UI after save.
