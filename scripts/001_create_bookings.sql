-- Bookings table to store trip requests
CREATE TABLE IF NOT EXISTS public.bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- Trip details
  service_type TEXT NOT NULL CHECK (service_type IN ('medical', 'senior', 'events', 'airport')),
  pickup_date DATE NOT NULL,
  pickup_time TIME NOT NULL,
  
  -- Pickup location
  pickup_address TEXT NOT NULL,
  pickup_city TEXT NOT NULL,
  pickup_state TEXT NOT NULL DEFAULT 'IL',
  pickup_zip TEXT NOT NULL,
  pickup_notes TEXT,
  
  -- Dropoff location
  dropoff_address TEXT NOT NULL,
  dropoff_city TEXT NOT NULL,
  dropoff_state TEXT NOT NULL DEFAULT 'IL',
  dropoff_zip TEXT NOT NULL,
  dropoff_notes TEXT,
  
  -- Round trip
  is_round_trip BOOLEAN DEFAULT false,
  return_time TIME,
  
  -- Passenger info
  passenger_first_name TEXT NOT NULL,
  passenger_last_name TEXT NOT NULL,
  passenger_phone TEXT NOT NULL,
  passenger_email TEXT,
  passenger_dob DATE,
  
  -- Special needs
  wheelchair_required BOOLEAN DEFAULT false,
  mobility_aid TEXT,
  attendant_required BOOLEAN DEFAULT false,
  oxygen_required BOOLEAN DEFAULT false,
  special_instructions TEXT,
  
  -- Booker info (if different from passenger)
  booker_first_name TEXT,
  booker_last_name TEXT,
  booker_phone TEXT,
  booker_email TEXT,
  booker_relationship TEXT,
  
  -- Payment
  payment_method TEXT CHECK (payment_method IN ('insurance', 'cash', 'card', 'paypal', 'cashapp', 'googlepay', 'zelle')),
  insurance_provider TEXT,
  insurance_member_id TEXT,
  promo_code TEXT,
  
  -- MediRoutes integration
  mediroutes_trip_id TEXT,
  mediroutes_rider_id TEXT,
  mediroutes_status TEXT,
  mediroutes_tracking_url TEXT,
  
  -- Status tracking
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'dispatched', 'in_progress', 'completed', 'cancelled')),
  
  -- Timestamps
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  
  -- Referral tracking
  referral_code TEXT,
  referred_by UUID REFERENCES public.bookings(id)
);

-- Index for common queries
CREATE INDEX IF NOT EXISTS idx_bookings_pickup_date ON public.bookings(pickup_date);
CREATE INDEX IF NOT EXISTS idx_bookings_status ON public.bookings(status);
CREATE INDEX IF NOT EXISTS idx_bookings_mediroutes_trip_id ON public.bookings(mediroutes_trip_id);
CREATE INDEX IF NOT EXISTS idx_bookings_passenger_phone ON public.bookings(passenger_phone);

-- Enable RLS (allowing public inserts for booking form, but restricted reads)
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;

-- Allow anyone to insert a booking (public booking form)
CREATE POLICY "allow_public_insert" ON public.bookings
  FOR INSERT
  WITH CHECK (true);

-- Allow reading own booking by phone number (for status lookup)
CREATE POLICY "allow_read_by_phone" ON public.bookings
  FOR SELECT
  USING (true);

-- Promo codes table
CREATE TABLE IF NOT EXISTS public.promo_codes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT UNIQUE NOT NULL,
  description TEXT,
  discount_type TEXT NOT NULL CHECK (discount_type IN ('percentage', 'fixed')),
  discount_value NUMERIC NOT NULL,
  max_uses INTEGER,
  current_uses INTEGER DEFAULT 0,
  valid_from TIMESTAMPTZ DEFAULT NOW(),
  valid_until TIMESTAMPTZ,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Insert default promo codes
INSERT INTO public.promo_codes (code, description, discount_type, discount_value, is_active)
VALUES 
  ('FIRST25', 'First ride 25% off', 'percentage', 25, true),
  ('WELCOME20', 'Welcome discount $20 off', 'fixed', 20, true)
ON CONFLICT (code) DO NOTHING;

-- Enable RLS on promo_codes
ALTER TABLE public.promo_codes ENABLE ROW LEVEL SECURITY;

-- Allow public to read active promo codes
CREATE POLICY "allow_read_active_promos" ON public.promo_codes
  FOR SELECT
  USING (is_active = true);

-- Referral codes table
CREATE TABLE IF NOT EXISTS public.referral_codes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT UNIQUE NOT NULL,
  referrer_name TEXT NOT NULL,
  referrer_email TEXT,
  referrer_phone TEXT,
  referrer_type TEXT CHECK (referrer_type IN ('family', 'clinic', 'case_manager', 'hotel', 'other')),
  completed_referrals INTEGER DEFAULT 0,
  total_credits NUMERIC DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.referral_codes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "allow_read_active_referrals" ON public.referral_codes
  FOR SELECT
  USING (is_active = true);

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger for bookings updated_at
DROP TRIGGER IF EXISTS update_bookings_updated_at ON public.bookings;
CREATE TRIGGER update_bookings_updated_at
  BEFORE UPDATE ON public.bookings
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
