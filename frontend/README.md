# ShopSphere Frontend

React + Vite storefront for the uploaded ShopSphere Spring Boot microservices.

## Requirements
- Node.js 20 LTS or newer
- npm
- PostgreSQL and the four backend services running

## Setup
1. Open a terminal in the `frontend` folder.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env` and verify the four API URLs.
4. Add the Razorpay **Key ID** to `VITE_RAZORPAY_KEY_ID` for online payment testing. Never add the Razorpay Key Secret to frontend environment variables.
5. Start the frontend:
   ```bash
   npm run dev
   ```
6. Open http://localhost:5173

## Backend endpoints used
- User: `http://localhost:8085/api/users`
- Product: `http://localhost:8086/api/products`
- Order: `http://localhost:8087/api/orders`
- Payment: `http://localhost:8088/api/payments`

## Current integration notes
- Product catalogue and search/filter UI use the Product Service APIs.
- Customer lookup uses `GET /api/users` and registration uses `POST /api/users`.
- Checkout creates one order per cart product because the current CreateOrderRequest accepts one `productId` and one `quantity`.
- COD is initiated by Order Service internally. Online payments use the Razorpay Checkout script and the Order Service verification endpoint.
- Delivery address is collected in the UI but the current backend CreateOrderRequest does not persist delivery address fields.
- Wishlist, newsletter, product reviews/ratings and category taxonomy are UI placeholders, not connected backend capabilities.
- Order list displays the fields currently returned by OrderResponse. It does not yet display product names because OrderResponse returns productId only.

## Important backend fixes before production
1. Ensure CORS allows `http://localhost:5173` on **all four** services (not just payment service).
2. Fix UserController's `GET /api/users/id` mapping: it declares a `@PathVariable` but the route has no `{id}`. Recommended mapping: `@GetMapping("/{id}")`.
3. Ensure UserService `updateUser` saves the updated entity and handles a missing user without `Optional.get()` failure. Add a matching `PUT /api/users/{id}` endpoint if update is required.
4. Check product/order/payment datasource URLs: the uploaded YAML defaults all four services to `shopsphere_users`. Confirm this is intentional; otherwise configure separate DBs.
5. Confirm stock reservation/decrement occurs during successful order creation. The Product entity has a `reserveStock` method, but the inspected OrderService flow only reads product stock.
6. The current checkout loops over cart products. If payment for a later item fails, earlier items may already have been created/paid. A single multi-item order API and transactional checkout would be safer.
7. Do not deploy with test credentials or expose Razorpay Key Secret. Keep secrets server-side.
8. Add authentication/authorization, server-side validation, proper exception responses, and delivery-address persistence before production.
