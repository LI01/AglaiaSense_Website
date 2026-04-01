"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-100">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl font-medium tracking-tight">
              Agl<span className="text-brand-light">ai</span>aSense
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="/"
              className="text-sm font-normal text-gray-600 hover:text-brand-dark transition-colors"
            >
              Home
            </Link>
            <div className="relative group">
              <button className="text-sm font-normal text-gray-600 hover:text-brand-dark transition-colors flex items-center gap-1">
                Products
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                <Link
                  href="/products/gs500"
                  className="block px-4 py-3 text-sm text-gray-600 hover:bg-gray-50 hover:text-brand-dark rounded-t-lg"
                >
                  GS500
                </Link>
                <Link
                  href="/products/ms500"
                  className="block px-4 py-3 text-sm text-gray-600 hover:bg-gray-50 hover:text-brand-dark rounded-b-lg"
                >
                  MS500
                </Link>
              </div>
            </div>
            <Link
              href="/about"
              className="text-sm font-normal text-gray-600 hover:text-brand-dark transition-colors"
            >
              About Us
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center px-4 py-2 text-sm font-medium text-brand-dark bg-brand-light rounded-lg hover:bg-brand-green transition-colors"
            >
              Contact
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link href="/" className="block py-2 text-sm text-gray-600" onClick={() => setMobileOpen(false)}>
              Home
            </Link>
            <Link href="/products/gs500" className="block py-2 text-sm text-gray-600" onClick={() => setMobileOpen(false)}>
              GS500
            </Link>
            <Link href="/products/ms500" className="block py-2 text-sm text-gray-600" onClick={() => setMobileOpen(false)}>
              MS500
            </Link>
            <Link href="/about" className="block py-2 text-sm text-gray-600" onClick={() => setMobileOpen(false)}>
              About Us
            </Link>
            <Link
              href="/contact"
              className="block py-2 text-sm font-medium text-brand-dark"
              onClick={() => setMobileOpen(false)}
            >
              Contact
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
