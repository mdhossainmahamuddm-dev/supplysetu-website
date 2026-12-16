# SupplySetu Backend API

## Requirements
- Node.js 20+
- Docker Desktop (for local PostgreSQL)

## Setup
1. Copy `.env.example` to `.env`. Change the database password and use a long random `JWT_SECRET`.
2. Set `SEED_ADMIN_EMAIL` and `SEED_ADMIN_PASSWORD` to create your first admin.
3. Start PostgreSQL: `docker compose up -d`
4. Install packages: `npm install`
5. Generate Prisma client: `npx prisma generate`
6. Create database tables: `npx prisma migrate dev --name init`
7. Seed categories and admin: `npm run prisma:seed`
8. Start API: `npm run start:dev`

API base: `http://localhost:4000/api`

## Endpoints
- `POST /auth/register`, `POST /auth/login`, `GET /auth/me`
- `GET /categories`, `GET /products`, `GET /products/:id`
- `POST /products`, `POST /products/offers` (Supplier)
- `POST /inquiries`, `GET /buyer/inquiries` (Buyer)
- `GET /admin/overview`, `GET /admin/suppliers/pending`, `PATCH /admin/suppliers/:id/review?approve=true`
- `GET /admin/products/pending`, `PATCH /admin/products/:id/review?approve=true`
- `GET /admin/offers/pending`, `PATCH /admin/offers/:id/review?approve=true`
- `GET /admin/inquiries`, `POST /admin/quotations`

Send the JWT as `Authorization: Bearer <accessToken>`.

## Important
Public product responses omit supplier identity, contact, email, address and supplier profile identifiers. Supplier profiles start as PENDING; an Admin must verify them before their offers are eligible for public display. Products and offers also require Admin approval.

Before production, add email/phone verification, password reset, refresh-token rotation, HttpOnly cookie strategy, rate limiting, admin 2FA, audit logs, monitoring, backups, API tests, pagination, secure image upload, ownership checks, transaction-safe order/commission/payment workflows, and a security review. This starter has not been production-certified.
