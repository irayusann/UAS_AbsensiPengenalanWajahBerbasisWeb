#!/bin/bash

echo "Testing Absensi API Login"
echo "═══════════════════════════════════════════════════════════"

# Test MySQL connection first
echo "1. Testing MySQL connection..."
php /c/xampp/htdocs/test-mysql.php
echo ""

# Test API login
echo "2. Testing API Login endpoint..."
curl -X POST http://localhost/absensi/api/auth.php?action=login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"admin123"}' \
  -s -w "\nStatus: %{http_code}\n"

echo ""
echo "3. Testing invalid login..."
curl -X POST http://localhost/absensi/api/auth.php?action=login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"wrong"}' \
  -s -w "\nStatus: %{http_code}\n"

echo ""
echo "═══════════════════════════════════════════════════════════"
