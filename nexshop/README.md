# NexShop — MERN E-Commerce Platform

A full-featured, production-ready e-commerce platform built with **MongoDB, Express, React, Node.js (MERN)** and **Tailwind CSS**. Includes a customer storefront (browsing, cart, checkout) and a complete admin dashboard (products, orders, users).

## ✨ Features

**Storefront**
- Home page with hero, categories, featured products
- Product listing with search, category filters, price filters, and sorting
- Product detail page with reviews & ratings
- Persistent shopping cart (localStorage)
- Two-step checkout (shipping address → payment/COD) with server-side price calculation
- Order confirmation & order history
- Auth: register / login (JWT), profile management

**Admin Panel** (`/admin`)
- Dashboard: revenue, orders, products, customers stats, monthly revenue chart, order status breakdown, recent orders, low stock alerts
- Product management: create, edit, delete, feature toggle
- Order management: view details, update order status
- User management: view profiles, suspend/activate, delete (non-admin only)

## 🗂 Project Structure

```
nexshop/
├── backend/                 # Express + MongoDB API
│   ├── config/db.js
│   ├── controllers/         # auth, product, order, user logic
│   ├── middleware/          # JWT auth, admin guard, error handler
│   ├── models/              # User, Product, Order (Mongoose)
│   ├── routes/               # REST API routes
│   ├── seed/                 # demo data + seed script
│   ├── .env.example
│   └── server.js
└── frontend/                 # React (Vite) + Tailwind CSS
    ├── src/
    │   ├── api/axios.js       # axios instance w/ JWT interceptor
    │   ├── components/        # Navbar, Footer, ProductCard, etc.
    │   ├── context/           # Auth, Cart, Toast contexts
    │   ├── pages/              # Home, Products, Cart, Checkout, etc.
    │   │   └── admin/          # Dashboard, AdminProducts, AdminOrders, AdminUsers
    │   ├── App.jsx
    │   └── main.jsx
    ├── tailwind.config.js
    └── vite.config.js
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- MongoDB (local install, or a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster)

### 1. Backend setup

```bash
cd backend
npm install
cp .env.example .env
# edit .env and set your MONGO_URI and a strong JWT_SECRET
npm run seed        # populates demo products + admin/customer accounts
npm run dev          # starts API on http://localhost:5000
```

**Demo accounts created by the seed script:**
| Role     | Email               | Password  |
|----------|---------------------|-----------|
| Admin    | admin@nexshop.com   | admin123  |
| Customer | user@nexshop.com    | user1234  |

### 2. Frontend setup

```bash
cd frontend
npm install
npm run dev          # starts Vite dev server on http://localhost:5173
```

The Vite dev server proxies `/api` requests to `http://localhost:5000`, so both servers can run side by side during development.

Visit **http://localhost:5173** and log in using the demo buttons on the login page (Admin Demo / User Demo) or the accounts above.

## 📦 Production Build & Deployment

### Build the frontend
```bash
cd frontend
npm run build        # outputs static files to frontend/dist
```

### Run everything from the backend (single deployment)
The Express server is already configured to serve `frontend/dist` in production. Steps:

```bash
cd frontend && npm run build
cd ../backend
# ensure NODE_ENV=production in your .env
npm start
```

Your whole app (API + frontend) will now be served from a single Node process — ideal for platforms like **Render, Railway, Fly.io, or a VPS**.

### Deploying separately (e.g. Vercel/Netlify for frontend + Render/Railway for backend)
1. Deploy `backend/` to a Node host (Render, Railway, Fly.io). Set env vars `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL` (your frontend's deployed URL).
2. Deploy `frontend/` to Vercel/Netlify. Set an environment-based API base URL, or configure a proxy/rewrite so `/api/*` requests hit your backend URL.
3. Update CORS `CLIENT_URL` in the backend `.env` to match your deployed frontend domain.

### MongoDB Atlas (recommended for production)
1. Create a free cluster at [mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Add a database user & allow network access (0.0.0.0/0 for simplicity, or your host's IP)
3. Copy the connection string into `MONGO_URI` in `backend/.env`
4. Run `npm run seed` once against production DB to load demo data (optional)

## 🔐 Environment Variables (backend/.env)

```
NODE_ENV=production
PORT=5000
MONGO_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/nexshop
JWT_SECRET=your_long_random_secret
JWT_EXPIRES_IN=30d
CLIENT_URL=https://your-frontend-domain.com
```

## 🛠 Tech Stack
- **Frontend:** React 18, React Router 6, Tailwind CSS, Vite, Axios, Lucide Icons
- **Backend:** Node.js, Express, MongoDB, Mongoose, JWT, bcryptjs
- **Auth:** JWT stored in localStorage, sent via Authorization header

## 📝 Notes
- Payment is implemented as Cash on Delivery (COD) by default. To add Stripe/PayPal, extend `paymentMethod` handling in `orderController.js` and the Checkout page.
- Stock is decremented automatically when an order is placed, and re-validated server-side to prevent overselling.
- All admin routes are protected both client-side (`AdminRoute`) and server-side (`protect` + `admin` middleware) — never trust the frontend alone.

---
Built with ♥ using the MERN stack.
