import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight, Phone } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import Logo from './Logo';
import { BRAND } from '../data/brand';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Services' },
  { to: '/portfolio', label: 'Our Work' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-[0_6px_28px_rgba(23,20,61,0.06)] border-b border-[#F1EEFF]'
          : 'bg-white/90 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo variant="dark" />

        <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `px-4 py-2 rounded-lg text-sm font-semibold transition-colors duration-200 ${
                  isActive
                    ? 'bg-[#F1EEFF] text-[#24117F]'
                    : 'text-[#20202A] hover:text-[#24117F] hover:bg-[#F8F6FF]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href={BRAND.phoneHref}
            className="inline-flex items-center gap-2 px-3 py-2 text-sm font-semibold text-[#17143D] hover:text-[#24117F] transition-colors"
            aria-label={`Call ${BRAND.phoneDisplay}`}
          >
            <Phone className="h-4 w-4 text-[#24117F]" aria-hidden="true" />
            <span>{BRAND.phoneDisplay}</span>
          </a>
          <Link
            to="/contact?intent=consultation"
            className="inline-flex items-center gap-2 rounded-xl bg-[#24117F] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(36,17,127,0.22)] transition-all duration-200 hover:bg-[#17143D] hover:-translate-y-0.5"
          >
            <span>Get a Free Consultation</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex lg:hidden items-center justify-center rounded-xl border border-[#E5E0FF] bg-[#F8F6FF] p-2.5 text-[#17143D] hover:bg-[#F1EEFF] transition-colors"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden overflow-hidden border-t border-[#F1EEFF] bg-white shadow-xl"
          >
            <div className="mx-auto max-w-7xl space-y-2 px-4 py-5 sm:px-6">
              <nav className="flex flex-col space-y-1" aria-label="Mobile navigation">
                {NAV_LINKS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `rounded-xl px-4 py-3 text-base font-semibold transition-colors ${
                        isActive
                          ? 'bg-[#F1EEFF] text-[#24117F]'
                          : 'text-[#20202A] hover:bg-[#F8F6FF] hover:text-[#24117F]'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>

              <div className="pt-3 border-t border-[#F1EEFF] flex flex-col gap-3">
                <a
                  href={BRAND.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E5E0FF] bg-[#F8F6FF] px-4 py-3 text-sm font-semibold text-[#17143D]"
                >
                  <Phone className="h-4 w-4 text-[#24117F]" aria-hidden="true" />
                  <span>Call {BRAND.phoneDisplay}</span>
                </a>
                <Link
                  to="/contact?intent=consultation"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#24117F] px-5 py-3.5 text-sm font-semibold text-white shadow-md"
                >
                  <span>Get a Free Consultation</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
