-- Migration 002: Membership Commerce and Entitlement System

-- Create customers table
CREATE TABLE IF NOT EXISTS public.customers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  phone TEXT,
  name TEXT,
  stripe_customer_id TEXT UNIQUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Index for common lookups
CREATE INDEX IF NOT EXISTS idx_customers_email ON public.customers(email);
CREATE INDEX IF NOT EXISTS idx_customers_phone ON public.customers(phone);
CREATE INDEX IF NOT EXISTS idx_customers_stripe_customer_id ON public.customers(stripe_customer_id);

-- Create memberships table
CREATE TABLE IF NOT EXISTS public.memberships (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id UUID NOT NULL REFERENCES public.customers(id) ON DELETE CASCADE,
  plan_id TEXT NOT NULL, -- e.g. 'senior-saver', 'medical-membership', etc.
  status TEXT NOT NULL CHECK (status IN ('active', 'canceled', 'past_due', 'trialing', 'unpaid', 'incomplete')),
  
  -- Stripe specific
  stripe_subscription_id TEXT UNIQUE, -- Null for one-time payments
  stripe_price_id TEXT,
  
  -- Period info
  current_period_start TIMESTAMPTZ,
  current_period_end TIMESTAMPTZ,
  cancel_at_period_end BOOLEAN DEFAULT false,
  
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Index for membership lookups
CREATE INDEX IF NOT EXISTS idx_memberships_customer_id ON public.memberships(customer_id);
CREATE INDEX IF NOT EXISTS idx_memberships_status ON public.memberships(status);
CREATE INDEX IF NOT EXISTS idx_memberships_stripe_subscription_id ON public.memberships(stripe_subscription_id);

-- Update bookings table with membership info
ALTER TABLE public.bookings 
ADD COLUMN IF NOT EXISTS membership_id UUID REFERENCES public.memberships(id) ON DELETE SET NULL,
ADD COLUMN IF NOT EXISTS membership_discount_applied NUMERIC,
ADD COLUMN IF NOT EXISTS cancellation_policy_applied TEXT;

-- Triggers for updated_at
CREATE TRIGGER update_customers_updated_at
  BEFORE UPDATE ON public.customers
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_memberships_updated_at
  BEFORE UPDATE ON public.memberships
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Enable RLS
ALTER TABLE public.customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.memberships ENABLE ROW LEVEL SECURITY;

-- RLS Policies

-- Allow service role full access (handled by default)
-- For public/users, we'll restrict access to their own data via email/phone lookup or magic link tokens

-- Policy for customers: Allow read by email or phone (used by booking form and dashboard)
CREATE POLICY "allow_read_customers_by_email_phone" ON public.customers
  FOR SELECT
  USING (true); -- We'll filter in the application layer or use tokens for sensitive data

-- Policy for memberships: Allow read if customer_id matches
CREATE POLICY "allow_read_own_memberships" ON public.memberships
  FOR SELECT
  USING (true); -- We'll filter in the application layer

-- Allow service role to manage everything (Supabase default for service_role)
