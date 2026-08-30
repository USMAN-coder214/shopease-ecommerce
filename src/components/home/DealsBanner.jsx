import { Link } from "react-router-dom";
import {
  ArrowRight,
  BadgePercent,
  Clock3,
  Sparkles,
} from "lucide-react";

function DealsBanner() {
  return (
    <section className="px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-3xl bg-linear-to-r from-violet-700 via-purple-700 to-indigo-700 px-6 py-10 text-white shadow-lg sm:px-10 lg:px-14">
          <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-white/10" />
          <div className="absolute -bottom-20 right-32 h-52 w-52 rounded-full bg-white/5" />

          <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-sm font-semibold">
                <Sparkles size={16} />
                Limited Time Offer
              </div>

              <h2 className="mt-5 max-w-2xl text-3xl font-bold sm:text-4xl">
                Big Savings on Selected Products
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-6 text-violet-100 sm:text-base">
                Discover special prices on popular products before the
                promotion ends.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <div className="flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5">
                  <BadgePercent size={18} />

                  <span className="text-sm font-semibold">
                    Up to 40% Off
                  </span>
                </div>

                <div className="flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5">
                  <Clock3 size={18} />

                  <span className="text-sm font-semibold">
                    Limited Time Only
                  </span>
                </div>
              </div>
            </div>

            <Link
              to="/deals"
              className="inline-flex w-fit items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 font-semibold text-violet-700 shadow-sm transition hover:bg-violet-50"
            >
              Shop Deals
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default DealsBanner;