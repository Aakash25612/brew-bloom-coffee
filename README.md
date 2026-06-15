# Brew & Bloom Coffee — Order Demo

A polished **frontend-only** React demo for a coffee shop mobile ordering experience. Built as a client preview showcasing menu browsing, drink customization, cart management, and checkout flow.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)

## Features

- **Hero landing** with order-ahead messaging and shop highlights
- **Full menu** with 19 items across hot coffee, cold brew, tea, pastries, and light bites
- **Category filtering** for quick browsing
- **Drink customization** — size, milk alternatives, and extras with live pricing
- **Shopping cart** with quantity controls and tax calculation
- **Checkout flow** — customer info, pickup time, payment method (demo)
- **Order confirmation** screen with order number
- **Mobile-first** responsive design with warm coffee-shop aesthetic

## Tech stack

- React 19 + Vite 8
- Plain CSS (no UI framework — custom design system)
- Context API for cart state
- No backend, API, or real payments

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Build for production

```bash
npm run build
npm run preview
```

## Demo flow

1. Browse the menu or tap **Customer favorites**
2. Tap **Customize** on any item to pick size, milk, and extras
3. **Add to Cart** and open the cart from the header
4. **Proceed to Checkout**, fill in details, and place the order
5. View the confirmation screen with your order number

## Project structure

```
src/
├── components/     # UI components (Header, Hero, Cart, Checkout, etc.)
├── context/        # Cart state management
├── data/           # Menu items, pricing, and options
├── App.jsx         # Main app layout
└── App.css         # Styles
```

## Notes

This is a **demo frontend only** intended for client review. To go to production you would add:

- Backend API for orders and menu management
- User authentication and order history
- Real payment processing (Stripe, Square, etc.)
- Push notifications for order ready status

---

Built for coffee shop client demo · Frontend preview only
