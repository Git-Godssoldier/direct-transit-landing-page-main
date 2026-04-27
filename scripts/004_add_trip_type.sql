-- Migration: Add trip_type column for MediRoutes integration
-- Execute via Supabase MCP tool

ALTER TABLE bookings ADD COLUMN IF NOT EXISTS trip_type TEXT 
  DEFAULT 'appointment' 
  CHECK (trip_type IN ('appointment', 'willcall', 'return'));

COMMENT ON COLUMN bookings.trip_type IS 'Trip type for MediRoutes: appointment (fixed time), willcall (pickup when ready), return (return leg)';
