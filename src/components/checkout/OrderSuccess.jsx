import { Link } from "react-router-dom";
import {
  CheckCircle2,
  ShoppingBag,
} from "lucide-react";
import Navbar from "@/components/common/Navbar";

function OrderSuccess({ orderNumber }) {
  return (
    <>
      <Navbar />

      <main className="flex min-h-[75vh] items-center justify-center bg-gray-50 px-4 py-12">
        <div className="w-full max-w-lg rounded-3xl border border-gray-100 bg-white p-8 text-center shadow-sm sm:p-10">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-50 text-green-600">
            <CheckCircle2 size={42} />
          </div>

          <h1 className="mt-6 text-3xl font-bold text-gray-900">
            Order Placed Successfully!
          </h1>

          <p className="mt-3 text-gray-500">
            Thank you for shopping with ShopEase.
            Your order has been received.
          </p>

          <div className="mt-6 rounded-2xl bg-violet-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-violet-500">
              Order Number
            </p>

            <p className="mt-1 text-lg font-bold text-violet-700">
              {orderNumber}
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/products"
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3 font-semibold text-white transition hover:bg-violet-700"
            >
              <ShoppingBag size={18} />
              Continue Shopping
            </Link>

            <Link
              to="/"
              className="flex flex-1 items-center justify-center rounded-xl border border-gray-200 px-5 py-3 font-semibold text-gray-700 transition hover:bg-gray-50"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}

export default OrderSuccess;