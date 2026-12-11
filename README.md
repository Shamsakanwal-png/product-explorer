# Product Explorer (React)

A mini e-commerce product explorer built with React + Vite. Data comes from the public API [DummyJSON](https://dummyjson.com/products).

## Features
- Product list as cards with loading and error (with retry) states
- Search box debounced by 500ms using a custom `useDebounce` hook
- Filter by category
- Product detail page using a dynamic route `/product/:id` (React Router)
- Cart built with Context API + `useReducer` (add, remove, update quantity); navbar shows total item count
- Cart saved in `localStorage`, so it survives a page refresh

## Tech
React 18 (functional components + hooks only), React Router v6, Vite, plain CSS.

## Folder structure
```
src/
  components/   Navbar, ProductCard, Loader, ErrorMessage
  context/      CartContext.jsx (reducer + provider + useCart hook)
  hooks/        useDebounce.js
  pages/        Home, ProductDetail, Cart
```

## Setup
```bash
git clone <your-repo-link>
cd product-explorer
npm install
npm run dev
```
Open the URL shown in the terminal (usually http://localhost:5173).

Build for production: `npm run build`

## Screenshots
_Add screenshots here (product list, search/filter, detail page, cart)._

![Home](screenshots/home.png)
![Detail](screenshots/detail.png)
![Cart](screenshots/cart.png)

## Live demo
_Add your Vercel/Netlify link here (optional)._
