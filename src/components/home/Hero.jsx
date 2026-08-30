import { Link } from "react-router-dom";
import { ArrowRight, ShoppingBag, Sparkles } from "lucide-react";

function Hero() {
  return (
    <section className="px-4 pt-6 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl overflow-hidden rounded-3xl bg-linear-to-r from-violet-50 via-purple-50 to-pink-50 lg:grid-cols-2">
        {/* Left Content */}
        <div className="flex flex-col justify-center px-6 py-12 sm:px-10 lg:px-14 lg:py-16">
          <div className="mb-5 flex w-fit items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-violet-700 shadow-sm">
            <Sparkles size={16} />
            New season. New styles.
          </div>

          <h1 className="max-w-xl text-4xl font-bold leading-tight tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
            Discover the Best
            <span className="block text-violet-600">
              Products at Best Prices
            </span>
          </h1>

          <p className="mt-5 max-w-lg text-base leading-7 text-gray-600 sm:text-lg">
            Find everything you need in one place. Quality products,
            amazing prices and a great shopping experience.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/products"
              className="flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-violet-700"
            >
              Shop Now
              <ArrowRight size={18} />
            </Link>

            <Link
              to="/products"
              className="rounded-xl border border-violet-200 bg-white px-6 py-3 font-semibold text-violet-700 transition hover:bg-violet-50"
            >
              Explore Products
            </Link>
          </div>

          <div className="mt-9 flex flex-wrap gap-6 text-sm text-gray-600">
            <div>
              <span className="block text-xl font-bold text-gray-900">
                10K+
              </span>
              Happy Customers
            </div>

            <div>
              <span className="block text-xl font-bold text-gray-900">
                500+
              </span>
              Products
            </div>

            <div>
              <span className="block text-xl font-bold text-gray-900">
                4.9
              </span>
              Customer Rating
            </div>
          </div>
        </div>

        {/* Right Visual */}
        <div className="relative hidden min-h-107.5 items-center justify-center lg:flex">
          <div className="absolute h-80 w-80 rounded-full bg-violet-200/60 blur-3xl" />

          <div className="relative flex h-72 w-72 items-center justify-center rounded-full bg-linear-to-br from-violet-600 to-indigo-600 shadow-xl">
            <ShoppingBag
              size={130}
              strokeWidth={1.2}
              className="text-white"
            />
          </div>

          <div className="absolute left-12 top-20 rounded-2xl bg-white p-4 shadow-lg">
            <p className="text-xs text-gray-400">
              Special Offer
            </p>
            <p className="font-bold text-violet-600">
              Up to 40% OFF
            </p>
          </div>

          <div className="absolute bottom-16 right-12 rounded-2xl bg-white p-4 shadow-lg">
            <p className="text-xs text-gray-400">
              Free Shipping
            </p>
            <p className="font-bold text-gray-800">
              Orders over $50
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;