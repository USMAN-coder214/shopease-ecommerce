import {
  Truck,
  ShieldCheck,
  RotateCcw,
} from "lucide-react";

function ProductBenefits() {
  const benefits = [
    {
      icon: Truck,
      title: "Free Shipping",
      text: "Free delivery on orders over $50",
    },
    {
      icon: ShieldCheck,
      title: "Secure Payment",
      text: "Your payment information is protected",
    },
    {
      icon: RotateCcw,
      title: "Easy Returns",
      text: "Simple and hassle-free returns",
    },
  ];

  return (
    <div className="mt-8 grid gap-3 sm:grid-cols-3">
      {benefits.map((benefit) => {
        const Icon = benefit.icon;

        return (
          <div
            key={benefit.title}
            className="rounded-2xl border border-gray-100 bg-gray-50 p-4"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
              <Icon size={20} />
            </div>

            <h3 className="mt-3 text-sm font-bold text-gray-900">
              {benefit.title}
            </h3>

            <p className="mt-1 text-xs leading-5 text-gray-500">
              {benefit.text}
            </p>
          </div>
        );
      })}
    </div>
  );
}

export default ProductBenefits;