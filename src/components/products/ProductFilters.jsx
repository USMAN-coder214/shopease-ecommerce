import { RotateCcw, Star } from "lucide-react";

function ProductFilters({
  selectedCategory,
  setSelectedCategory,
  maxPrice,
  setMaxPrice,
  minRating,
  setMinRating,
  clearFilters,
}) {
  const categories = [
    "all",
    "beauty",
    "fragrances",
    "furniture",
    "groceries",
  ];

  return (
    <aside className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-gray-900">
          Filters
        </h2>

        <button
          onClick={clearFilters}
          className="flex items-center gap-1 text-xs font-semibold text-violet-600 hover:text-violet-700"
        >
          <RotateCcw size={14} />
          Reset
        </button>
      </div>

      {/* Categories */}
      <div className="mt-6">
        <h3 className="mb-3 font-semibold text-gray-800">
          Categories
        </h3>

        <div className="space-y-2">
          {categories.map((category) => (
            <label
              key={category}
              className="flex cursor-pointer items-center gap-3 text-sm text-gray-600"
            >
              <input
                type="radio"
                name="category"
                value={category}
                checked={selectedCategory === category}
                onChange={() => setSelectedCategory(category)}
                className="accent-violet-600"
              />

              <span className="capitalize">
                {category === "all" ? "All Categories" : category}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Price */}
      <div className="mt-7 border-t border-gray-100 pt-6">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-gray-800">
            Maximum Price
          </h3>

          <span className="text-sm font-semibold text-violet-600">
            ${maxPrice}
          </span>
        </div>

        <input
          type="range"
          min="10"
          max="500"
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="mt-4 w-full accent-violet-600"
        />

        <div className="mt-1 flex justify-between text-xs text-gray-400">
          <span>$10</span>
          <span>$500</span>
        </div>
      </div>

      {/* Rating */}
      <div className="mt-7 border-t border-gray-100 pt-6">
        <h3 className="mb-3 font-semibold text-gray-800">
          Minimum Rating
        </h3>

        {[4, 3, 2, 0].map((rating) => (
          <label
            key={rating}
            className="mb-2 flex cursor-pointer items-center gap-3"
          >
            <input
              type="radio"
              name="rating"
              checked={minRating === rating}
              onChange={() => setMinRating(rating)}
              className="accent-violet-600"
            />

            {rating === 0 ? (
              <span className="text-sm text-gray-600">
                All Ratings
              </span>
            ) : (
              <div className="flex items-center gap-1">
                <Star
                  size={15}
                  className="fill-amber-400 text-amber-400"
                />

                <span className="text-sm text-gray-600">
                  {rating}+ Stars
                </span>
              </div>
            )}
          </label>
        ))}
      </div>
    </aside>
  );
}

export default ProductFilters;