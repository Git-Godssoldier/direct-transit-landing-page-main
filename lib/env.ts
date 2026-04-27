import { z } from "zod"

const envSchema = z.object({
  NEXT_PUBLIC_SUPABASE_URL: z.string().url().optional(),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().min(1).optional(),
  NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN: z.string().min(1).optional(),
  STRIPE_SECRET_KEY: z.string().min(1).optional(),
  STRIPE_WEBHOOK_SECRET: z.string().min(1).optional(),
  JWT_SECRET: z.string().min(1).optional(),
  NEXT_PUBLIC_BASE_URL: z.string().url().optional(),
})

// Parse the environment variables. 
// We use safeParse to avoid crashing the whole server if variables are completely missing in local dev,
// but we will export the parsed results so other files can cleanly check them.

const _env = envSchema.safeParse({
  NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
  NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN: process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN,
  STRIPE_SECRET_KEY: process.env.STRIPE_SECRET_KEY,
  STRIPE_WEBHOOK_SECRET: process.env.STRIPE_WEBHOOK_SECRET,
  JWT_SECRET: process.env.JWT_SECRET,
  NEXT_PUBLIC_BASE_URL: process.env.NEXT_PUBLIC_BASE_URL,
})

if (!_env.success) {
  console.error(
    "❌ Invalid environment variables:\n",
    ...Object.entries(_env.error.format())
      .filter(([name, value]) => name !== "_errors")
      .map(([name, value]) => `${name}: ${value}`)
  )
}

export const env = _env.success ? _env.data : {}

// Helper functions for critical path checks
export function requireEnvVar(name: keyof typeof envSchema.shape): string {
  const value = env[name as keyof typeof env]
  if (!value) {
    throw new Error(`Missing critical environment variable: ${name}. Please check your Doppler/Vercel configuration.`)
  }
  return value as string
}
