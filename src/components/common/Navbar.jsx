import { Link, useNavigate } from "react-router-dom";
import {
  Search,
  Heart,
  ShoppingCart,
  User,
  ShoppingBag,
  ChevronDown,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { useWishlistStore } from "@/store/wishlistStore";
import { useAuthStore } from "@/store/authStore";
import { useState } from "react";

function Navbar() {
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const user = useAuthStore((state) => state.user);

  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  const logout = useAuthStore((state) => state.logout);

  const wishlistItems = useWishlistStore((state) => state.items);

  const wishlistCount = wishlistItems.length;

  const items = useCartStore((state) => state.items);

  const cartCount = items.reduce((total, item) => total + item.quantity, 0);

  const handleSearch = (event) => {
    event.preventDefault();

    const trimmedSearch = searchTerm.trim();

    setMobileMenuOpen(false);

    if (!trimmedSearch) {
      navigate("/products");
      return;
    }

    navigate(`/products?search=${encodeURIComponent(trimmedSearch)}`);
  };

  return (
    <header className="bg-white shadow-sm">
      {/* Top Announcement Bar */}
      <div className="bg-linear-to-r from-violet-700 to-indigo-700 px-4 py-2 text-center text-sm text-white">
        Free shipping on orders over $50 • Easy Returns • Secure Shopping
      </div>

      {/* Main Navbar */}
      <div className="border-b border-gray-100">
        <div className="mx-auto flex max-w-7xl items-center gap-2 px-4 py-4 sm:gap-4 sm:px-6 lg:gap-6 lg:px-8">
          {/* Logo */}
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="flex shrink-0 items-center gap-2"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-linear-to-br from-violet-600 to-indigo-600 text-white shadow-sm">
              <ShoppingBag size={23} />
            </div>

            <div>
              <span className="block text-xl font-bold tracking-tight text-gray-900 sm:text-2xl">
                Shop
                <span className="text-violet-600">Ease</span>
              </span>

              <span className="hidden text-xs text-gray-400 sm:block">
                Shop smarter, live better
              </span>
            </div>
          </Link>

          {/* Desktop Search */}
          <form
            onSubmit={handleSearch}
            className="hidden min-w-0 flex-1 items-center overflow-hidden rounded-xl border border-gray-200 bg-gray-50 transition focus-within:border-violet-400 focus-within:bg-white focus-within:ring-2 focus-within:ring-violet-100 md:flex"
          >
            <Search size={19} className="ml-4 shrink-0 text-gray-400" />

            <input
              type="text"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search for products..."
              className="min-w-0 flex-1 bg-transparent px-3 py-3 text-sm text-gray-700 outline-none placeholder:text-gray-400"
            />

            <button
              type="submit"
              className="border-l border-gray-200 bg-violet-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-700"
            >
              Search
            </button>
          </form>

          {/* Right Icons */}
          <div className="ml-auto flex items-center gap-1 sm:gap-2">
            {/* Wishlist */}
            <Link
              to="/wishlist"
              className="group relative flex h-10 w-10 items-center justify-center rounded-xl text-gray-600 transition hover:bg-violet-50 hover:text-violet-600 sm:h-11 sm:w-11"
            >
              <Heart size={21} className="transition group-hover:scale-110" />

              <span className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-violet-600 px-1 text-[10px] font-semibold text-white sm:right-1 sm:top-1">
                {wishlistCount}
              </span>
            </Link>

            {/* Cart */}
            <Link
              to="/cart"
              className="group relative flex h-10 w-10 items-center justify-center rounded-xl text-gray-600 transition hover:bg-violet-50 hover:text-violet-600 sm:h-11 sm:w-11"
            >
              <ShoppingCart
                size={21}
                className="transition group-hover:scale-110"
              />

              <span className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-violet-600 px-1 text-[10px] font-semibold text-white sm:right-1 sm:top-1">
                {cartCount}
              </span>
            </Link>

            {/* Desktop Login / User */}
            {isAuthenticated ? (
              <div className="hidden items-center gap-2 md:flex">
                <div className="flex items-center gap-2 rounded-xl px-3 py-2">
                  {user?.image ? (
                    <img
                      src={user.image}
                      alt={user.firstName || user.username}
                      className="h-8 w-8 rounded-full object-cover"
                    />
                  ) : (
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-violet-100 text-violet-600">
                      <User size={18} />
                    </div>
                  )}

                  <div className="hidden text-left lg:block">
                    <span className="block text-xs text-gray-400">Welcome</span>

                    <span className="block text-sm font-semibold text-gray-700">
                      {user?.firstName || user?.username}
                    </span>
                  </div>
                </div>

                <button
                  onClick={logout}
                  title="Logout"
                  className="flex h-10 w-10 items-center justify-center rounded-xl text-gray-500 transition hover:bg-red-50 hover:text-red-500"
                >
                  <LogOut size={19} />
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="group hidden items-center gap-2 rounded-xl px-3 py-2 text-gray-600 transition hover:bg-violet-50 hover:text-violet-600 md:flex"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 group-hover:bg-violet-100">
                  <User size={18} />
                </div>

                <div className="hidden text-left lg:block">
                  <span className="block text-xs text-gray-400">Welcome</span>

                  <span className="block text-sm font-semibold text-gray-700">
                    Sign In
                  </span>
                </div>
              </Link>
            )}

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileMenuOpen((current) => !current)}
              className="flex h-10 w-10 items-center justify-center rounded-xl text-gray-600 transition hover:bg-violet-50 hover:text-violet-600 md:hidden"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="border-b border-gray-100 bg-white px-4 py-5 md:hidden">
          <div className="mx-auto max-w-7xl">
            {/* Mobile Search */}
            <form
              onSubmit={handleSearch}
              className="flex items-center overflow-hidden rounded-xl border border-gray-200 bg-gray-50 transition focus-within:border-violet-400 focus-within:ring-2 focus-within:ring-violet-100"
            >
              <Search size={18} className="ml-4 shrink-0 text-gray-400" />

              <input
                type="text"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search products..."
                className="min-w-0 flex-1 bg-transparent px-3 py-3 text-sm text-gray-700 outline-none"
              />

              <button
                type="submit"
                className="bg-violet-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-violet-700"
              >
                Search
              </button>
            </form>

            {/* User Info */}
            {isAuthenticated && (
              <div className="mt-5 flex items-center gap-3 rounded-xl bg-violet-50 p-3">
                {user?.image ? (
                  <img
                    src={user.image}
                    alt={user.firstName || user.username}
                    className="h-10 w-10 rounded-full object-cover"
                  />
                ) : (
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-100 text-violet-600">
                    <User size={19} />
                  </div>
                )}

                <div>
                  <p className="text-xs text-gray-500">Welcome</p>

                  <p className="text-sm font-bold text-gray-800">
                    {user?.firstName || user?.username}
                  </p>
                </div>
              </div>
            )}

            {/* Mobile Links */}
            <div className="mt-5 flex flex-col gap-1">
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-4 py-3 text-sm font-semibold text-gray-700 transition hover:bg-violet-50 hover:text-violet-600"
              >
                Home
              </Link>

              <Link
                to="/products"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-4 py-3 text-sm font-semibold text-gray-700 transition hover:bg-violet-50 hover:text-violet-600"
              >
                Products
              </Link>

              <Link
                to="/wishlist"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold text-gray-700 transition hover:bg-violet-50 hover:text-violet-600"
              >
                <span>Wishlist</span>

                <span className="rounded-full bg-violet-100 px-2 py-0.5 text-xs text-violet-600">
                  {wishlistCount}
                </span>
              </Link>

              <Link
                to="/cart"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold text-gray-700 transition hover:bg-violet-50 hover:text-violet-600"
              >
                <span>Cart</span>

                <span className="rounded-full bg-violet-100 px-2 py-0.5 text-xs text-violet-600">
                  {cartCount}
                </span>
              </Link>

              <Link
                to="/deals"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-4 py-3 text-sm font-semibold text-gray-700 transition hover:bg-violet-50 hover:text-violet-600"
              >
                Deals
              </Link>

              {!isAuthenticated ? (
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm font-semibold text-violet-600 transition hover:bg-violet-50"
                >
                  Sign In
                </Link>
              ) : (
                <button
                  onClick={() => {
                    logout();
                    setMobileMenuOpen(false);
                  }}
                  className="flex items-center gap-2 rounded-xl px-4 py-3 text-left text-sm font-semibold text-red-500 transition hover:bg-red-50"
                >
                  <LogOut size={17} />
                  Logout
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Desktop Second Navigation Row */}
      <nav className="hidden border-b border-gray-100 bg-white md:block">
        <div className="mx-auto flex max-w-7xl items-center gap-8 px-4 py-3 text-sm font-medium text-gray-600 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="text-violet-600 transition hover:text-violet-700"
          >
            Home
          </Link>
{/* 
          <button className="flex items-center gap-1 transition hover:text-violet-600">
            Categories
            <ChevronDown size={15} />
          </button> */}

          <Link to="/products" className="transition hover:text-violet-600">
            Products
          </Link>

          <Link to="/deals" className="transition hover:text-violet-600">
            Deals
          </Link>

          <Link to="/about" className="transition hover:text-violet-600">
            About Us
          </Link>

          <Link to="/#contact" className="transition hover:text-violet-600">
            Contact
          </Link>
          <div className="ml-auto">
            <span className="rounded-full bg-orange-50 px-3 py-1.5 text-xs font-semibold text-orange-600">
              🔥 Hot Deals Today
            </span>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
