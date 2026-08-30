//
import { useState,useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/common/Navbar";
import ProductCard from "@/components/products/ProductCard";
import ProductFilters from "@/components/products/ProductFilters";
import ProductSort from "@/components/products/ProductSort";
import { useProductsQuery } from "@/api/productApi";
import Pagination from "@/components/products/Pagination";

function Products() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [maxPrice, setMaxPrice] = useState(500);
  const [minRating, setMinRating] = useState(0);
  const [sortOption, setSortOption] = useState("default");
  const [currentPage, setCurrentPage] = useState(1);

  const [searchParams] = useSearchParams();

  const searchTerm = searchParams.get("search")?.toLowerCase() || "";
  useEffect(() => {
  setCurrentPage(1);
}, [searchTerm]);

  const { data, isPending, error } = useProductsQuery();

  if (isPending) {
    return (
      <>
        <Navbar />
        <div className="flex min-h-96 items-center justify-center">
          <p className="text-gray-500">Loading products...</p>
        </div>
      </>
    );
  }

  if (error) {
    return (
      <>
        <Navbar />
        <div className="flex min-h-96 items-center justify-center">
          <p className="text-red-500">Failed to load products.</p>
        </div>
      </>
    );
  }

  const filteredProducts = data.products.filter((product) => {
    const searchMatch =
      product.title.toLowerCase().includes(searchTerm) ||
      product.category.toLowerCase().includes(searchTerm);

    const categoryMatch =
      selectedCategory === "all" || product.category === selectedCategory;

    const priceMatch = product.price <= maxPrice;

    const ratingMatch = product.rating >= minRating;

    return searchMatch && categoryMatch && priceMatch && ratingMatch;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortOption === "price-low") {
      return a.price - b.price;
    }

    if (sortOption === "price-high") {
      return b.price - a.price;
    }

    if (sortOption === "rating") {
      return b.rating - a.rating;
    }

    return 0;
  });

  //For Pagination
  const productsPerPage = 9;

  const totalPages = Math.ceil(sortedProducts.length / productsPerPage);

  const startIndex = (currentPage - 1) * productsPerPage;

  const paginatedProducts = sortedProducts.slice(
    startIndex,
    startIndex + productsPerPage,
  );

  const clearFilters = () => {
    setSelectedCategory("all");
    setMaxPrice(500);
    setMinRating(0);
    setSortOption("default");
    setCurrentPage(1);
  };

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-50 px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          {/* Page Heading */}
          <div className="mb-8">
            <Link
              to="/"
              className="mb-5 inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-700 shadow-sm transition hover:border-violet-300 hover:bg-violet-50 hover:text-violet-600"
            >
              <ArrowLeft size={17} />
              Back to Home
            </Link>

            <p className="text-sm font-semibold text-violet-600">
              ShopEase Collection
            </p>

            <h1 className="mt-2 text-3xl font-bold text-gray-900">
              Explore Our Products
            </h1>

            <p className="mt-2 text-gray-500">
              {searchTerm ? (
                <>
                  Showing {sortedProducts.length} results for{" "}
                  <span className="font-semibold text-gray-800">
                    "{searchTerm}"
                  </span>
                </>
              ) : (
                <>Showing {sortedProducts.length} products</>
              )}
            </p>
          </div>

          {/* Filters + Products */}
          <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
            {/* Left Sidebar */}

            <div>
              <ProductFilters
                selectedCategory={selectedCategory}
                setSelectedCategory={(category) => {
                  setSelectedCategory(category);
                  setCurrentPage(1);
                }}
                maxPrice={maxPrice}
                setMaxPrice={(price) => {
                  setMaxPrice(price);
                  setCurrentPage(1);
                }}
                minRating={minRating}
                setMinRating={(rating) => {
                  setMinRating(rating);
                  setCurrentPage(1);
                }}
                clearFilters={clearFilters}
              />
            </div>

            {/* Right Side */}
            <div>
              {/* Sort Bar */}
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-gray-500">
                  {sortedProducts.length} products found
                </p>

                <ProductSort
                  sortOption={sortOption}
                  setSortOption={(option) => {
                    setSortOption(option);
                    setCurrentPage(1);
                  }}
                />
              </div>

              {/* Product Grid */}
              {sortedProducts.length > 0 ? (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                  {paginatedProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl border border-gray-100 bg-white p-10 text-center shadow-sm">
                  <h2 className="text-lg font-bold text-gray-900">
                    No products found
                  </h2>

                  <p className="mt-2 text-sm text-gray-500">
                    Try changing or resetting your filters.
                  </p>

                  <button
                    onClick={clearFilters}
                    className="mt-5 rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-700"
                  >
                    Reset Filters
                  </button>
                </div>
              )}
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                setCurrentPage={setCurrentPage}
              />
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

export default Products;
