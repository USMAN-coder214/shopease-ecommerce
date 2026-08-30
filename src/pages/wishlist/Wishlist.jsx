import { Link } from "react-router-dom";
import { ArrowLeft, Heart, ShoppingCart, Trash2 } from "lucide-react";
import Navbar from "@/components/common/Navbar";
import { useWishlistStore } from "@/store/wishlistStore";
import { useCartStore } from "@/store/cartStore";

function Wishlist() {
  const items = useWishlistStore((state) => state.items);

  const removeItem = useWishlistStore((state) => state.removeItem);

  const clearWishlist = useWishlistStore((state) => state.clearWishlist);

  const addItem = useCartStore((state) => state.addItem);

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-50 px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Link
            to="/products"
            className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-gray-600 transition hover:text-violet-600"
          >
            <ArrowLeft size={17} />
            Continue Shopping
          </Link>

          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-violet-600">ShopEase</p>

              <h1 className="mt-1 text-3xl font-bold text-gray-900">
                My Wishlist
              </h1>

              <p className="mt-2 text-sm text-gray-500">
                {items.length} saved products
              </p>
            </div>

            {items.length > 0 && (
              <button
                onClick={clearWishlist}
                className="rounded-xl border border-red-200 bg-white px-4 py-2.5 text-sm font-semibold text-red-500 transition hover:bg-red-50"
              >
                Clear Wishlist
              </button>
            )}
          </div>

          {items.length === 0 ? (
            <div className="rounded-3xl bg-white px-6 py-20 text-center shadow-sm">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-violet-50 text-violet-600">
                <Heart size={34} />
              </div>

              <h2 className="mt-6 text-2xl font-bold text-gray-900">
                Your wishlist is empty
              </h2>

              <p className="mt-2 text-gray-500">
                Save products you love and find them here later.
              </p>

              <Link
                to="/products"
                className="mt-6 inline-flex rounded-xl bg-violet-600 px-6 py-3 font-semibold text-white transition hover:bg-violet-700"
              >
                Explore Products
              </Link>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm"
                >
                  <Link
                    to={`/products/${item.id}`}
                    className="flex h-56 items-center justify-center bg-gray-50 p-5"
                  >
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      className="h-full w-full object-contain"
                    />
                  </Link>

                  <div className="p-5">
                    <p className="text-xs font-semibold uppercase text-violet-600">
                      {item.category}
                    </p>

                    <Link to={`/products/${item.id}`}>
                      <h2 className="mt-2 line-clamp-1 font-bold text-gray-900 hover:text-violet-600">
                        {item.title}
                      </h2>
                    </Link>

                    <p className="mt-3 text-xl font-bold text-gray-900">
                      ${item.price}
                    </p>

                    <div className="mt-5 flex gap-2">
                      <button
                        onClick={() => addItem(item, 1)}
                        className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-700"
                      >
                        <ShoppingCart size={17} />
                        Add to Cart
                      </button>

                      <button
                        onClick={() => removeItem(item.id)}
                        className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 text-gray-400 transition hover:border-red-200 hover:bg-red-50 hover:text-red-500"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  );
}

export default Wishlist;
