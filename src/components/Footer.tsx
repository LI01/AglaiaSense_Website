import Link from "next/link";
import { siteConfig } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="text-2xl font-medium tracking-tight mb-2">
              Agl<span className="text-brand-light">ai</span>aSense
            </div>
            <p className="text-sm text-gray-400 mb-4">{siteConfig.mission}</p>
            <div className="text-xs text-gray-500">
              <span className="text-brand-light font-medium">Aglaigt</span> — An AglaiaSense Brand
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-medium mb-4">Products</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/products/gs500" className="text-sm text-gray-400 hover:text-brand-light transition-colors">
                  GS500
                </Link>
              </li>
              <li>
                <Link href="/products/ms500" className="text-sm text-gray-400 hover:text-brand-light transition-colors">
                  MS500
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-sm text-gray-400 hover:text-brand-light transition-colors">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-medium mb-4">Contact</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>{siteConfig.address}</li>
              <li>
                <a href={`tel:${siteConfig.phone}`} className="hover:text-brand-light transition-colors">
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${siteConfig.salesEmail}`} className="hover:text-brand-light transition-colors">
                  {siteConfig.salesEmail}
                </a>
              </li>
              <li>{siteConfig.hours}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-800 text-center text-xs text-gray-500">
          Copyright &copy; {new Date().getFullYear()} AglaiaSense. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
