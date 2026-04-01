import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "AglaiaSense — Enhancing AI Sensing for a Better World",
    template: "%s | AglaiaSense",
  },
  description:
    "AglaiaSense develops advanced visual sensing solutions powered by Embedded Edge AI technology for smart cities, industrial automation, and IoT applications.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "AglaiaSense",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
