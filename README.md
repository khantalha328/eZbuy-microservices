# eZBuy — Microservices-Driven E-Commerce Client Portal

eZBuy is a modern, high-performance e-commerce client application built using **Next.js 14 (App Router)**, **React**, **Redux Toolkit**, and **Tailwind CSS**. It serves as the frontend interface, integrated with mock persistence logic and state synchronization, simulating seamless transactions with backend microservices.

---

## Key Features

* **📦 Responsive Catalog & Filtering**: 
  - Sidebar filters for category switching (Electronics, Fashion, Home & Kitchen, Sports).
  - Dynamic query search filter with immediate badge updates.
  - Interactive price range slider and sorting dropdowns (by price, rating).
* **🛒 Redux State Management**: 
  - Dynamic cart operations (add, remove, adjust quantities, stock limit checks).
  - Wishlist item counters.
  - Hydration-safe local storage persistence to retain cart and session states on page reloads.
* **💳 Secure Checkout Simulation**:
  - Shipping address and billing validation checks.
  - Credit card input validation (16-digit card checks, CVV length, expiry formatting).
  - Auto-generated order tracking numbers.
* **👤 User Profile Portal**:
  - Inline editing and saving of shipping addresses.
  - Scrollable order history dashboard.
  - Expandable order detail lists to inspect previous item purchases.
* **🏷️ Rich Visual Details**:
  - Carousel banner sliders.
  - Product specs list.
  - Breadcrumb navigation paths.
  - Dynamic visual indicators for out-of-stock items, wishlist bookmarks, and cart updates.

---

## Tech Stack

* **Framework**: Next.js 14 (App Router)
* **Language**: TypeScript
* **State Management**: Redux Toolkit & React Redux
* **Styling**: Tailwind CSS & Vanilla CSS
* **Icons**: React Icons (`fa`, `io`, `md` packs)
* **Assets**: High-definition, Unsplash-optimized product visuals

---

## Project Structure

```bash
├── public/
│   └── assets/           # UI elements and country flag graphics
├── src/
│   ├── app/              # Next.js page routes (Cart, Catalog, Profile, etc.)
│   │   ├── about/
│   │   ├── cart/
│   │   ├── chackout/     # Checkout gateway route (eZBuy directory naming)
│   │   ├── contact/
│   │   ├── login/
│   │   ├── products/
│   │   ├── profile/
│   │   └── signup/
│   ├── components/       # Client views corresponding to page routes
│   │   ├── about/
│   │   ├── cart/
│   │   ├── chackout/
│   │   ├── common/       # Global elements (Filters, Language Selectors)
│   │   ├── contact/
│   │   ├── home/
│   │   ├── layout/       # Navigation panels & Footers
│   │   ├── login/
│   │   ├── product-detail/
│   │   ├── products/
│   │   ├── profile/
│   │   └── signup/
│   └── redux/            # Store configurations and slice reducers
│       ├── slices/
│       │   └── slice.ts
│       ├── store.ts
│       └── ReduxProvider.tsx
└── next.config.mjs       # Next.js configurations (image domains whitelist)
```

---

## Getting Started

### 1. Install Dependencies
Initialize node modules:
```bash
npm install
```

### 2. Run the Development Server
Launch the local server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to interact with the application.

### 3. Production Build
Validate production bundles and verify ESLint compliance:
```bash
npm run build
```

---

## Verification & Testing

The application has been fully validated for compilation and functional correctness:
1. **ESLint & TypeScript Verification**: Build compiles without warnings or errors. Hydration-safe guards are implemented to prevent SSR-client state mismatches.
2. **End-to-End Flow Test**: 
   - Browsed catalog pages, filtered items by category, and selected details.
   - Verified cart quantity modifications, subtotal sums, sales tax percentages, and automatic free-shipping thresholds.
   - Completed registration, secure card checkout checkout billing forms, and tracked generated orders inside the user profile history view.
