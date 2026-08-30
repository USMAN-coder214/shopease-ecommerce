import { Heart, Star, ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";
import { useWishlistStore } from "@/store/wishlistStore";
function ProductCard({ product }) {
  const wishlistItems = useWishlistStore((state) => state.items);

  const toggleWishlist = useWishlistStore((state) => state.toggleItem);

  const isWishlisted = wishlistItems.some((item) => item.id === product.id);
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      
      <button
        onClick={() => toggleWishlist(product)}
        className={`absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm transition ${
          isWishlisted
            ? "text-violet-600"
            : "text-gray-500 hover:bg-violet-50 hover:text-violet-600"
        }`}
      >
        <Heart size={18} className={isWishlisted ? "fill-violet-600" : ""} />
      </button>

      {/* Product Image */}
      <div className="flex h-56 items-center justify-center overflow-hidden bg-gray-50 p-5">
        <Link
          to={`/products/${product.id}`}
          className="flex h-full w-full items-center justify-center"
        >
          <img
            src={product.thumbnail}
            alt={product.title}
            className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
          />
        </Link>
      </div>

      {/* Product Information */}
      <div className="p-4">
        <p className="text-xs font-medium uppercase tracking-wide text-violet-600">
          {product.category}
        </p>

        {/* Product Title */}
        <Link to={`/products/${product.id}`}>
          <h3 className="mt-2 line-clamp-1 font-semibold text-gray-900 transition hover:text-violet-600">
            {product.title}
          </h3>
        </Link>

        {/* Rating */}
        <div className="mt-2 flex items-center gap-1">
          <Star size={15} className="fill-amber-400 text-amber-400" />

          <span className="text-sm font-medium text-gray-700">
            {product.rating}
          </span>

          <span className="text-xs text-gray-400">
            ({product.reviews?.length || 0})
          </span>
        </div>

        {/* Price + Cart */}
        <div className="mt-4 flex items-center justify-between">
          <div>
            <span className="text-xl font-bold text-gray-900">
              ${product.price}
            </span>

            {product.discountPercentage > 0 && (
              <span className="ml-2 text-xs font-semibold text-red-500">
                -{Math.round(product.discountPercentage)}%
              </span>
            )}
          </div>

          <button className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600 text-white transition hover:bg-violet-700">
            <ShoppingCart size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
