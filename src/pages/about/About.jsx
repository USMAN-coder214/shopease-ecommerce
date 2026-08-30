import { Link } from "react-router-dom";
import {
  ArrowRight,
  HeartHandshake,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from "lucide-react";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";

function About() {
  const values = [
    {
      icon: ShoppingBag,
      title: "Quality Products",
      text: "We focus on offering useful products with a smooth and reliable shopping experience.",
    },
    {
      icon: ShieldCheck,
      title: "Secure Shopping",
      text: "ShopEase is designed with trust, simplicity, and customer confidence in mind.",
    },
    {
      icon: Truck,
      title: "Fast Delivery",
      text: "We aim to make ordering simple and delivery convenient for every customer.",
    },
    {
      icon: HeartHandshake,
      title: "Customer First",
      text: "Great service and customer satisfaction are at the center of the ShopEase experience.",
    },
  ];

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-50">
        {/* Hero */}
        <section className="px-4 py-14 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-linear-to-r from-violet-700 via-purple-700 to-indigo-700 px-6 py-14 text-white sm:px-10 lg:px-14">
            <p className="text-sm font-semibold text-violet-200">
              About ShopEase
            </p>

            <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">
              Making online shopping simpler, smarter, and more enjoyable.
            </h1>

            <p className="mt-5 max-w-2xl leading-7 text-violet-100">
              ShopEase is a modern e-commerce experience built around
              convenience, quality products, secure shopping, and
              customer satisfaction.
            </p>

            <Link
              to="/products"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-violet-700 transition hover:bg-violet-50"
            >
              Explore Products
              <ArrowRight size={18} />
            </Link>
          </div>
        </section>

        {/* Story */}
        <section className="px-4 py-10 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm font-semibold text-violet-600">
                Our Story
              </p>

              <h2 className="mt-2 text-3xl font-bold text-gray-900">
                Shopping made easy.
              </h2>

              <p className="mt-5 leading-7 text-gray-600">
                ShopEase was created to provide customers with a clean,
                modern, and convenient way to discover products,
                compare choices, save favorites, and complete purchases.
              </p>

              <p className="mt-4 leading-7 text-gray-600">
                From product discovery to checkout, every part of the
                experience is designed to be simple and easy to use.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {values.map((value) => {
                const Icon = value.icon;

                return (
                  <div
                    key={value.title}
                    className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
                      <Icon size={21} />
                    </div>

                    <h3 className="mt-4 font-bold text-gray-900">
                      {value.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-gray-500">
                      {value.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default About;