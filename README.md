# ZAIN Store (v2) — Next.js App Router + Laravel API

A full-stack e-commerce storefront and admin dashboard migrated from **React 19 + Vite (SPA)** to **Next.js 16 (App Router)**, connected to a **Laravel RESTful API** (`Sanctum` authentication, MySQL, Spatie Roles & Permissions).

> **Migration Story (v1 → v2):** This project preserves the exact **ZAIN** Luxury Minimalist (Nixtio-inspired) UI while upgrading the frontend architecture for **SEO**, **performance**, **security**, and **server-first rendering**.

---

## Architecture Upgrade: React SPA (v1) vs Next.js (v2)

| Feature | v1 (`ecommerce-react` — Vite SPA) | v2 (`ecommerce-nextjs` — Next.js 16) |
| :--- | :--- | :--- |
| **Routing** | `react-router-dom` | File-system **App Router** (`layout.js`, `loading.js`, `error.js`, `not-found.js`, `[id]`) |
| **Rendering** | Client-Side Rendering (`CSR`) only | Mixed: **`SSR`**, **`ISR`** (`"use cache"`), **Partial Prerendering**, and **`CSR`** |
| **Data Fetching** | `useEffect` + `axios` in browser | **`async` Server Components** + `cacheLife` / `cacheTag` / `revalidateTag` |
| **Cache Updates** | Manual reload / client refetch | On-demand **`Webhook`** (`POST /api/revalidate`) & **Server Actions** |
| **Auth Storage** | `localStorage` Bearer token | **`HttpOnly Cookies`** (hidden from browser JS) + **`src/proxy.js`** route protection |
| **Mutations** | `onSubmit` + manual `fetch` | **`Server Actions`** (`"use server"`) |
| **SEO & Media** | Single static `index.html` | **`generateMetadata`**, **`Open Graph`**, dynamic **`/sitemap.xml`**, **`next/image`** |

---

## Key Features

### Storefront
- **ZAIN PRO Search & Category Console** with live filtering and category icons
- **All Products with Infinite Scroll** (`IntersectionObserver`) — loads paginated Laravel API results automatically
- **Product Details (`/products/[id]`)** with dynamic SEO metadata, Open Graph preview tags, and optimized `<Image />`
- **Persistent Wishlist (`❤️`)** synced across the storefront and profile using `useSyncExternalStore`
- **Shopping Cart (`/cart`) & Checkout (`/checkout`)** powered by Laravel Sanctum API and **Server Actions**
- **Customer Profile (`/profile`)** with tabbed views: Order History, Account Security, Wishlist, and Personal Info
- **Dark / Light Mode** toggle with zero hydration mismatch

### Admin Dashboard (`/admin`)
- Dedicated full-screen **Nested Layout** with collapsible navigation sidebar (`AdminSidebar`)
- **Command Overview (`/admin`)**: Live MySQL stats (Products, Revenue, Orders, Users), recent orders, and quick actions
- **Categories Manager (`/admin/categories`)**: Full CRUD modal + instant `revalidateTag("categories", "max")`
- **Products Manager (`/admin/products`)**: Search, category filters, CRUD modal + instant `revalidateTag("products", "max")`
- **Orders Manager (`/admin/orders`)**: Status filters, inline status updates, and invoice preview modal
- **Users Manager (`/admin/users`)**: Role filters (`super-admin`, `admin`, `category-manager`, `customer`) and CRUD modal
- **Documents Manager (`/admin/documents`)**: Type filters and notes preview modal

---

## Tech Stack
- **Frontend:** Next.js `16.5.0` (Turbopack, App Router, Cache Components), React `19.3.1`, Tailwind CSS `4`
- **Backend API:** Laravel RESTful API (Sanctum Auth, Spatie Permissions, MySQL)

---

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env.local` and adjust URLs/secrets as needed:
   ```bash
   cp .env.example .env.local
   ```

3. **Run the Laravel API backend (`ecommerce-store`):**
   ```bash
   php artisan serve
   ```
   *(Runs on `http://127.0.0.1:8000`)*

4. **Start the Next.js development server:**
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000`.

---

## On-Demand Revalidation Webhook
When updating a product in Laravel, send a `POST` request to `/api/revalidate`:
```json
{
  "secret": "your-revalidate-secret",
  "productId": 5
}
```
Next.js immediately invalidates the `products` and `product-5` cache tags using `stale-while-revalidate`.
