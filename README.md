# 🛍️ ShopEase E-Commerce

ShopEase is a modern and responsive e-commerce web application built with React and Vite. It provides a complete shopping experience including product browsing, searching, filtering, wishlist management, cart functionality, authentication, checkout, and responsive design.

🌐 **Live Demo:**  
https://shopease-ecommerce.netlify.app

💻 **GitHub Repository:**  
https://github.com/USMAN-coder214/shopease-ecommerce

---

## 📸 Project Preview

ShopEase includes a clean and modern user interface designed for desktop, tablet, and mobile devices.

Main sections include:

- Home Page
- Products Page
- Product Details
- Wishlist
- Shopping Cart
- Login
- Checkout
- Deals
- About Us
- Contact Section

---

## ✨ Features

### 🏠 Home Page

- Responsive navigation bar
- Hero section
- Service benefits
- Featured categories
- Featured products
- Deals banner
- Footer with contact information

### 🔍 Product Search

Users can search for products directly from the navigation bar.

Example:


Search "lipstick"
        ↓
Products Page
        ↓
Matching products displayed

🛒 Products Page

Users can:

Browse products
Search products
Filter by category
Filter by price
Filter by rating
Sort products
Navigate using pagination
View product details
📦 Product Details

Each product has a dedicated details page displaying:

Product images
Product title
Category
Rating
Reviews
Price
Discount
Description
Stock information
Quantity selector
Add to Cart
Add to Wishlist
Product benefits
Description, specifications, and reviews tabs
❤️ Wishlist

Users can:

Add products to wishlist
Remove products from wishlist
Move products from wishlist to cart
Clear the complete wishlist

Wishlist data is persisted using Zustand.

🛒 Shopping Cart

The cart supports:

Add products
Remove products
Increase quantity
Decrease quantity
Stock-based quantity limits
Clear cart
Subtotal calculation
Shipping calculation
Total price calculation

Cart data is persisted between page refreshes.

🔐 Authentication

Authentication is implemented using the DummyJSON authentication API.

Features include:

Login form
Form validation
Show/hide password
Authentication state
Persisted login session
Logout
Protected checkout route
Demo Credentials
Username: emilys
Password: emilyspass
💳 Checkout

The checkout page includes:

Protected route
Customer information form
Form validation
Order summary
Shipping calculation
Payment method selection
Order placement
Order number generation
Order success screen
Automatic cart clearing after successful order
🔥 Deals Page

The Deals page displays products with available discounts.

Products are sorted according to their discount percentage so customers can easily discover the best offers.

ℹ️ About Us

A dedicated About page explains the ShopEase shopping experience and core values.

📞 Contact

Clicking Contact in the navigation automatically redirects to the Home page and smoothly scrolls to the contact section in the footer.

📱 Responsive Design

ShopEase is fully responsive and optimized for:

Mobile phones
Tablets
Laptops
Desktop screens

The navigation automatically changes into a mobile hamburger menu on smaller screens.

🛠️ Technologies Used
Frontend
React
Vite
JavaScript
Tailwind CSS
UI
shadcn/ui
Lucide React Icons
Routing
React Router
API Communication
Axios
Server State Management
TanStack Query
Client State Management
Zustand
Forms & Validation
React Hook Form
Zod
@hookform/resolvers
API
DummyJSON API
Deployment
GitHub
Netlify
🏗️ Project Architecture

The application follows a structured frontend architecture:

src/
│
├── api/
│   ├── authApi.jsx
│   └── productApi.jsx
│
├── apiConfig/
│   └── apiClient.js
│
├── components/
│   ├── checkout/
│   ├── common/
│   ├── home/
│   ├── productDetails/
│   ├── products/
│   └── ui/
│
├── pages/
│   ├── about/
│   ├── auth/
│   ├── cart/
│   ├── checkout/
│   ├── deals/
│   ├── home/
│   ├── productDetails/
│   ├── products/
│   └── wishlist/
│
├── routes/
│   ├── ProtectedRoute.jsx
│   ├── Routes.jsx
│   └── ScrollToHash.jsx
│
├── services/
│   ├── auth.service.js
│   └── product.service.js
│
├── store/
│   ├── authStore.js
│   ├── cartStore.js
│   └── wishlistStore.js
│
├── App.jsx
├── index.css
└── main.jsx
🔄 Data Flow

Product API requests follow this structure:

React Component
      ↓
TanStack Query Hook
      ↓
Service Layer
      ↓
Axios Client
      ↓
DummyJSON API

Example:

Products.jsx
     ↓
useProductsQuery()
     ↓
productService.list()
     ↓
apiClient.get()
     ↓
DummyJSON API
🧠 State Management

ShopEase separates server state and client state.

TanStack Query

Used for data coming from the API:

Products
Product Details
Login Mutations
Zustand

Used for application/client state:

Cart
Wishlist
Authentication
Wishlist
Authentication
