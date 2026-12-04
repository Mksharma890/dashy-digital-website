import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Users, Sparkles } from 'lucide-react';
import { SERVICES } from '../data/services';
import ServiceIcon from '../components/ServiceIcon';
import Reveal from '../components/Reveal';
import { usePageSEO } from '../hooks/usePageSEO';

export default function ServicesPage() {
  usePageSEO({
    title: 'Services | SEO, Website Development, Google & Meta Ads in Noida',
    description:
      'Explore Dashy Digital services in Sector 63, Noida: Digital Marketing, Website Design & Development, SEO & Local SEO, Social Media Marketing, Google Ads, Meta Ads, and Google My Business.',
    path: '/services',
  });

  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-b from-[#F8F6FF] to-white pt-14 pb-12 sm:pt-20 sm:pb-16 border-b border-[#F1EEFF]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl">
            <span className="inline-block rounded-full bg-[#F1EEFF] px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#24117F]">
              Full-Service Capabilities
            </span>
            <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-[#17143D] sm:text-5xl">
              Digital Services Built to Grow Your Business
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#56566A] sm:text-lg">
              Every service we offer is structured around clear deliverables, transparent
              communication, and measurable business growth.
            </p>
          </Reveal>

          {/* Jump Navigation */}
          <div className="mt-8 flex flex-wrap gap-2">
            {SERVICES.map((service) => (
              <a
                key={service.id}
                href={`#${service.slug}`}
                className="inline-flex items-center gap-2 rounded-full border border-[#E5E0FF] bg-white px-4 py-2 text-xs font-semibold text-[#17143D] hover:border-[#24117F] hover:bg-[#F1EEFF] hover:text-[#24117F] transition-colors"
              >
                <ServiceIcon name={service.iconName} className="h-3.5 w-3.5 text-[#24117F]" />
                <span>{service.title}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Service Sections */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
          {SERVICES.map((service, index) => {
            const isEven = index % 2 === 1;
            return (
              <Reveal key={service.id}>
                <article
                  id={service.slug}
                  className={`scroll-mt-24 rounded-[1.75rem] border border-[#E8E3FF] p-7 sm:p-10 lg:p-12 ${
                    isEven ? 'bg-[#F8F6FF]/80' : 'bg-white shadow-[0_12px_36px_rgba(23,20,61,0.04)]'
                  }`}
                >
                  <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                    {/* Left: Description & Benefits */}
                    <div className="lg:col-span-7 space-y-6">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#24117F] text-white shadow-sm">
                          <ServiceIcon name={service.iconName} className="h-6 w-6" />
                        </span>
                        <div>
                          <span className="text-xs font-bold uppercase tracking-wider text-[#24117F]">
                            0{index + 1} / {service.accentTag}
                          </span>
                          <h2 className="font-display text-2xl font-extrabold text-[#17143D] sm:text-3xl">
                            {service.title}
                          </h2>
                        </div>
                      </div>

                      <p className="text-base leading-relaxed text-[#56566A]">
                        {service.detailedDescription}
                      </p>

                      <div>
                        <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#17143D] flex items-center gap-2">
                          <Sparkles className="h-4 w-4 text-[#24117F]" aria-hidden="true" />
                          <span>Business Benefits</span>
                        </h3>
                        <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                          {service.benefits.map((benefit) => (
                            <li
                              key={benefit}
                              className="flex items-start gap-2.5 text-sm text-[#20202A]"
                            >
                              <CheckCircle2
                                className="h-4 w-4 shrink-0 text-[#24117F] mt-1"
                                aria-hidden="true"
                              />
                              <span>{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-2">
                        <Link
                          to={`/contact?service=${encodeURIComponent(service.title)}`}
                          className="inline-flex items-center gap-2 rounded-xl bg-[#24117F] px-6 py-3.5 text-sm font-semibold text-white shadow-md hover:bg-[#17143D] transition-colors"
                        >
                          <span>Get a Quote</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>

                    {/* Right: Visual Panel, What is Included, Who Needs This */}
                    <div className="lg:col-span-5 flex flex-col justify-between gap-6">
                      {/* Visual Service Card */}
                      <div className="rounded-2xl bg-[#17143D] p-6 text-white relative overflow-hidden">
                        <div
                          aria-hidden="true"
                          className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-[#24117F] opacity-60 blur-xl"
                        />
                        <div className="relative flex items-center justify-between">
                          <span className="text-xs font-semibold uppercase tracking-wider text-[#C8BFFF]">
                            What Is Included
                          </span>
                          <ServiceIcon name={service.iconName} className="h-5 w-5 text-[#C8BFFF]" />
                        </div>
                        <ul className="relative mt-4 space-y-2.5">
                          {service.included.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-sm text-[#E8E2FF]"
                            >
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C8BFFF]" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Who Needs This */}
                      <div className="rounded-2xl border border-[#E5E0FF] bg-white p-6">
                        <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#24117F] flex items-center gap-2">
                          <Users className="h-4 w-4" aria-hidden="true" />
                          <span>Who Needs This Service</span>
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#56566A]">
                          {service.whoNeedsThis}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>
    </>
  );
}
