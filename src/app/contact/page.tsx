import type { Metadata } from "next";
import { siteConfig } from "@/lib/content";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with AglaiaSense for AI sensing solutions, product inquiries, and support.",
};

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-brand-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h1 className="text-4xl sm:text-5xl font-medium">Contact Us</h1>
          <p className="mt-4 text-lg text-gray-300">
            We know that our clients have unique needs. Send us a message, and
            we will get back to you soon.
          </p>
        </div>
      </section>

      {/* Form + Info */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Form */}
            <div>
              <h2 className="text-2xl font-medium text-brand-dark mb-6">
                Get in Touch
              </h2>
              <ContactForm />
            </div>

            {/* Info */}
            <div>
              <h2 className="text-2xl font-medium text-brand-dark mb-6">
                AglaiaSense
              </h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-2">
                    Address
                  </h3>
                  <p className="text-gray-700">{siteConfig.address}</p>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-2">
                    Phone
                  </h3>
                  <a
                    href={`tel:${siteConfig.phone}`}
                    className="text-brand-green hover:text-brand-dark transition-colors"
                  >
                    {siteConfig.phone}
                  </a>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-2">
                    Email
                  </h3>
                  <div className="space-y-1">
                    <a
                      href={`mailto:${siteConfig.salesEmail}`}
                      className="block text-brand-green hover:text-brand-dark transition-colors"
                    >
                      {siteConfig.salesEmail}
                    </a>
                    <a
                      href={`mailto:${siteConfig.supportEmail}`}
                      className="block text-brand-green hover:text-brand-dark transition-colors"
                    >
                      {siteConfig.supportEmail}
                    </a>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-2">
                    Hours
                  </h3>
                  <p className="text-gray-700">{siteConfig.hours}</p>
                  <p className="text-sm text-gray-500 mt-1">Sat–Sun: Closed</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
