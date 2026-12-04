import { useSearchParams } from 'react-router-dom';
import { Phone, Mail, MapPin, MessageCircle, Globe, ExternalLink } from 'lucide-react';
import ContactForm from '../components/ContactForm';
import Reveal from '../components/Reveal';
import { BRAND } from '../data/brand';
import { usePageSEO } from '../hooks/usePageSEO';

export default function ContactPage() {
  usePageSEO({
    title: 'Contact Us | Dashy Digital Marketing Agency in Sector 63, Noida',
    description:
      'Contact Dashy Digital Marketing Agency in Sector 63, Noida. Call +91 85278 83894, email dashydigital20@gmail.com, or request a free consultation online.',
    path: '/contact',
  });

  const [searchParams] = useSearchParams();
  const requestedService = searchParams.get('service') || '';
  const intent = searchParams.get('intent') || '';
  const preselectedService =
    requestedService ||
    (intent === 'consultation' ? 'Free Consultation / General Inquiry' : '');

  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-b from-[#F8F6FF] to-white pt-14 pb-12 sm:pt-20 sm:pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl">
            <span className="inline-block rounded-full bg-[#F1EEFF] px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#24117F]">
              Contact Dashy Digital
            </span>
            <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-[#17143D] sm:text-5xl">
              Let&apos;s Discuss Your Business Growth
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#56566A] sm:text-lg">
              Have a project in mind or want a free consultation? Fill out the form below or
              connect directly with our Sector 63, Noida team via phone, email, or WhatsApp.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Main Content */}
      <section className="pb-20 pt-2 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Form Column */}
            <Reveal className="lg:col-span-7">
              <div className="rounded-[1.75rem] border border-[#E5E0FF] bg-white p-7 sm:p-10 shadow-[0_16px_45px_rgba(23,20,61,0.06)]">
                <h2 className="font-display text-2xl font-extrabold text-[#17143D]">
                  Request a Free Consultation
                </h2>
                <p className="mt-2 text-sm text-[#56566A] mb-7">
                  Fields marked with <span className="text-[#24117F] font-semibold">*</span> are
                  required. Your inquiry is saved securely to our team inbox.
                </p>

                <ContactForm
                  preselectedService={preselectedService}
                  source={intent === 'consultation' ? 'consultation-cta' : 'contact-page'}
                />
              </div>
            </Reveal>

            {/* Contact Details & Quick Actions */}
            <Reveal delay={0.08} className="lg:col-span-5 space-y-6">
              <div className="rounded-[1.75rem] bg-[#17143D] p-8 text-white shadow-lg">
                <h2 className="font-display text-2xl font-bold">Direct Contact Details</h2>
                <p className="mt-2 text-sm text-[#D7D2F2]">
                  Reach Dashy Digital Marketing Agency directly using any of the channels below.
                </p>

                <div className="mt-7 space-y-5">
                  <a
                    href={BRAND.phoneHref}
                    className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 hover:bg-white/10 transition-colors"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#24117F] text-white">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#C8BFFF]">
                        Click to Call
                      </p>
                      <p className="mt-0.5 text-base font-bold text-white">{BRAND.phoneDisplay}</p>
                    </div>
                  </a>

                  <a
                    href={BRAND.emailHref}
                    className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 hover:bg-white/10 transition-colors"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#24117F] text-white">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#C8BFFF]">
                        Click to Email
                      </p>
                      <p className="mt-0.5 text-base font-bold text-white break-all">
                        {BRAND.email}
                      </p>
                    </div>
                  </a>

                  <a
                    href={BRAND.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-4 rounded-2xl border border-[#C8BFFF]/30 bg-[#24117F] p-4 hover:bg-[#351EA3] transition-colors"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#24117F]">
                      <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#E8E2FF]">
                        Instant Messaging
                      </p>
                      <p className="mt-0.5 text-base font-bold text-white">
                        Chat on WhatsApp →
                      </p>
                    </div>
                  </a>

                  <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#24117F] text-white">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#C8BFFF]">
                        Office Location
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-white leading-relaxed">
                        {BRAND.address}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 text-xs text-[#C8BFFF]">
                    <span className="inline-flex items-center gap-1.5">
                      <Globe className="h-4 w-4" aria-hidden="true" />
                      <span>{BRAND.website}</span>
                    </span>
                    <a
                      href={BRAND.social.facebook.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-white underline"
                    >
                      <span>Facebook: {BRAND.social.facebook.name}</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Google Maps Embed */}
              <div className="overflow-hidden rounded-[1.75rem] border border-[#E5E0FF] bg-[#F8F6FF] shadow-sm">
                <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#E5E0FF] bg-white">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#24117F]">
                    Sector 63, Noida Location Map
                  </span>
                  <a
                    href={BRAND.mapDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#17143D] hover:text-[#24117F]"
                  >
                    <span>Open in Maps</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
                <iframe
                  title="Dashy Digital Marketing Agency Location - Sector 63, Noida"
                  src={BRAND.mapEmbedUrl}
                  className="h-72 w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
