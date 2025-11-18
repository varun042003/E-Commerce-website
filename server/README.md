# Server - Node.js/Express E-commerce Backend

This server uses Express, MongoDB (mongoose), and JWT for authentication.

Install dependencies:

```bash
cd server
npm install
```

Add a `.env` file (copy from `.env.example`) and populate `MONGO_URI` and `JWT_SECRET`.

Run in development with nodemon:

```bash
npm run dev
```

Seed some sample products:

```bash
node seed.js
```

API Endpoints:

- POST /api/auth/register
- POST /api/auth/login
- GET /api/products
- GET /api/products/:id
- GET /api/cart (protected)
- POST /api/cart/add (protected)
- DELETE /api/cart/remove/:productId (protected)
- POST /api/orders/checkout (protected)

