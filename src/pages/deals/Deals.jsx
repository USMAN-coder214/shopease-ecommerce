import { Link } from "react-router-dom";
import {
  ArrowLeft,
  BadgePercent,
  Clock3,
  Flame,
} from "lucide-react";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import ProductCard from "@/components/products/ProductCard";
import { useProductsQuery } from "@/api/productApi";

function Deals() {
  const { data, isPending, error } = useProductsQuery();

  if (isPending) {
    return (
      <>
        <Navbar />

        <div className="flex min-h-96 items-center justify-center">
          <p className="text-gray-500">
            Loading deals...
          </p>
        </div>
      </>
    );
  }

  if (error) {
    return (
      <>
        <Navbar />

        <div className="flex min-h-96 items-center justify-center">
          <p className="text-red-500">
            Failed to load deals.
          </p>
        </div>
      </>
    );
  }

  const dealProducts = [...data.products]
    .filter(
      (product) =>
        product.discountPercentage > 0,
    )
    .sort(
      (a, b) =>
        b.discountPercentage -
        a.discountPercentage,
    );

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-50">
        {/* Deals Hero */}
        <section className="px-4 py-10 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <Link
              to="/"
              className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-gray-600 transition hover:text-violet-600"
            >
              <ArrowLeft size={17} />
              Back to Home
            </Link>

            <div className="relative overflow-hidden rounded-3xl bg-linear-to-r from-violet-700 via-purple-700 to-indigo-700 px-6 py-12 text-white shadow-lg sm:px-10 lg:px-14">
              <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-white/10" />

              <div className="relative">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold">
                  <Flame size={17} />
                  Hot Deals
                </div>

                <h1 className="mt-5 max-w-2xl text-4xl font-bold sm:text-5xl">
                  Today's Best Deals
                </h1>

                <p className="mt-4 max-w-2xl leading-7 text-violet-100">
                  Discover some of our biggest discounts
                  across popular products.
                </p>

                <div className="mt-7 flex flex-wrap gap-3">
                  <div className="flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5">
                    <BadgePercent size={18} />
                    Special Discounts
                  </div>

                  <div className="flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5">
                    <Clock3 size={18} />
                    Limited Time Offers
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Deal Products */}
        <section className="px-4 py-10 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mb-8">
              <p className="text-sm font-semibold text-violet-600">
                ShopEase Offers
              </p>

              <h2 className="mt-2 text-3xl font-bold text-gray-900">
                Discounted Products
              </h2>

              <p className="mt-2 text-gray-500">
                {dealProducts.length} deals available
              </p>
            </div>

            {dealProducts.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {dealProducts.map((product) => (
                  <div
                    key={product.id}
                    className="relative"
                  >
                    <div className="absolute left-3 top-3 z-20 rounded-lg bg-red-500 px-2.5 py-1 text-xs font-bold text-white shadow-sm">
                      {Math.round(
                        product.discountPercentage,
                      )}
                      % OFF
                    </div>

                    <ProductCard
                      product={product}
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-3xl bg-white p-12 text-center shadow-sm">
                <h2 className="text-xl font-bold text-gray-900">
                  No deals available
                </h2>

                <p className="mt-2 text-gray-500">
                  Check back later for new offers.
                </p>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default Deals;