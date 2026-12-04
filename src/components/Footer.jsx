import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Globe, ArrowUpRight, MessageCircle } from 'lucide-react';
import Logo from './Logo';
import { BRAND } from '../data/brand';
import { SERVICES } from '../data/services';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#17143D] text-white">
      <div className="mx-auto max-w-7xl px-4 pt-16 pb-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Logo variant="light" />
            <p className="text-sm leading-relaxed text-[#D7D2F2] max-w-sm">
              {BRAND.description}
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-[#E8E2FF]">
              <span>{BRAND.tagline}</span>
              <span className="text-[#8E7CFF]">•</span>
              <span>{BRAND.supportingTagline}</span>
            </div>

            <div className="pt-2 space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#B6AEEC]">
                Social Channels
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={BRAND.social.facebook.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-white hover:bg-[#24117F] transition-colors"
                >
                  <span>Facebook: {BRAND.social.facebook.name}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <span
                  title="Official Instagram profile link will be added once verified"
                  className="inline-flex items-center rounded-lg border border-dashed border-white/20 px-3 py-1.5 text-xs text-white/60"
                >
                  Instagram (Coming Soon)
                </span>
                <span
                  title="Official LinkedIn profile link will be added once verified"
                  className="inline-flex items-center rounded-lg border border-dashed border-white/20 px-3 py-1.5 text-xs text-white/60"
                >
                  LinkedIn (Coming Soon)
                </span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#C8BFFF]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#D7D2F2]">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/portfolio" className="hover:text-white transition-colors">
                  Our Work
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  to="/contact?intent=consultation"
                  className="text-[#C8BFFF] font-semibold hover:text-white transition-colors"
                >
                  Get a Free Consultation
                </Link>
              </li>
            </ul>
          </div>

          {/* All 7 Services */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#C8BFFF]">
              Our Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#D7D2F2]">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services#${service.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#C8BFFF]">
              Contact Us
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm text-[#D7D2F2]">
              <li>
                <a
                  href={BRAND.phoneHref}
                  className="flex items-start gap-3 hover:text-white transition-colors"
                >
                  <Phone className="h-4 w-4 mt-0.5 shrink-0 text-[#B6AEEC]" aria-hidden="true" />
                  <span>{BRAND.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={BRAND.emailHref}
                  className="flex items-start gap-3 hover:text-white transition-colors break-all"
                >
                  <Mail className="h-4 w-4 mt-0.5 shrink-0 text-[#B6AEEC]" aria-hidden="true" />
                  <span>{BRAND.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={BRAND.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 hover:text-white transition-colors"
                >
                  <MessageCircle className="h-4 w-4 mt-0.5 shrink-0 text-[#B6AEEC]" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Globe className="h-4 w-4 mt-0.5 shrink-0 text-[#B6AEEC]" aria-hidden="true" />
                <span>{BRAND.website}</span>
              </li>
              <li>
                <a
                  href={BRAND.mapDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 hover:text-white transition-colors"
                >
                  <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-[#B6AEEC]" aria-hidden="true" />
                  <span>{BRAND.address}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-[#B6AEEC]/85">
          <p>
            © {currentYear} {BRAND.name}. All rights reserved.
          </p>
          <p>Sector 63, Noida, Uttar Pradesh, India – 201301</p>
        </div>
      </div>
    </footer>
  );
}
