# 🌌 NexaShop — Premium Modern E-Commerce Platform

NexaShop is a state-of-the-art, fully responsive, and visually stunning E-Commerce application built using **Next.js (App Router)**, **TypeScript**, **Redux Toolkit**, **Framer Motion**, and **Tailwind CSS**. It is designed with a premium dark theme, glassmorphism, and smooth micro-interactions, making it perfect for a modern portfolio and high-grade internship submission.

---

## ✨ Features & Pages

### 🏠 1. Homepage
*   **Hero Section:** Features interactive floating product cards with parallax micro-animations powered by Framer Motion.
*   **Featured & Trending Products Grid:** Automatically showcases hot deals and top-rated items.
*   **Interactive Categories:** One-click filtering navigation for Electronics, Fashion, Jewelry, etc.
*   **Newsletter & Promo Banners:** Modern marketing banners with beautiful hover effects.

### 🛍 2. Advanced Product Listing
*   **Live Search & Sort:** Real-time search with multiple sorting options (Price Low-to-High, High-to-Low, Top Rated, and Alphabetical).
*   **Multi-Attribute Filtering:** Sidebar/collapsible filters for Category, Price ranges (via sliders), and minimum Customer Rating stars.
*   **Dynamic Layout Toggler:** Instant grid-view to list-view layout switching.
*   **Manual Pagination:** Sleek glassmorphic controls to navigate multiple product pages.

### 📄 3. Rich Product Details Page
*   **High-Res Image Showcase:** Responsive image gallery with zoom-in effects.
*   **Interactive Controls:** Quantity selectors, instant inventory status badges, and dynamic cart-add commands.
*   **Tabbed Specifications & Reviews:** Clean transitions between description details and user comments.
*   **Related Products Carousel:** Suggests contextually relevant items to upsell products.

### 🛒 4. Interactive Cart Drawer
*   **Slide-out Panel:** Fast side cart drawer with overlay controls.
*   **Real-time Computations:** Live calculation of Subtotal, applied discount coupon codes (e.g. `NEXA20`), and shipping costs.
*   **Quantity Modifiers:** Direct additions, subtractions, and removals.

### 💳 5. Multi-Step Checkout Form
*   **Validated Shipping & Billing:** Implemented using **React Hook Form** and **Zod** schema validations.
*   **Secure Payment UI:** Clean visual credit card simulator input field.
*   **Real-time Summary:** Final order cost calculations showing exact discounts.

### 📦 6. Orders History & Status Tracker
*   **Order History Logs:** Summary cards displaying purchase timestamps and tracking IDs.
*   **Live Step Tracker:** Graphical horizontal stepper tracing order progress (Pending ➔ Processing ➔ Shipped ➔ Delivered).
*   **Expandable Details:** Quick-view accordion containing items lists and shipping addresses.

### 🔐 7. Role-Based Authentication
*   **Login & Registration Forms:** Full client-side input validations.
*   **Admin Mode Trigger:** Dedicated demo credentials to trigger admin analytics and moderation privileges (`username: admin`).
*   **Demo Fallback Security:** Safely handles auth tokens and local state.

### 👤 8. User Dashboard
*   **Profile Tab:** Edit full name, email address, phone numbers, and profile picture avatar.
*   **Wishlist Tab:** Beautiful items wishlist grid with instant removal and quick-purchase redirection.
*   **Settings Tab:** Switch notifications and toggle account security variables.

### ⚙️ 9. Bonus (Admin Control Center)
*   **Business Analytics Overview:** Beautiful vertical revenue progression charts and metrics indicators (Revenue, Active Users, Total Orders).
*   **Product Moderation:** Complete database view with stock levels, category listings, ratings, and immediate item removal.
*   **Orders & Users Logs:** Interactive lists of transactions and active member demographics.

---

## 🛠 Tech Stack & Libraries
*   **Core Framework:** Next.js 16 (App Router) & React 19
*   **Language:** TypeScript
*   **Styling:** Tailwind CSS & PostCSS
*   **State Management:** Redux Toolkit & React-Redux
*   **Animations:** Framer Motion
*   **Form & Validation:** React Hook Form & Zod
*   **Icons:** React Icons
*   **Toasts:** React Hot Toast
*   **HTTP Clients:** Axios (integrated with automatic request interceptors)

---

## 🚀 Quick Start & Installation

To run this project locally on your machine:

### 1. Clone the repository
```bash
git clone https://github.com/Aishasiddiqui97/-E-commerce-webapp.git
cd -E-commerce-webapp/ecommerce-app
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start the local development server
```bash
npm run dev
```

### 4. Build for production
```bash
npm run build
```

---

## 🔒 Demo Credentials
Feel free to test all areas of the application using these pre-configured login profiles:
*   **Standard Customer Profile:**
    *   *Username:* `johnd`
    *   *Password:* `m38rmF$`
*   **Administrator Control Profile:**
    *   *Username:* `admin`
    *   *Password:* *(Any password)*

---

## 📁 Folder Structure
```
ecommerce-app/
├── public/                # Static assets and icons
├── src/
│   ├── app/               # Next.js App Router Page directories
│   │   ├── admin/         # Admin Analytics & Management Page
│   │   ├── auth/          # Login, Register, Forgot Password
│   │   ├── checkout/      # Multi-step checkout form
│   │   ├── dashboard/     # User Profile, Wishlist, Settings
│   │   ├── orders/        # Order history and progress stepper
│   │   ├── products/      # Products catalog and details [id]
│   │   ├── globals.css    # Global Tailwind styles & Design tokens
│   │   └── layout.tsx     # Primary sticky layout shell
│   ├── components/        # Reusable component libraries
│   │   ├── home/          # Hero, Banner, Newsletter, Categories
│   │   ├── layout/        # Navbar, Footer, Slide CartDrawer
│   │   └── products/      # ProductCard, skeletons
│   ├── lib/               # Utility functions, Axios configs, mockup databases
│   ├── store/             # Redux Store slices (cart, auth)
│   └── types/             # Global TypeScript declarations
└── tsconfig.json          # TypeScript definitions
```
