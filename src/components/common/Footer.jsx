import { Link } from "react-router-dom";
import {
  MessageCircle,
  Camera,
  Send,
  ShoppingBag,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

function Footer() {
  return (
    <footer
      id="contact"
      className="mt-12 scroll-mt-6 bg-gray-950 text-gray-300"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-linear-to-br from-violet-600 to-indigo-600 text-white">
                <ShoppingBag size={22} />
              </div>

              <span className="text-2xl font-bold text-white">
                Shop
                <span className="text-violet-500">Ease</span>
              </span>
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-6 text-gray-400">
              Your trusted destination for quality products, great prices, and a
              smooth shopping experience.
            </p>

            <div className="mt-6 flex gap-3">
              <a
                href="#"
                aria-label="Social community"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-900 transition hover:bg-violet-600 hover:text-white"
              >
                <MessageCircle size={18} />
              </a>

              <a
                href="#"
                aria-label="Social photos"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-900 transition hover:bg-violet-600 hover:text-white"
              >
                <Camera size={18} />
              </a>

              <a
                href="#"
                aria-label="Social updates"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-900 transition hover:bg-violet-600 hover:text-white"
              >
                <Send size={18} />
              </a>
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h3 className="font-bold text-white">Shop</h3>

            <div className="mt-5 flex flex-col gap-3 text-sm">
              <Link to="/products" className="transition hover:text-violet-400">
                All Products
              </Link>

              <Link to="/wishlist" className="transition hover:text-violet-400">
                Wishlist
              </Link>

              <Link to="/cart" className="transition hover:text-violet-400">
                Shopping Cart
              </Link>

              <Link to="/products" className="transition hover:text-violet-400">
                Special Deals
              </Link>
            </div>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="font-bold text-white">Customer Service</h3>

            <div className="mt-5 flex flex-col gap-3 text-sm">
              <a href="#" className="transition hover:text-violet-400">
                Help Center
              </a>

              <a href="#" className="transition hover:text-violet-400">
                Shipping Information
              </a>

              <a href="#" className="transition hover:text-violet-400">
                Returns & Refunds
              </a>

              <a href="#" className="transition hover:text-violet-400">
                Privacy Policy
              </a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-white">Contact Us</h3>

            <div className="mt-5 space-y-4 text-sm text-gray-400">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0 text-violet-500" />

                <span>123 Shopping Street, Commerce City</span>
              </div>

              <div className="flex items-center gap-3">
                <Phone size={18} className="shrink-0 text-violet-500" />

                <span>+1 234 567 890</span>
              </div>

              <div className="flex items-center gap-3">
                <Mail size={18} className="shrink-0 text-violet-500" />

                <span>support@shopease.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-10 flex flex-col gap-3 border-t border-gray-800 pt-6 text-sm text-gray-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 ShopEase. All rights reserved.</p>

          <p>Secure shopping • Easy returns • Fast delivery</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
