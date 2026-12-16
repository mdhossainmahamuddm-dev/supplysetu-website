# SupplySetu — Integrated Frontend + Backend Starter

This package combines the existing bilingual Next.js frontend with the NestJS API and PostgreSQL/Prisma backend, and adds the first API-connected workflows.

## Folder structure
- `supplysetu-frontend/` — Next.js UI, API client, login/registration, live product catalog, buyer inquiry submission, supplier product/offer submission, admin verification and approval, admin quotation creation.
- `supplysetu-backend/` — NestJS REST API, JWT auth, Prisma schema, PostgreSQL Docker Compose, seed categories/admin, categories endpoint, supplier verification and admin inquiry/quotation endpoints.

## Run locally

### 1. Start backend and database
```bash
cd supplysetu-backend
cp .env.example .env
```
Edit `.env` before running:
- Change the PostgreSQL password in `DATABASE_URL`.
- Set a long random `JWT_SECRET` (at least 32 characters).
- Set `SEED_ADMIN_EMAIL` and `SEED_ADMIN_PASSWORD` to your own admin credentials.

Then run:
```bash
docker compose up -d
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run prisma:seed
npm run start:dev
```
Backend API: `http://localhost:4000/api`

### 2. Start frontend
Open another terminal:
```bash
cd supplysetu-frontend
cp .env.example .env.local
npm install
npm run dev
```
Open `http://localhost:3000`.

## First-use workflow
1. Register a Buyer account and a Supplier account from the account page.
2. Sign in as the Supplier and submit a product and wholesale offer.
3. Sign in with the Admin email/password from backend `.env`.
4. Admin verifies the supplier, then approves the product and offer.
5. The approved product and price range appear in the public catalog.
6. Sign in as Buyer, open the product and request a quotation.
7. Admin opens the quotation requests queue and sends a unit-price quotation.
8. Buyer can view the inquiry and quotation in the Buyer Dashboard.

## Important limitations
- This is a development integration starter, not a deployed or production-ready marketplace.
- The frontend keeps the JWT in localStorage for this prototype. Production should use a hardened HttpOnly cookie/session design and additional CSRF/XSS protections.
- No real payment gateway, order fulfilment, commission settlement, supplier data import, image upload, email/SMS verification, password reset, refresh-token rotation, or production monitoring is implemented yet.
- Public product responses deliberately exclude supplier identity, contact details, email, address and supplier profile IDs.
- No real supplier catalogue is preloaded. Add products through Supplier Dashboard and approve them through Admin Dashboard.
- Build/runtime testing was not completed in this environment because package installation timed out. Install dependencies and run the setup steps locally; resolve any environment-specific errors before deployment.
