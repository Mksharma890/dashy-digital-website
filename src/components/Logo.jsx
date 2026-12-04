import { Link } from 'react-router-dom';

export default function Logo({ variant = 'dark', showSubtext = true, className = '' }) {
  const isLight = variant === 'light';

  return (
    <Link
      to="/"
      className={`inline-flex items-center gap-3 group focus-visible:outline-[#24117F] ${className}`}
      aria-label="Dashy Digital Marketing Agency Home"
    >
      <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#24117F] shadow-sm ring-1 ring-white/15 transition-transform duration-300 group-hover:scale-105">
        <svg
          viewBox="0 0 48 48"
          className="h-7 w-7"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M11 11.5h11.5c8.1 0 14 5.4 14 12.5s-5.9 12.5-14 12.5H11V11.5zm6.6 5.8v13.4h4.7c4.4 0 7.4-2.7 7.4-6.7s-3-6.7-7.4-6.7h-4.7z"
            fill="#FFFFFF"
          />
          <path
            d="M25.5 22.5L35 13m0 0h-6.2m6.2 0v6.2"
            stroke="#F1EEFF"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-lg font-extrabold tracking-tight ${
            isLight ? 'text-white' : 'text-[#17143D]'
          }`}
        >
          DASHY <span className={isLight ? 'text-[#C8BFFF]' : 'text-[#24117F]'}>DIGITAL</span>
        </span>
        {showSubtext && (
          <span
            className={`mt-1 text-[10px] font-semibold uppercase tracking-[0.18em] ${
              isLight ? 'text-[#C8BFFF]/80' : 'text-[#56566A]'
            }`}
          >
            Marketing Agency
          </span>
        )}
      </span>
    </Link>
  );
}
