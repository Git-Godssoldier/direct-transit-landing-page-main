#!/bin/bash
BASE_URL="http://localhost:3001"

echo "=== Testing Endpoints Part 2 ==="

echo "7. POST /api/promo (Valid-ish Data)"
curl -X POST -s -w "\nHTTP_STATUS:%{http_code}\n" -H "Content-Type: application/json" -d '{"code": "SUMMER20", "amount": 100}' "$BASE_URL/api/promo"

echo -e "\n8. POST /api/webhooks/stripe"
curl -X POST -s -w "\nHTTP_STATUS:%{http_code}\n" -H "Content-Type: application/json" -H "stripe-signature: fake_signature" -d '{}' "$BASE_URL/api/webhooks/stripe"

