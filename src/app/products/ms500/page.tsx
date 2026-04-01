import type { Metadata } from "next";
import Link from "next/link";
import { products } from "@/lib/content";

const product = products.ms500;

export const metadata: Metadata = {
  title: product.name,
  description: product.tagline,
};

export default function MS500Page() {
  return (
    <>
      {/* Hero */}
      <section className="bg-brand-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl sm:text-5xl font-medium">{product.name}</h1>
              <p className="mt-4 text-lg text-gray-300">{product.tagline}</p>
              <Link
                href="/contact"
                className="mt-8 inline-flex items-center px-6 py-3 text-sm font-bold text-brand-dark bg-brand-light rounded-lg hover:bg-brand-green transition-colors"
              >
                Request a Quote
              </Link>
            </div>
            <div className="aspect-square bg-brand-dark/50 rounded-2xl overflow-hidden flex items-center justify-center">
              <img
                src={product.heroImage}
                alt={product.name}
                className="max-h-full max-w-full object-contain p-8"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-medium text-brand-dark mb-2">
            Ultra-Low Power Edge AI Sensing
          </h2>
          <p className="text-gray-600 mb-8">
            The {product.name} leverages a high-performance MCU and Sony&apos;s
            high-resolution intelligent vision sensor to deliver a cost-effective,
            ultra-low power solution. Integrated cloud management and a built-in
            web server ensure real-time access and intuitive device operation.
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            {product.features.map((feature, i) => (
              <div
                key={i}
                className="flex items-start gap-3 p-4 rounded-lg bg-gray-50"
              >
                <div className="mt-1 w-2 h-2 rounded-full bg-brand-light shrink-0" />
                <p className="text-sm text-gray-700">{feature}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Variants */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-medium text-brand-dark mb-8">
            Available Models
          </h2>
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <table className="w-full">
              <thead className="bg-brand-dark text-white">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-medium">
                    Part Number
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-medium">
                    Field of View
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-medium">
                    IP Rating
                  </th>
                </tr>
              </thead>
              <tbody>
                {product.variants.map((v, i) => (
                  <tr
                    key={v.model}
                    className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}
                  >
                    <td className="px-6 py-3 text-sm font-medium text-brand-dark">
                      {v.model}
                    </td>
                    <td className="px-6 py-3 text-sm text-gray-600">{v.fov}</td>
                    <td className="px-6 py-3 text-sm text-gray-600">{v.ip}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* AI Functions */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-medium text-brand-dark mb-8">
            AI Functions
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {product.aiFunctions.map((fn) => (
              <div
                key={fn}
                className="flex items-center gap-3 p-4 rounded-lg bg-brand-light/5 border border-brand-light/20"
              >
                <div className="w-2 h-2 rounded-full bg-brand-light" />
                <span className="text-sm font-medium text-brand-dark">{fn}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specs */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-medium text-brand-dark mb-8">
            Key Specifications
          </h2>
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <table className="w-full">
              <tbody>
                {Object.entries(product.specs).map(([key, value], i) => (
                  <tr
                    key={key}
                    className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}
                  >
                    <td className="px-6 py-3 text-sm font-medium text-brand-dark w-1/3">
                      {key}
                    </td>
                    <td className="px-6 py-3 text-sm text-gray-600">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Applications */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-medium text-brand-dark mb-8">
            Applications
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {product.applications.map((app) => (
              <div
                key={app}
                className="flex items-center gap-3 p-4 rounded-lg bg-gray-50 border border-gray-100"
              >
                <div className="w-2 h-2 rounded-full bg-brand-green" />
                <span className="text-sm text-gray-700">{app}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-brand-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-medium">
            Interested in the {product.name}?
          </h2>
          <p className="mt-4 text-gray-300">
            Contact our sales team for pricing, custom configurations, and
            deployment support.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-flex items-center px-8 py-3 text-sm font-bold text-brand-dark bg-brand-light rounded-lg hover:bg-brand-green transition-colors"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </>
  );
}
