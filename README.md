# Direct Transit Landing Page

Chicago senior and medical transportation booking site with MediRoutes API integration.

[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?style=for-the-badge&logo=vercel)](https://vercel.com/transit-trends/v0-medi-routes-api-integration)

## Tech Stack

- **Framework:** Next.js 16 (App Router), React 19
- **Styling:** Tailwind CSS 4, Radix UI components
- **Database:** Supabase (bookings, promo codes, referrals)
- **API Integration:** MediRoutes (trip creation and tracking)
### Data & Components

- **Locations:** Centralized in `lib/locations.ts`. Popular destinations are a derived subset of these locations.
- **Booking Service Types:** Managed in `lib/booking-constants.ts`. Used by both `HeroBookingWidget` and `BookingForm` to ensure consistency.
- **Pricing Plans:** Defined in `lib/pricing.ts`. Surfaces all monetization tiers (pay-per-trip, memberships, corporate) across the site.
- **Reusable UI:** Shared components like `PopularDestinationCard` and `PlanCard` ensure design consistency and zero logic duplication.

## Vercel Setup

1. In [Vercel](https://vercel.com), import the GitHub repo (**Add New** → **Project** → select `direct-transit-landing-page`).
2. **Build & Development Settings:** Framework Preset **Next.js**; build command `pnpm run build` (or leave default).
3. **Environment Variables:** Install the [Doppler integration](https://vercel.com/marketplace/doppler) and map Doppler project **direct-transit** config **prd** to Vercel Production so env vars sync from Doppler. Alternatively, add variables manually in Vercel.
4. Deploy. Each push to `main` triggers a new deployment.

## Getting Started

1. Clone the repository
2. Install dependencies: `pnpm install`
3. **Environment:** Run `doppler setup` once (project **direct-transit**, config **dev**), then start the app with `pnpm dev:doppler`. Alternatively, copy `.env.example` to `.env.local`, fill in values, and use `pnpm dev` (do not commit `.env.local`).
4. Run the development server: `pnpm dev:doppler` or `pnpm dev`

## Environment Variables

Env vars are managed in **Doppler** (project **direct-transit**). Local: use `pnpm dev:doppler`. Production: sync from Doppler to Vercel via the [Doppler Vercel integration](https://vercel.com/marketplace/doppler). See [docs/environment-variables.md](docs/environment-variables.md) and [docs/vercel-env-reference.md](docs/vercel-env-reference.md).

| Variable | Required | Description |
|----------|----------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Yes | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Yes | Supabase anonymous key |
| `NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN` | Yes | Mapbox token (location search, maps) |
| `STRIPE_SECRET_KEY` | Yes (checkout) | Stripe secret key |
| `STRIPE_WEBHOOK_SECRET` | Yes (webhooks) | Stripe webhook signing secret |
| `JWT_SECRET` | No | Magic-link tokens (has fallback) |
| `NEXT_PUBLIC_BASE_URL` | No | Site URL for sitemap (has fallback) |
| `MEDIROUTES_*` | No | MediRoutes API (optional) |

Bookings will work without MediRoutes credentials (stored in Supabase only, no real-time dispatch).

## Database Setup

Run the SQL migration in `scripts/001_create_bookings.sql` against your Supabase project to create the required tables:

- `bookings` - Trip booking records
- `promo_codes` - Discount codes
- `referral_codes` - Referral tracking

## Project Structure

```
app/
├── api/bookings/       # Booking API (POST/GET)
├── api/promo/validate/ # Promo code validation
├── book/               # Booking form page
├── drivers/            # Driver profiles
├── locations/          # Service area pages
├── services/           # Service type pages
└── partners/           # Partner pages
components/
├── booking/            # Booking form
├── ui/                 # Radix-based UI components
└── header/footer       # Layout components
lib/
├── supabase/           # Supabase client (browser/server)
├── mediroutes/         # MediRoutes API client
└── locations.ts        # Static location data
```