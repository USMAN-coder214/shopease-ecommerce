import { Link } from "react-router-dom";
import { ArrowLeft, ShoppingBag } from "lucide-react";
import Navbar from "@/components/common/Navbar";
import { useCartStore } from "@/store/cartStore";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { checkoutSchema } from "./checkoutSchema";
import { useAuthStore } from "@/store/authStore";
import { useState } from "react";
import OrderSuccess from "@/components/checkout/OrderSuccess";

function Checkout() {
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderNumber, setOrderNumber] = useState("");

  const clearCart = useCartStore((state) => state.clearCart);
  const user = useAuthStore((state) => state.user);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(checkoutSchema),

    defaultValues: {
      fullName: user
        ? `${user.firstName || ""} ${user.lastName || ""}`.trim()
        : "",
      email: user?.email || "",
      phone: "",
      address: "",
      city: "",
      postalCode: "",
      paymentMethod: "cod",
    },
  });
  const onSubmit = (values) => {
    const newOrderNumber = `SE-${Date.now().toString().slice(-8)}`;

    console.log("Order submitted:", {
      orderNumber: newOrderNumber,
      customer: values,
      items,
      subtotal,
      shipping,
      total,
    });

    setOrderNumber(newOrderNumber);
    setOrderPlaced(true);
    clearCart();
  };
  const items = useCartStore((state) => state.items);

  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const shipping = subtotal === 0 || subtotal >= 50 ? 0 : 5.99;

  const total = subtotal + shipping;
  if (orderPlaced) {
    return <OrderSuccess orderNumber={orderNumber} />;
  }
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-50 px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Link
            to="/cart"
            className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-gray-600 transition hover:text-violet-600"
          >
            <ArrowLeft size={17} />
            Back to Cart
          </Link>

          <div className="mb-8">
            <p className="text-sm font-semibold text-violet-600">ShopEase</p>

            <h1 className="mt-1 text-3xl font-bold text-gray-900">Checkout</h1>

            <p className="mt-2 text-sm text-gray-500">
              Complete your shipping and payment details.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
            {/* Checkout Form */}
            <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
                  <ShoppingBag size={21} />
                </div>

                <div>
                  <h2 className="text-xl font-bold text-gray-900">
                    Shipping Information
                  </h2>

                  <p className="text-sm text-gray-500">
                    Enter your delivery details.
                  </p>
                </div>
              </div>

              {/* <p className="mt-8 text-sm text-gray-500">
                Checkout form will be added in the next step.
              </p> */}
              <form
                id="checkout-form"
                onSubmit={handleSubmit(onSubmit)}
                className="mt-8 space-y-6"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Full Name
                    </label>

                    <input
                      {...register("fullName")}
                      type="text"
                      placeholder="Your full name"
                      className={`w-full rounded-xl border bg-gray-50 px-4 py-3 text-sm outline-none transition focus:bg-white focus:ring-2 focus:ring-violet-100 ${
                        errors.fullName
                          ? "border-red-400"
                          : "border-gray-200 focus:border-violet-400"
                      }`}
                    />

                    {errors.fullName && (
                      <p className="mt-1 text-xs text-red-500">
                        {errors.fullName.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Email
                    </label>

                    <input
                      {...register("email")}
                      type="email"
                      placeholder="you@example.com"
                      className={`w-full rounded-xl border bg-gray-50 px-4 py-3 text-sm outline-none transition focus:bg-white focus:ring-2 focus:ring-violet-100 ${
                        errors.email
                          ? "border-red-400"
                          : "border-gray-200 focus:border-violet-400"
                      }`}
                    />

                    {errors.email && (
                      <p className="mt-1 text-xs text-red-500">
                        {errors.email.message}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Phone
                  </label>

                  <input
                    {...register("phone")}
                    type="text"
                    placeholder="+92 300 1234567"
                    className={`w-full rounded-xl border bg-gray-50 px-4 py-3 text-sm outline-none transition focus:bg-white focus:ring-2 focus:ring-violet-100 ${
                      errors.phone
                        ? "border-red-400"
                        : "border-gray-200 focus:border-violet-400"
                    }`}
                  />

                  {errors.phone && (
                    <p className="mt-1 text-xs text-red-500">
                      {errors.phone.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Address
                  </label>

                  <input
                    {...register("address")}
                    type="text"
                    placeholder="Street address"
                    className={`w-full rounded-xl border bg-gray-50 px-4 py-3 text-sm outline-none transition focus:bg-white focus:ring-2 focus:ring-violet-100 ${
                      errors.address
                        ? "border-red-400"
                        : "border-gray-200 focus:border-violet-400"
                    }`}
                  />

                  {errors.address && (
                    <p className="mt-1 text-xs text-red-500">
                      {errors.address.message}
                    </p>
                  )}
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      City
                    </label>

                    <input
                      {...register("city")}
                      type="text"
                      placeholder="City"
                      className={`w-full rounded-xl border bg-gray-50 px-4 py-3 text-sm outline-none transition focus:bg-white focus:ring-2 focus:ring-violet-100 ${
                        errors.city
                          ? "border-red-400"
                          : "border-gray-200 focus:border-violet-400"
                      }`}
                    />

                    {errors.city && (
                      <p className="mt-1 text-xs text-red-500">
                        {errors.city.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Postal Code
                    </label>

                    <input
                      {...register("postalCode")}
                      type="text"
                      placeholder="Postal code"
                      className={`w-full rounded-xl border bg-gray-50 px-4 py-3 text-sm outline-none transition focus:bg-white focus:ring-2 focus:ring-violet-100 ${
                        errors.postalCode
                          ? "border-red-400"
                          : "border-gray-200 focus:border-violet-400"
                      }`}
                    />

                    {errors.postalCode && (
                      <p className="mt-1 text-xs text-red-500">
                        {errors.postalCode.message}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <p className="mb-3 text-sm font-semibold text-gray-700">
                    Payment Method
                  </p>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <label className="cursor-pointer rounded-xl border border-gray-200 bg-gray-50 p-4">
                      <input
                        {...register("paymentMethod")}
                        type="radio"
                        value="cod"
                        className="mr-2 accent-violet-600"
                      />
                      Cash on Delivery
                    </label>

                    <label className="cursor-pointer rounded-xl border border-gray-200 bg-gray-50 p-4">
                      <input
                        {...register("paymentMethod")}
                        type="radio"
                        value="card"
                        className="mr-2 accent-violet-600"
                      />
                      Credit / Debit Card
                    </label>
                  </div>
                </div>
              </form>
            </div>

            {/* Order Summary */}
            <aside className="h-fit rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-bold text-gray-900">Order Summary</h2>

              <div className="mt-6 space-y-4">
                {items.map((item) => (
                  <div key={item.id} className="flex items-center gap-3">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-gray-50 p-2">
                      <img
                        src={item.thumbnail}
                        alt={item.title}
                        className="h-full w-full object-contain"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="line-clamp-1 text-sm font-semibold text-gray-800">
                        {item.title}
                      </p>

                      <p className="mt-1 text-xs text-gray-400">
                        Qty: {item.quantity}
                      </p>
                    </div>

                    <p className="text-sm font-bold text-gray-900">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="my-6 border-t border-gray-100" />

              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>

                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>

                  <span>
                    {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
              </div>

              <div className="my-6 border-t border-gray-100" />

              <div className="flex items-center justify-between">
                <span className="font-semibold text-gray-700">Total</span>

                <span className="text-2xl font-bold text-gray-900">
                  ${total.toFixed(2)}
                </span>
              </div>
              <button
                type="submit"
                form="checkout-form"
                disabled={items.length === 0}
                className="mt-6 w-full rounded-xl bg-violet-600 px-6 py-3.5 font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:bg-gray-300"
              >
                Place Order
              </button>
            </aside>
          </div>
        </div>
      </main>
    </>
  );
}

export default Checkout;
