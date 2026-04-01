import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex-1 flex items-center justify-center py-24">
      <div className="text-center">
        <p className="text-6xl font-bold text-brand-light">404</p>
        <h1 className="mt-4 text-2xl font-medium text-brand-dark">
          Page not found
        </h1>
        <p className="mt-2 text-gray-600">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center px-6 py-3 text-sm font-medium text-brand-dark bg-brand-light rounded-lg hover:bg-brand-green transition-colors"
        >
          Go Home
        </Link>
      </div>
    </section>
  );
}
