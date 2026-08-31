# 🛍️ ShopEase E-Commerce

ShopEase is a modern, responsive e-commerce web application built with React and Vite. It provides a complete shopping experience including product browsing, searching, filtering, wishlist management, cart functionality, authentication, checkout, deals, and responsive design.

🌐 **Live Demo:**  
https://shopease-ecommerce.netlify.app

💻 **GitHub Repository:**  
https://github.com/USMAN-coder214/shopease-ecommerce

---

## 📸 Project Overview

ShopEase provides a clean and modern shopping interface designed for desktop, tablet, and mobile devices.

The application includes:

- Home Page
- Products Page
- Product Details Page
- Product Search
- Product Filtering
- Product Sorting
- Pagination
- Wishlist
- Shopping Cart
- Authentication
- Checkout
- Order Success
- Deals Page
- About Us Page
- Contact Section
- Responsive Mobile Navigation

---

## ✨ Features

### 🏠 Home Page

The Home page provides the main introduction to the ShopEase store.

It includes:

- Responsive navigation bar
- Hero section
- Service benefits
- Featured categories
- Featured products
- Deals banner
- Footer
- Contact information

---

## 🔍 Product Search

Users can search for products directly from the navigation bar.

Example:

```text
Search "lipstick"
        ↓
Products Page
        ↓
Matching products displayed
```

Search values are passed through the URL.

Example:

```text
/products?search=lipstick
```

The Products page reads the search value and displays matching products.

---

## 🛒 Products Page

Users can:

- Browse available products
- Search products
- Filter products by category
- Filter products by maximum price
- Filter products by rating
- Sort products by price
- Sort products by rating
- Navigate through pagination
- Reset filters
- View product details
- See a no-results state when no product matches

The product page combines:

```text
Search
   +
Category Filter
   +
Price Filter
   +
Rating Filter
   +
Sorting
   +
Pagination
```

---

## 📦 Product Details

Each product has a dedicated product details page.

The page displays:

- Product images
- Product thumbnails
- Product title
- Category
- Rating
- Reviews
- Price
- Discount information
- Product description
- Stock information
- Quantity selector
- Add to Cart button
- Add to Wishlist button
- Product benefits
- Description tab
- Specifications tab
- Reviews tab

Users can increase or decrease the quantity before adding the product to the cart.

Quantity is limited according to the available product stock.

---

## ❤️ Wishlist

Users can save products for later using the Wishlist feature.

Users can:

- Add products to the wishlist
- Remove products from the wishlist
- View all wishlist products
- Add wishlist products to the cart
- Clear the complete wishlist

Wishlist information is managed using **Zustand**.

Wishlist data is persisted between page refreshes.

---

## 🛒 Shopping Cart

The shopping cart provides complete cart management.

Users can:

- Add products to the cart
- Remove products from the cart
- Increase product quantity
- Decrease product quantity
- Clear the complete cart
- View subtotal
- View shipping cost
- View total price
- Proceed to checkout

Product quantities are limited according to available stock.

Cart data is persisted between page refreshes using Zustand persistence.

### Cart Calculation Flow

```text
Cart Items
    ↓
Subtotal
    ↓
Shipping
    ↓
Final Total
```

---

## 🔐 Authentication

Authentication is implemented using the **DummyJSON Authentication API**.

Authentication features include:

- Login form
- Username validation
- Password validation
- Show/hide password
- Authentication state management
- Persisted login session
- User information in Navbar
- Logout functionality
- Protected checkout route

Authentication state is managed using **Zustand**.

### Demo Credentials

```text
Username: emilys
Password: emilyspass
```

### Login Flow

```text
Login Form
    ↓
React Hook Form
    ↓
Zod Validation
    ↓
TanStack Mutation
    ↓
Auth Service
    ↓
Axios
    ↓
DummyJSON Authentication API
    ↓
User + Token
    ↓
Zustand Auth Store
```

---

## 🔒 Protected Route

The Checkout page is protected.

If a user is not authenticated:

```text
User opens /checkout
        ↓
ProtectedRoute checks authentication
        ↓
Not authenticated
        ↓
Redirect to /login
```

If the user is authenticated:

```text
User opens /checkout
        ↓
ProtectedRoute checks authentication
        ↓
Authenticated
        ↓
Checkout Page
```

---

## 💳 Checkout

The Checkout page provides a complete checkout experience.

It includes:

- Protected route
- Customer information form
- Full name field
- Email field
- Phone field
- Address field
- City field
- Postal code field
- Payment method selection
- Form validation
- Order summary
- Subtotal calculation
- Shipping calculation
- Total calculation
- Place Order functionality
- Order number generation
- Order success screen
- Automatic cart clearing after successful order

Checkout form validation is implemented using:

- React Hook Form
- Zod
- @hookform/resolvers

### Checkout Flow

```text
Shopping Cart
      ↓
Proceed to Checkout
      ↓
Authentication Check
      ↓
Checkout Form
      ↓
Zod Validation
      ↓
Place Order
      ↓
Generate Order Number
      ↓
Clear Cart
      ↓
Order Success Screen
```

---

## ✅ Order Success

After successfully placing an order:

- A unique order number is generated
- The cart is automatically cleared
- A success confirmation is displayed
- The user can continue shopping
- The user can return to the Home page

Example order number:

```text
SE-12345678
```

---

## 🔥 Deals Page

ShopEase includes a dedicated Deals page.

The Deals page:

- Loads products from the API
- Finds products with discounts
- Sorts products by discount percentage
- Displays discount badges
- Reuses the ProductCard component
- Allows users to open product details
- Allows users to add products to the wishlist

### Deals Flow

```text
Deals Page
    ↓
Product API
    ↓
Products with discounts
    ↓
Sort by discount percentage
    ↓
Display deal products
```

---

## ℹ️ About Us

ShopEase includes a dedicated About Us page.

The About page explains:

- ShopEase's purpose
- Customer-focused shopping experience
- Quality products
- Secure shopping
- Delivery convenience
- Customer satisfaction

Users can also navigate from the About page to the Products page.

---

## 📞 Contact

Clicking **Contact** in the navigation redirects the user to the Home page and smoothly scrolls to the footer contact section.

### Contact Navigation Flow

```text
Click Contact
      ↓
Navigate to /#contact
      ↓
Home Page
      ↓
ScrollToHash
      ↓
Footer Contact Section
```

---

## 📱 Responsive Design

ShopEase is fully responsive and optimized for:

- Mobile phones
- Tablets
- Laptops
- Desktop screens

The navigation automatically changes into a mobile hamburger menu on smaller screens.

### Desktop Navigation

```text
ShopEase | Search | Wishlist | Cart | User
------------------------------------------------
Home | Categories | Products | Deals | About | Contact
```

### Mobile Navigation

```text
ShopEase | Wishlist | Cart | ☰
                           ↓
                     Mobile Menu
                           ↓
                        Search
                        Home
                        Products
                        Wishlist
                        Cart
                        Deals
                        Contact
                        Login / Logout
```

---

## 🛠️ Technologies Used

### Frontend

- React
- Vite
- JavaScript
- Tailwind CSS

### UI

- shadcn/ui
- Lucide React Icons

### Routing

- React Router

### API Communication

- Axios

### Server State Management

- TanStack Query

### Client State Management

- Zustand

### Forms and Validation

- React Hook Form
- Zod
- @hookform/resolvers

### API

- DummyJSON API

### Package Manager

- pnpm

### Version Control

- Git
- GitHub

### Deployment

- Netlify

---

## 🏗️ Project Architecture

The application follows a structured frontend architecture.

```text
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
│   │
│   ├── checkout/
│   │   └── OrderSuccess.jsx
│   │
│   ├── common/
│   │   ├── Footer.jsx
│   │   └── Navbar.jsx
│   │
│   ├── home/
│   │   ├── DealsBanner.jsx
│   │   ├── FeaturedCategories.jsx
│   │   ├── FeaturedProducts.jsx
│   │   ├── Hero.jsx
│   │   └── ServiceBenefits.jsx
│   │
│   ├── productDetails/
│   │   ├── ProductBenefits.jsx
│   │   └── ProductTabs.jsx
│   │
│   ├── products/
│   │   ├── Pagination.jsx
│   │   ├── ProductCard.jsx
│   │   ├── ProductFilters.jsx
│   │   └── ProductSort.jsx
│   │
│   └── ui/
│       └── button.jsx
│
├── lib/
│   └── utils.js
│
├── pages/
│   │
│   ├── about/
│   │   └── About.jsx
│   │
│   ├── auth/
│   │   ├── Login.jsx
│   │   └── LoginSchema.js
│   │
│   ├── cart/
│   │   └── Cart.jsx
│   │
│   ├── checkout/
│   │   ├── Checkout.jsx
│   │   └── checkoutSchema.js
│   │
│   ├── deals/
│   │   └── Deals.jsx
│   │
│   ├── home/
│   │   └── Home.jsx
│   │
│   ├── productDetails/
│   │   └── ProductDetails.jsx
│   │
│   ├── products/
│   │   └── Products.jsx
│   │
│   └── wishlist/
│       └── Wishlist.jsx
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
```

---

## 🔄 Product Data Flow

Product API requests follow this structure:

```text
React Component
      ↓
TanStack Query Hook
      ↓
Service Layer
      ↓
Axios API Client
      ↓
DummyJSON API
```

Example:

```text
Products.jsx
     ↓
useProductsQuery()
     ↓
productService.list()
     ↓
apiClient.get()
     ↓
DummyJSON API
```

This architecture separates UI code from API communication logic.

---

## 🧠 State Management

ShopEase separates **server state** and **client state**.

### TanStack Query

TanStack Query is used for data coming from APIs.

It handles:

- Product list data
- Product detail data
- API loading states
- API error states
- Login mutations

### Zustand

Zustand is used for local application state.

It manages:

- Shopping cart
- Wishlist
- Authentication

Zustand persistence keeps important state available after page refreshes.

---

## 🌐 API Configuration

Axios is configured in:

```text
src/apiConfig/apiClient.js
```

The API base URL is read from the Vite environment variable:

```text
VITE_API_BASE_URL
```

The application currently uses:

```text
https://dummyjson.com
```

---

## ⚙️ Installation

### 1. Clone the Repository

```bash
git clone https://github.com/USMAN-coder214/shopease-ecommerce.git
```

### 2. Move into the Project

```bash
cd shopease-ecommerce
```

### 3. Install Dependencies

```bash
pnpm install
```

---

## 🔐 Environment Variables

Create a `.env` file in the project root.

```text
.env
```

Add:

```env
VITE_API_BASE_URL=https://dummyjson.com
```

The `.env` file is excluded from Git using `.gitignore`.

---

## ▶️ Run Development Server

Run:

```bash
pnpm dev
```

Vite will display a local development URL, usually:

```text
http://localhost:5173
```

Open it in your browser.

---

## 📦 Production Build

Create a production build using:

```bash
pnpm build
```

The production files will be generated inside:

```text
dist/
```

Preview the production build locally:

```bash
pnpm preview
```

The preview server usually runs at:

```text
http://localhost:4173
```

---

## 🌐 Netlify Deployment

ShopEase is deployed using Netlify.

### Netlify Build Settings

```text
Branch:
main

Build Command:
pnpm build

Publish Directory:
dist
```

### Environment Variable

```text
VITE_API_BASE_URL=https://dummyjson.com
```

---

## 🔁 React Router and Netlify

React Router uses client-side routing.

To prevent 404 errors when refreshing routes such as:

```text
/products
/products/5
/cart
/wishlist
/deals
/about
/checkout
```

the project includes:

```text
public/_redirects
```

with:

```text
/* /index.html 200
```

This tells Netlify to send application routes through `index.html`, allowing React Router to handle them.

---

## 🚀 Live Application

The deployed application is available at:

🌐 https://shopease-ecommerce.netlify.app

---

## 💻 GitHub Repository

Source code is available at:

https://github.com/USMAN-coder214/shopease-ecommerce

---

## 📂 Git Workflow

After making changes to the project:

```bash
git status
git add .
git commit -m "Describe your changes"
git push
```

GitHub receives the new commit, and Netlify can automatically redeploy the updated application.

```text
Local Changes
      ↓
Git Commit
      ↓
GitHub
      ↓
Netlify Build
      ↓
Updated Live Website
```

---

## 👨‍💻 Author

**Muhammad Usman Khan**

GitHub:  
https://github.com/USMAN-coder214

---

## 📄 Project Purpose

ShopEase was developed as a frontend learning and internship project to demonstrate practical knowledge of:

- React component architecture
- API integration
- Client-side routing
- Server state management
- Local state management
- Form handling
- Form validation
- Authentication
- Protected routes
- Responsive web design
- Git version control
- GitHub repository management
- Production builds
- Netlify deployment

---

## ⭐ Project Status

ShopEase is fully developed and deployed.

```text
Frontend Development     ✅
API Integration          ✅
Product Search           ✅
Filtering & Sorting      ✅
Pagination               ✅
Product Details          ✅
Wishlist                 ✅
Shopping Cart            ✅
Authentication           ✅
Protected Routes         ✅
Checkout                 ✅
Order Success            ✅
Deals Page               ✅
About Page               ✅
Contact Navigation       ✅
Responsive Design        ✅
GitHub Deployment        ✅
Netlify Deployment       ✅
```

---

## 📄 License

This project was created for learning, internship practice, and portfolio purposes.