import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { usePageSEO } from '../hooks/usePageSEO';

export default function NotFoundPage() {
  usePageSEO({
    title: 'Page Not Found',
    description: 'The requested page could not be found on Dashy Digital Marketing Agency.',
    path: '/404',
  });

  return (
    <section className="py-24 sm:py-32 px-4 text-center bg-white">
      <div className="mx-auto max-w-lg space-y-6">
        <span className="inline-block rounded-full bg-[#F1EEFF] px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#24117F]">
          404 Error
        </span>
        <h1 className="font-display text-4xl font-extrabold text-[#17143D]">
          Page Not Found
        </h1>
        <p className="text-base text-[#56566A]">
          The page you are looking for might have been moved or does not exist.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-xl bg-[#24117F] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#17143D] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
      </div>
    </section>
  );
}
