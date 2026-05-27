# Cafe Order API

Spring Boot backend sederhana untuk sistem Cafe Order Management dengan CRUD, JWT Login, dan RBAC.

## Tech Stack

- Java 17
- Spring Boot 3.3.5
- Maven
- PostgreSQL
- Spring Web
- Spring Data JPA
- Spring Security
- JWT Authentication
- Validation
- Lombok

## Database

Buat database PostgreSQL:

```sql
CREATE DATABASE cafe_order_db;
```

Config ada di:

```txt
src/main/resources/application.yml
```

Default:

```yml
username: elishasaununu
password:
```

## Cara Run

```bash
cd cafe-order-api
mvn clean install
mvn spring-boot:run
```

Server jalan di:

```txt
http://localhost:8080
```

## Dummy Login

Semua password dummy:

```txt
password123
```

Akun:

```txt
ADMIN    : admin@cafe.com
STAFF    : staff@cafe.com
CUSTOMER : customer1@cafe.com
CUSTOMER : customer2@cafe.com
```

## Curl Testing

### 1. Register user

```bash
curl -X POST http://localhost:8080/api/auth/register \
-H "Content-Type: application/json" \
-d '{
  "name": "Elisha Customer",
  "email": "elisha@cafe.com",
  "password": "password123",
  "role": "CUSTOMER"
}'
```

### 2. Login ADMIN

```bash
curl -X POST http://localhost:8080/api/auth/login \
-H "Content-Type: application/json" \
-d '{
  "email": "admin@cafe.com",
  "password": "password123"
}'
```

### 3. Login STAFF

```bash
curl -X POST http://localhost:8080/api/auth/login \
-H "Content-Type: application/json" \
-d '{
  "email": "staff@cafe.com",
  "password": "password123"
}'
```

### 4. Login CUSTOMER

```bash
curl -X POST http://localhost:8080/api/auth/login \
-H "Content-Type: application/json" \
-d '{
  "email": "customer1@cafe.com",
  "password": "password123"
}'
```

Simpan token dari response, lalu pakai:

```bash
TOKEN="ISI_TOKEN_DI_SINI"
```

### 5. CRUD MenuItem sebagai ADMIN

Create:

```bash
curl -X POST http://localhost:8080/api/menu-items \
-H "Authorization: Bearer $TOKEN" \
-H "Content-Type: application/json" \
-d '{
  "namaMenu": "Vanilla Latte",
  "kategoriMenu": "COFFEE",
  "harga": 38000,
  "deskripsi": "Latte dengan vanilla syrup",
  "statusMenu": "TERSEDIA"
}'
```

Get all:

```bash
curl -X GET http://localhost:8080/api/menu-items \
-H "Authorization: Bearer $TOKEN"
```

Update:

```bash
curl -X PUT http://localhost:8080/api/menu-items/1 \
-H "Authorization: Bearer $TOKEN" \
-H "Content-Type: application/json" \
-d '{
  "namaMenu": "Americano Large",
  "kategoriMenu": "COFFEE",
  "harga": 28000,
  "deskripsi": "Kopi hitam ukuran besar",
  "statusMenu": "TERSEDIA"
}'
```

Delete:

```bash
curl -X DELETE http://localhost:8080/api/menu-items/1 \
-H "Authorization: Bearer $TOKEN"
```

### 6. Melihat MenuItem sebagai CUSTOMER

Login customer dulu, lalu pakai token customer:

```bash
curl -X GET http://localhost:8080/api/menu-items \
-H "Authorization: Bearer $CUSTOMER_TOKEN"
```

### 7. Membuat order sebagai CUSTOMER

```bash
curl -X POST http://localhost:8080/api/orders \
-H "Authorization: Bearer $CUSTOMER_TOKEN" \
-H "Content-Type: application/json" \
-d '{
  "menuItemId": 2,
  "jumlah": 2,
  "catatan": "Less ice"
}'
```

### 8. Update status order sebagai STAFF

```bash
curl -X PATCH http://localhost:8080/api/orders/1/status \
-H "Authorization: Bearer $STAFF_TOKEN" \
-H "Content-Type: application/json" \
-d '{
  "statusOrder": "DIPROSES"
}'
```

### 9. Request ditolak karena role tidak sesuai

CUSTOMER mencoba create MenuItem:

```bash
curl -X POST http://localhost:8080/api/menu-items \
-H "Authorization: Bearer $CUSTOMER_TOKEN" \
-H "Content-Type: application/json" \
-d '{
  "namaMenu": "Illegal Menu",
  "kategoriMenu": "COFFEE",
  "harga": 20000,
  "deskripsi": "Customer tidak boleh create menu",
  "statusMenu": "TERSEDIA"
}'
```

Harusnya response `403 Forbidden`.
