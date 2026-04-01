import Link from "next/link";
import { siteConfig, valueProps, products } from "@/lib/content";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-brand-dark text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="max-w-2xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-medium leading-tight">
              {siteConfig.tagline}
            </h1>
            <p className="mt-6 text-lg text-gray-300 max-w-xl">
              {siteConfig.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/products/gs500"
                className="inline-flex items-center px-6 py-3 text-sm font-bold text-brand-dark bg-brand-light rounded-lg hover:bg-brand-green transition-colors"
              >
                Explore Products
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center px-6 py-3 text-sm font-medium text-white border border-white/30 rounded-lg hover:bg-white/10 transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
        <div className="absolute right-0 top-1/2 -translate-y-1/2 opacity-5 text-brand-light text-[300px] font-bold select-none pointer-events-none hidden lg:block">
          ai
        </div>
      </section>

      {/* Products */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-medium text-brand-dark">
              Product and Services
            </h2>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              We provide intelligent sensing solutions, combining data collection,
              storage, and analysis with AI model updates and device maintenance.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Link
              href="/products/gs500"
              className="group bg-gray-50 rounded-2xl p-8 hover:shadow-lg transition-all border border-gray-100"
            >
              <div className="aspect-[4/3] mb-6 bg-white rounded-xl overflow-hidden flex items-center justify-center">
                <img
                  src={products.gs500.heroImage}
                  alt="GS500 AI Sensing System"
                  className="max-h-full max-w-full object-contain p-4"
                />
              </div>
              <h3 className="text-xl font-medium text-brand-dark group-hover:text-brand-green transition-colors">
                {products.gs500.name}
              </h3>
              <p className="mt-2 text-sm text-gray-600">{products.gs500.tagline}</p>
              <span className="mt-4 inline-flex items-center text-sm font-medium text-brand-green">
                Learn More
                <svg className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </Link>

            <Link
              href="/products/ms500"
              className="group bg-gray-50 rounded-2xl p-8 hover:shadow-lg transition-all border border-gray-100"
            >
              <div className="aspect-[4/3] mb-6 bg-white rounded-xl overflow-hidden flex items-center justify-center">
                <img
                  src={products.ms500.heroImage}
                  alt="MS500 Series"
                  className="max-h-full max-w-full object-contain p-4"
                />
              </div>
              <h3 className="text-xl font-medium text-brand-dark group-hover:text-brand-green transition-colors">
                {products.ms500.name}
              </h3>
              <p className="mt-2 text-sm text-gray-600">{products.ms500.tagline}</p>
              <span className="mt-4 inline-flex items-center text-sm font-medium text-brand-green">
                Learn More
                <svg className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Value Props */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-medium text-brand-dark mb-4">
            Behind the Expert Beyond the Possibilities
          </h2>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {valueProps.map((prop) => (
              <div key={prop.title} className="bg-white rounded-xl p-6 border border-gray-100">
                <div className="w-10 h-10 rounded-lg bg-brand-light/10 flex items-center justify-center mb-4">
                  <div className="w-3 h-3 rounded-full bg-brand-light" />
                </div>
                <h3 className="text-lg font-medium text-brand-dark">{prop.title}</h3>
                <p className="mt-2 text-sm text-gray-600">{prop.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm font-medium text-brand-green uppercase tracking-wider">
            About AglaiaSense
          </p>
          <h2 className="mt-4 text-3xl sm:text-4xl font-medium text-brand-dark">
            {siteConfig.mission}
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            {siteConfig.missionDescription}
          </p>
          <Link
            href="/about"
            className="mt-8 inline-flex items-center px-6 py-3 text-sm font-medium text-brand-dark bg-brand-light rounded-lg hover:bg-brand-green transition-colors"
          >
            Learn More
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-brand-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-medium">Ready to Get Started?</h2>
          <p className="mt-4 text-gray-300 max-w-lg mx-auto">
            We know that our clients have unique needs. Send us a message, and
            we will get back to you soon.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-flex items-center px-8 py-3 text-sm font-bold text-brand-dark bg-brand-light rounded-lg hover:bg-brand-green transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </>
  );
}
