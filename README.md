# Ema-John Shopping App

A React, Vite, and React Router e-commerce storefront featuring paginated product browsing, persistent localStorage cart state, and order review.

## Features
- Paginated product listing (`/products`, `/productsCount`) with configurable page size (`5`, `10`, `20`, `50`)
- Add to Cart, Clear Cart, and Order Summary tax/shipping calculations
- Orders review route powered by `cartProductsLoader` (`POST /productsById`) and `localStorage` (`fakedb.js`)

## Tech Stack
- React 18, Vite, React Router v6, FontAwesome

## Routes
- `/` — Paginated Shop catalog and Order Summary
- `/orders` — Saved cart items review and item removal
- `/inventory`, `/checkout`, `/login` — Placeholder views

## Run Locally
```bash
npm install
npm run dev
```
