-- Migration: Add Mapbox coordinate and fare columns to bookings table
-- This migration adds support for storing GPS coordinates and distance-based fare calculations

-- Add coordinate columns for pickup location
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS pickup_lat DECIMAL(10, 7);
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS pickup_lng DECIMAL(10, 7);

-- Add coordinate columns for dropoff location  
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS dropoff_lat DECIMAL(10, 7);
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS dropoff_lng DECIMAL(10, 7);

-- Add distance and duration columns
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS distance_miles DECIMAL(6, 2);
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS duration_minutes INTEGER;

-- Add estimated fare column
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS estimated_fare DECIMAL(8, 2);

-- Add index for coordinate-based queries (useful for dispatch optimization)
CREATE INDEX IF NOT EXISTS idx_bookings_pickup_coords ON bookings (pickup_lat, pickup_lng);
CREATE INDEX IF NOT EXISTS idx_bookings_dropoff_coords ON bookings (dropoff_lat, dropoff_lng);

-- Comment on columns for documentation
COMMENT ON COLUMN bookings.pickup_lat IS 'Latitude of pickup location from Mapbox geocoding';
COMMENT ON COLUMN bookings.pickup_lng IS 'Longitude of pickup location from Mapbox geocoding';
COMMENT ON COLUMN bookings.dropoff_lat IS 'Latitude of dropoff location from Mapbox geocoding';
COMMENT ON COLUMN bookings.dropoff_lng IS 'Longitude of dropoff location from Mapbox geocoding';
COMMENT ON COLUMN bookings.distance_miles IS 'Route distance in miles from Mapbox Directions API';
COMMENT ON COLUMN bookings.duration_minutes IS 'Estimated travel time in minutes from Mapbox Directions API';
COMMENT ON COLUMN bookings.estimated_fare IS 'Calculated fare based on distance and service type';
