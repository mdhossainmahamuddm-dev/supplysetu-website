# SupplySetu Frontend (API-connected preview)

## Requirements
- Node.js 20+
- SupplySetu backend running at `http://localhost:4000/api`

## Setup
1. Copy `.env.example` to `.env.local`.
2. Set `NEXT_PUBLIC_API_URL` to your backend API URL.
3. Install packages: `npm install`
4. Start frontend: `npm run dev`
5. Open `http://localhost:3000`.

## Connected workflows
- Loads public products and categories from the API.
- Buyer/Supplier registration and login; JWT stored in browser localStorage.
- Buyer quotation requests are saved to PostgreSQL through `/api/inquiries`.
- Supplier can submit a product and wholesale offer for review.
- Admin can verify suppliers and approve/reject products and offers.

The public product API intentionally does not return supplier identity/contact/location. If the API is unavailable, the UI shows the original sample catalog. This is an integration starter, not a production-hardened deployment.
