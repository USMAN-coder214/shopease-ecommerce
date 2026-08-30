import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useProductsQuery } from "@/api/productApi";
import ProductCard from "@/components/products/ProductCard";

function FeaturedProducts() {
  const { data, isPending, error } = useProductsQuery();

  if (isPending) {
    return (
      <section className="px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-gray-500">Loading featured products...</p>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-red-500">
            Failed to load products.
          </p>
        </div>
      </section>
    );
  }

  const featuredProducts = data.products.slice(0, 4);

  return (
    <section className="px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              Featured Products
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Discover our most popular products
            </p>
          </div>

          <Link
            to="/products"
            className="hidden items-center gap-1 text-sm font-semibold text-violet-600 transition hover:text-violet-700 sm:flex"
          >
            View All
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturedProducts;