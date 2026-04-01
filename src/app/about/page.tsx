import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig, aboutValues } from "@/lib/content";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "AglaiaSense is committed to creating products with best-in-class performance, ease of use, and cost-effective total ownership.",
};

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-brand-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <h1 className="text-4xl sm:text-5xl font-medium">
            Trust is earned in practice
          </h1>
          <p className="mt-6 text-lg text-gray-300 max-w-2xl">
            We are committed to creating products with best-in-class performance,
            ease of use, and cost-effective total ownership, earning the trust and
            popularity of our customers.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-3 gap-8">
            {aboutValues.map((value) => (
              <div key={value.title} className="p-6">
                <div className="w-10 h-10 rounded-lg bg-brand-light/10 flex items-center justify-center mb-4">
                  <div className="w-3 h-3 rounded-full bg-brand-light" />
                </div>
                <h3 className="text-lg font-medium text-brand-dark">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-sm font-medium text-brand-green uppercase tracking-wider">
              Our Mission
            </p>
            <h2 className="mt-4 text-3xl sm:text-4xl font-medium text-brand-dark">
              {siteConfig.mission}
            </h2>
            <p className="mt-6 text-gray-600">
              {siteConfig.missionDescription}
            </p>
          </div>
        </div>
      </section>

      {/* Aglaigt */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="text-2xl font-medium text-brand-dark">
              <span className="text-brand-light">Aglaigt</span> — An AglaiaSense Brand
            </h2>
            <p className="mt-4 text-gray-600">
              Aglaigt is a brand under the AglaiaSense family, representing our
              commitment to bringing advanced AI sensing technology to a broader
              range of applications and markets.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-brand-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-medium">Work with Us</h2>
          <p className="mt-4 text-gray-300 max-w-lg mx-auto">
            Interested in our AI sensing solutions? Get in touch with our team.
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
