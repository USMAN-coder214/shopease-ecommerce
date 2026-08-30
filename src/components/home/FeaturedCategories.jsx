import { Link } from "react-router-dom";
import {
  Laptop,
  Shirt,
  House,
  Sparkles,
  Dumbbell,
  Watch,
  ArrowRight,
} from "lucide-react";

const categories = [
  {
    name: "Electronics",
    icon: Laptop,
    style: "bg-blue-50 text-blue-600",
  },
  {
    name: "Fashion",
    icon: Shirt,
    style: "bg-orange-50 text-orange-600",
  },
  {
    name: "Home & Living",
    icon: House,
    style: "bg-emerald-50 text-emerald-600",
  },
  {
    name: "Beauty",
    icon: Sparkles,
    style: "bg-pink-50 text-pink-600",
  },
  {
    name: "Sports",
    icon: Dumbbell,
    style: "bg-red-50 text-red-600",
  },
  {
    name: "Accessories",
    icon: Watch,
    style: "bg-violet-50 text-violet-600",
  },
];

function FeaturedCategories() {
  return (
    <section className="px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              Featured Categories
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Explore our most popular shopping categories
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

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <Link
                key={category.name}
                to="/products"
                className="group rounded-2xl border border-gray-100 bg-white p-5 text-center shadow-sm transition hover:-translate-y-1 hover:border-violet-200 hover:shadow-md"
              >
                <div
                  className={`mx-auto flex h-20 w-20 items-center justify-center rounded-2xl ${category.style} transition group-hover:scale-105`}
                >
                  <Icon size={34} strokeWidth={1.6} />
                </div>

                <h3 className="mt-4 text-sm font-semibold text-gray-800 transition group-hover:text-violet-600">
                  {category.name}
                </h3>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FeaturedCategories;