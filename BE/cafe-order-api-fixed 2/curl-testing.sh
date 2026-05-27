#!/bin/bash

BASE_URL="http://localhost:8080"

echo "Login ADMIN"
ADMIN_TOKEN=$(curl -s -X POST $BASE_URL/api/auth/login \
-H "Content-Type: application/json" \
-d '{"email":"admin@cafe.com","password":"password123"}' | sed -n 's/.*"token":"\([^"]*\)".*/\1/p')

echo "Login STAFF"
STAFF_TOKEN=$(curl -s -X POST $BASE_URL/api/auth/login \
-H "Content-Type: application/json" \
-d '{"email":"staff@cafe.com","password":"password123"}' | sed -n 's/.*"token":"\([^"]*\)".*/\1/p')

echo "Login CUSTOMER"
CUSTOMER_TOKEN=$(curl -s -X POST $BASE_URL/api/auth/login \
-H "Content-Type: application/json" \
-d '{"email":"customer1@cafe.com","password":"password123"}' | sed -n 's/.*"token":"\([^"]*\)".*/\1/p')

echo "ADMIN create menu"
curl -X POST $BASE_URL/api/menu-items \
-H "Authorization: Bearer $ADMIN_TOKEN" \
-H "Content-Type: application/json" \
-d '{"namaMenu":"Vanilla Latte","kategoriMenu":"COFFEE","harga":38000,"deskripsi":"Latte vanilla","statusMenu":"TERSEDIA"}'

echo "CUSTOMER view menu"
curl -X GET $BASE_URL/api/menu-items \
-H "Authorization: Bearer $CUSTOMER_TOKEN"

echo "CUSTOMER create order"
curl -X POST $BASE_URL/api/orders \
-H "Authorization: Bearer $CUSTOMER_TOKEN" \
-H "Content-Type: application/json" \
-d '{"menuItemId":2,"jumlah":2,"catatan":"Less ice"}'

echo "STAFF update order status"
curl -X PATCH $BASE_URL/api/orders/1/status \
-H "Authorization: Bearer $STAFF_TOKEN" \
-H "Content-Type: application/json" \
-d '{"statusOrder":"DIPROSES"}'

echo "CUSTOMER rejected create menu"
curl -X POST $BASE_URL/api/menu-items \
-H "Authorization: Bearer $CUSTOMER_TOKEN" \
-H "Content-Type: application/json" \
-d '{"namaMenu":"Illegal Menu","kategoriMenu":"COFFEE","harga":20000,"deskripsi":"Should be denied","statusMenu":"TERSEDIA"}'
