import { useState } from "react";
import { Star } from "lucide-react";

function ProductTabs({ product }) {
  const [activeTab, setActiveTab] = useState("description");

  const tabs = [
    {
      id: "description",
      label: "Description",
    },
    {
      id: "specifications",
      label: "Specifications",
    },
    {
      id: "reviews",
      label: `Reviews (${product.reviews?.length || 0})`,
    },
  ];

  return (
    <div className="mt-10 rounded-3xl border border-gray-100 bg-white shadow-sm">
      {/* Tab Buttons */}
      <div className="flex overflow-x-auto border-b border-gray-100 px-4 sm:px-6">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`relative shrink-0 px-5 py-4 text-sm font-semibold transition ${
              activeTab === tab.id
                ? "text-violet-600"
                : "text-gray-500 hover:text-gray-900"
            }`}
          >
            {tab.label}

            {activeTab === tab.id && (
              <span className="absolute bottom-0 left-0 h-0.5 w-full bg-violet-600" />
            )}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="p-6 sm:p-8">
        {activeTab === "description" && (
          <div>
            <h2 className="text-xl font-bold text-gray-900">
              Product Description
            </h2>

            <p className="mt-4 leading-7 text-gray-600">
              {product.description}
            </p>
          </div>
        )}

        {activeTab === "specifications" && (
          <div>
            <h2 className="text-xl font-bold text-gray-900">
              Specifications
            </h2>

            <div className="mt-6 divide-y divide-gray-100">
              <Specification
                label="Brand"
                value={product.brand || "Not specified"}
              />

              <Specification
                label="Category"
                value={product.category}
              />

              <Specification
                label="Stock"
                value={`${product.stock} units`}
              />

              <Specification
                label="SKU"
                value={product.sku || "Not specified"}
              />

              <Specification
                label="Weight"
                value={
                  product.weight
                    ? `${product.weight}`
                    : "Not specified"
                }
              />

              <Specification
                label="Warranty"
                value={
                  product.warrantyInformation ||
                  "Not specified"
                }
              />

              <Specification
                label="Shipping"
                value={
                  product.shippingInformation ||
                  "Not specified"
                }
              />
            </div>
          </div>
        )}

        {activeTab === "reviews" && (
          <div>
            <h2 className="text-xl font-bold text-gray-900">
              Customer Reviews
            </h2>

            {product.reviews?.length > 0 ? (
              <div className="mt-6 space-y-4">
                {product.reviews.map((review, index) => (
                  <div
                    key={`${review.reviewerEmail}-${index}`}
                    className="rounded-2xl border border-gray-100 bg-gray-50 p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="font-semibold text-gray-900">
                          {review.reviewerName}
                        </p>

                        <p className="mt-1 text-xs text-gray-400">
                          {review.reviewerEmail}
                        </p>
                      </div>

                      <div className="flex items-center gap-1">
                        <Star
                          size={16}
                          className="fill-amber-400 text-amber-400"
                        />

                        <span className="text-sm font-semibold text-gray-700">
                          {review.rating}
                        </span>
                      </div>
                    </div>

                    <p className="mt-4 text-sm leading-6 text-gray-600">
                      {review.comment}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-4 text-gray-500">
                No reviews available for this product.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function Specification({ label, value }) {
  return (
    <div className="grid gap-1 py-3 sm:grid-cols-2">
      <span className="text-sm font-medium text-gray-500">
        {label}
      </span>

      <span className="text-sm font-semibold capitalize text-gray-800">
        {value}
      </span>
    </div>
  );
}

export default ProductTabs;