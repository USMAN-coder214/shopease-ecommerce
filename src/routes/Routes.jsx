import { Routes, Route } from "react-router-dom";
import Products from "@/pages/products/Products";
import Home from "@/pages/home/Home";
import ProductDetails from "@/pages/productDetails/ProductDetails";
import Cart from "@/pages/cart/Cart";
import Wishlist from "@/pages/wishlist/Wishlist";
import Login from "@/pages/auth/Login";
import Checkout from "@/pages/checkout/Checkout";
import ProtectedRoute from "@/routes/ProtectedRoute";
import About from "@/pages/about/About";
import Deals from "@/pages/deals/Deals";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/products" element={<Products />} />
      <Route path="/products/:id" element={<ProductDetails />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/wishlist" element={<Wishlist />} />
      <Route path="/login" element={<Login />} />
      <Route
        path="/checkout"
        element={
          <ProtectedRoute>
            <Checkout />
          </ProtectedRoute>
        }
      />
      <Route path="/about" element={<About />} />
      <Route path="/deals" element={<Deals />} />
    </Routes>
  );
}

export default AppRoutes;
