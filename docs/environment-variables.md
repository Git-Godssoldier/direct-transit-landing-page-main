# Environment variables

Environment variables are managed in **Doppler** as the single source of truth. Do not commit `.env.local`; use it only for local overrides if needed.

## Local development (Doppler)

1. **First-time setup:** In the repo root run `doppler setup`, select project **direct-transit** and config **dev** (or `dev_personal`).
2. **Run the app:** `pnpm dev:doppler` (injects Doppler secrets into `next dev`).
3. **Without Doppler:** You can still use `pnpm dev` if you have a local `.env.local`; Doppler is recommended so values stay in sync with the team.

## Production (Vercel)

Production env vars are synced from Doppler to Vercel via the [Doppler Vercel integration](https://vercel.com/marketplace/doppler). Map Doppler config **prd** to Vercel Production (and **dev** / **stg** to Preview/Development if desired). The Vercel env UI is optional override only.

See [vercel-env-reference.md](./vercel-env-reference.md) for the full variable list and Doppler ↔ Vercel flow.
