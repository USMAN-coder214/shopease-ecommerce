import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Star, ShoppingCart, Heart } from "lucide-react";
import Navbar from "@/components/common/Navbar";
import { useProductQuery } from "@/api/productApi";
import { useState } from "react";
import { useCartStore } from "@/store/cartStore";
import { useWishlistStore } from "@/store/wishlistStore";
import ProductTabs from "@/components/productDetails/ProductTabs";
import ProductBenefits from "@/components/productDetails/ProductBenefits";

function ProductDetails() {
  const { id } = useParams();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const { data: product, isPending, error } = useProductQuery(id);
  const addItem = useCartStore((state) => state.addItem);

  const wishlistItems = useWishlistStore((state) => state.items);

  const toggleWishlist = useWishlistStore((state) => state.toggleItem);

  const isWishlisted = wishlistItems.some((item) => item.id === product?.id);

  if (isPending) {
    return (
      <>
        <Navbar />

        <div className="flex min-h-96 items-center justify-center">
          <p className="text-gray-500">Loading product...</p>
        </div>
      </>
    );
  }

  if (error) {
    return (
      <>
        <Navbar />

        <div className="flex min-h-96 items-center justify-center">
          <p className="text-red-500">Failed to load product.</p>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-50 px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Link
            to="/products"
            className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-gray-600 transition hover:text-violet-600"
          >
            <ArrowLeft size={17} />
            Back to Products
          </Link>

          <div className="grid gap-10 rounded-3xl bg-white p-6 shadow-sm lg:grid-cols-2 lg:p-10">
            {/* Product Images */}
            <div>
              {/* Main Image */}
              <div className="flex min-h-96 items-center justify-center rounded-2xl bg-gray-50 p-8">
                <img
                  src={product.images?.[selectedImage] || product.thumbnail}
                  alt={product.title}
                  className="max-h-96 w-full object-contain"
                />
              </div>

              {/* Thumbnail Gallery */}
              {product.images?.length > 1 && (
                <div className="mt-4 flex gap-3 overflow-x-auto">
                  {product.images.map((image, index) => (
                    <button
                      key={image}
                      onClick={() => setSelectedImage(index)}
                      className={`flex h-20 w-20 shrink-0 items-center justify-center rounded-xl border bg-white p-2 transition ${
                        selectedImage === index
                          ? "border-violet-600 ring-2 ring-violet-100"
                          : "border-gray-200 hover:border-violet-300"
                      }`}
                    >
                      <img
                        src={image}
                        alt={`${product.title} ${index + 1}`}
                        className="h-full w-full object-contain"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Information */}
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-violet-600">
                {product.category}
              </p>

              <h1 className="mt-3 text-3xl font-bold text-gray-900">
                {product.title}
              </h1>

              <div className="mt-4 flex items-center gap-2">
                <Star size={18} className="fill-amber-400 text-amber-400" />

                <span className="font-semibold text-gray-800">
                  {product.rating}
                </span>

                <span className="text-sm text-gray-400">
                  ({product.reviews?.length || 0} reviews)
                </span>
              </div>

              <div className="mt-6">
                <span className="text-3xl font-bold text-gray-900">
                  ${product.price}
                </span>

                {product.discountPercentage > 0 && (
                  <span className="ml-3 rounded-lg bg-green-50 px-2.5 py-1 text-sm font-semibold text-green-600">
                    {product.discountPercentage}% OFF
                  </span>
                )}
              </div>

              <p className="mt-6 leading-7 text-gray-600">
                {product.description}
              </p>

              <div className="mt-6">
                <span
                  className={`rounded-full px-3 py-1.5 text-sm font-semibold ${
                    product.stock > 0
                      ? "bg-green-50 text-green-600"
                      : "bg-red-50 text-red-600"
                  }`}
                >
                  {product.stock > 0
                    ? `${product.stock} in stock`
                    : "Out of stock"}
                </span>
                
               

                {/* Quantity */}
                <div className="mt-8">
                  <p className="mb-3 text-sm font-semibold text-gray-700">
                    Quantity
                  </p>

                  <div className="inline-flex items-center rounded-xl border border-gray-200 bg-white">
                    <button
                      onClick={() =>
                        setQuantity((current) => Math.max(1, current - 1))
                      }
                      disabled={quantity === 1}
                      className="flex h-11 w-11 items-center justify-center text-lg font-semibold text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      -
                    </button>

                    <span className="flex h-11 min-w-12 items-center justify-center border-x border-gray-200 font-semibold text-gray-900">
                      {quantity}
                    </span>

                    <button
                      onClick={() =>
                        setQuantity((current) =>
                          Math.min(product.stock, current + 1),
                        )
                      }
                      disabled={quantity >= product.stock}
                      className="flex h-11 w-11 items-center justify-center text-lg font-semibold text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      +
                    </button>
                  </div>

                  <p className="mt-2 text-xs text-gray-400">
                    Maximum available: {product.stock}
                  </p>
                </div>

                {/* Product Actions */}
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <button
                    onClick={() => addItem(product, quantity)}
                    disabled={product.stock === 0}
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-violet-600 px-6 py-3.5 font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:bg-gray-300"
                  >
                    <ShoppingCart size={20} />
                    Add to Cart
                  </button>

                  <button
                    onClick={() => toggleWishlist(product)}
                    className={`flex items-center justify-center gap-2 rounded-xl border px-6 py-3.5 font-semibold transition ${
                      isWishlisted
                        ? "border-violet-600 bg-violet-50 text-violet-600"
                        : "border-gray-200 bg-white text-gray-700 hover:border-violet-300 hover:bg-violet-50 hover:text-violet-600"
                    }`}
                  >
                    <Heart
                      size={20}
                      className={
                        isWishlisted ? "fill-violet-600 text-violet-600" : ""
                      }
                    />

                    {isWishlisted ? "Wishlisted" : "Wishlist"}
                  </button>
                  
                </div>
                <ProductBenefits />
              </div>
            </div>
          </div>
          <ProductTabs product={product} />
        </div>
      </main>
    </>
  );
}

export default ProductDetails;
