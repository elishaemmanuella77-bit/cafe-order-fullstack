# cafe-order-frontend

Frontend React + Vite untuk Spring Boot Cafe Order Management dengan RBAC Login.

## Install

```bash
npm install
npm run dev
```

Backend harus jalan di:

```bash
http://localhost:8080
```

## Build

```bash
npm run build
```

## Catatan login response

Jika response login backend berbeda, ubah bagian ini di `src/pages/auth/LoginPage.jsx`:

```javascript
const token = data.token || data.accessToken || data.jwt;
const role = normalizeRole(data.role || data.user?.role);
const name = data.name || data.user?.name || data.user?.username || "";
const email = data.email || data.user?.email || form.email;
```
