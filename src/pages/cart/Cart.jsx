import { Link } from "react-router-dom";
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import Navbar from "@/components/common/Navbar";
import { useCartStore } from "@/store/cartStore";

function Cart() {
  const items = useCartStore((state) => state.items);
  const removeItem = useCartStore((state) => state.removeItem);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const clearCart = useCartStore((state) => state.clearCart);

  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const shipping = subtotal === 0 || subtotal >= 50 ? 0 : 5.99;

  const total = subtotal + shipping;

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
                Your Shopping Cart
              </h1>

              <p className="mt-2 text-sm text-gray-500">
                {items.length} different products in your cart
              </p>
            </div>

            {items.length > 0 && (
              <button
                onClick={clearCart}
                className="rounded-xl border border-red-200 bg-white px-4 py-2.5 text-sm font-semibold text-red-500 transition hover:bg-red-50"
              >
                Clear Cart
              </button>
            )}
          </div>

          {items.length === 0 ? (
            <div className="rounded-3xl bg-white px-6 py-20 text-center shadow-sm">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-violet-50 text-violet-600">
                <ShoppingBag size={34} />
              </div>

              <h2 className="mt-6 text-2xl font-bold text-gray-900">
                Your cart is empty
              </h2>

              <p className="mx-auto mt-2 max-w-md text-gray-500">
                Looks like you haven't added any products to your cart yet.
              </p>

              <Link
                to="/products"
                className="mt-6 inline-flex rounded-xl bg-violet-600 px-6 py-3 font-semibold text-white transition hover:bg-violet-700"
              >
                Start Shopping
              </Link>
            </div>
          ) : (
            <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
              {/* Cart Items */}
              <div className="space-y-4">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
                  >
                    <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                      {/* Image */}
                      <Link
                        to={`/products/${item.id}`}
                        className="flex h-28 w-full shrink-0 items-center justify-center rounded-xl bg-gray-50 p-3 sm:w-28"
                      >
                        <img
                          src={item.thumbnail}
                          alt={item.title}
                          className="h-full w-full object-contain"
                        />
                      </Link>

                      {/* Product Info */}
                      <div className="min-w-0 flex-1">
                        <Link
                          to={`/products/${item.id}`}
                          className="font-semibold text-gray-900 transition hover:text-violet-600"
                        >
                          {item.title}
                        </Link>

                        <p className="mt-2 text-lg font-bold text-gray-900">
                          ${item.price.toFixed(2)}
                        </p>

                        <p className="mt-1 text-xs text-gray-400">
                          {item.stock} available
                        </p>
                      </div>

                      {/* Quantity */}
                      <div className="inline-flex w-fit items-center rounded-xl border border-gray-200">
                        <button
                          onClick={() =>
                            updateQuantity(
                              item.id,
                              Math.max(1, item.quantity - 1),
                            )
                          }
                          disabled={item.quantity === 1}
                          className="flex h-10 w-10 items-center justify-center text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          <Minus size={16} />
                        </button>

                        <span className="flex h-10 min-w-11 items-center justify-center border-x border-gray-200 font-semibold">
                          {item.quantity}
                        </span>

                        <button
                          onClick={() =>
                            updateQuantity(
                              item.id,
                              Math.min(item.stock, item.quantity + 1),
                            )
                          }
                          disabled={item.quantity >= item.stock}
                          className="flex h-10 w-10 items-center justify-center text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          <Plus size={16} />
                        </button>
                      </div>

                      {/* Item Total */}
                      <div className="min-w-24">
                        <p className="text-xs text-gray-400">Total</p>

                        <p className="mt-1 font-bold text-gray-900">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>

                      {/* Remove */}
                      <button
                        onClick={() => removeItem(item.id)}
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-gray-400 transition hover:bg-red-50 hover:text-red-500"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Order Summary */}
              <aside className="h-fit rounded-2xl border border-gray-100 bg-white p-6 shadow-sm lg:sticky lg:top-6">
                <h2 className="text-xl font-bold text-gray-900">
                  Order Summary
                </h2>

                <div className="mt-6 space-y-4 text-sm">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>

                    <span className="font-semibold text-gray-900">
                      ${subtotal.toFixed(2)}
                    </span>
                  </div>

                  <div className="flex justify-between text-gray-600">
                    <span>Shipping</span>

                    <span className="font-semibold text-gray-900">
                      {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
                    </span>
                  </div>

                  {subtotal > 0 && subtotal < 50 && (
                    <p className="rounded-xl bg-violet-50 p-3 text-xs text-violet-600">
                      Add ${(50 - subtotal).toFixed(2)} more for free shipping.
                    </p>
                  )}
                </div>

                <div className="my-6 border-t border-gray-100" />

                <div className="flex items-center justify-between">
                  <span className="font-semibold text-gray-700">Total</span>

                  <span className="text-2xl font-bold text-gray-900">
                    ${total.toFixed(2)}
                  </span>
                </div>

                {/* <button className="mt-6 w-full rounded-xl bg-violet-600 px-6 py-3.5 font-semibold text-white transition hover:bg-violet-700">
                  Proceed to Checkout
                </button> */}
                <Link
                  to="/checkout"
                  className="mt-6 flex w-full items-center justify-center rounded-xl bg-violet-600 px-6 py-3.5 font-semibold text-white transition hover:bg-violet-700"
                >
                  Proceed to Checkout
                </Link>

                <p className="mt-3 text-center text-xs text-gray-400">
                  Secure checkout • Easy returns
                </p>
              </aside>
            </div>
          )}
        </div>
      </main>
    </>
  );
}

export default Cart;
