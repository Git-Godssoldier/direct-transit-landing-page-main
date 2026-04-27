#!/bin/bash
BASE_URL="http://localhost:3001"

echo "=== Testing Endpoints ==="

echo "1. GET /api/bookings"
curl -s -w "\nHTTP_STATUS:%{http_code}\n" "$BASE_URL/api/bookings?id=test-id"

echo -e "\n2. POST /api/bookings (Invalid Data)"
curl -X POST -s -w "\nHTTP_STATUS:%{http_code}\n" -H "Content-Type: application/json" -d '{}' "$BASE_URL/api/bookings"

echo -e "\n3. POST /api/bookings (Valid-ish Data)"
curl -X POST -s -w "\nHTTP_STATUS:%{http_code}\n" -H "Content-Type: application/json" -d '{"serviceType": "medical", "tripType": "appointment", "pickupDate": "2026-05-01", "pickupTime": "10:00", "pickupAddress": "123 Test St", "pickupCity": "Chicago", "pickupZip": "60601", "dropoffAddress": "456 Main St", "dropoffCity": "Chicago", "dropoffZip": "60602", "passengerFirstName": "John", "passengerLastName": "Doe", "passengerPhone": "3125551234", "bookerEmail": "test@test.com"}' "$BASE_URL/api/bookings"

echo -e "\n4. POST /api/checkout (Invalid Data)"
curl -X POST -s -w "\nHTTP_STATUS:%{http_code}\n" -H "Content-Type: application/json" -d '{}' "$BASE_URL/api/checkout"

echo -e "\n5. POST /api/checkout (Valid-ish Data)"
curl -X POST -s -w "\nHTTP_STATUS:%{http_code}\n" -H "Content-Type: application/json" -d '{"planId": "senior-saver", "customerEmail": "test@test.com"}' "$BASE_URL/api/checkout"

echo -e "\n6. POST /api/membership/portal"
curl -X POST -s -w "\nHTTP_STATUS:%{http_code}\n" -H "Content-Type: application/json" -d '{"email": "test@test.com"}' "$BASE_URL/api/membership/portal"

