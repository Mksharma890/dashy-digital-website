import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Compass,
  Eye,
  Target,
  CheckCircle2,
  MapPin,
  Layers,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import Reveal from '../components/Reveal';
import { BRAND } from '../data/brand';
import { usePageSEO } from '../hooks/usePageSEO';

const APPROACH_PILLARS = [
  {
    title: 'Business-First Strategy',
    description:
      'We begin by understanding your offerings, buyer journey, and local or regional competitive landscape before recommending channels.',
    icon: Compass,
  },
  {
    title: 'Cohesive Creative & Tech',
    description:
      'Design, web development, search optimization, and paid media are executed together so messaging and user experience stay aligned.',
    icon: Layers,
  },
  {
    title: 'Iterative Improvement',
    description:
      'Digital performance is refined continuously based on real user behavior, search intent, and campaign conversion signals.',
    icon: Target,
  },
];

const DIFFERENCES = [
  {
    title: 'Dedicated Growth Partner Mindset',
    description:
      'We work closely with business owners and internal teams as an accountable digital partner rather than an isolated vendor.',
    icon: ShieldCheck,
  },
  {
    title: 'Clear, Honest Communication',
    description:
      'No jargon or inflated promises—just transparent planning, practical deliverables, and accessible support from our Noida office.',
    icon: Sparkles,
  },
  {
    title: 'End-to-End Capabilities',
    description:
      'From building responsive websites and optimizing Google Business Profiles to managing SEO, social media, Google Ads, and Meta Ads.',
    icon: CheckCircle2,
  },
];

export default function AboutPage() {
  usePageSEO({
    title: 'About Us | Digital Marketing Company in Noida',
    description:
      'Learn about Dashy Digital Marketing Agency in Sector 63, Noida—our mission, vision, strategic approach, and commitment to helping businesses grow online.',
    path: '/about',
  });

  return (
    <>
      {/* Editorial Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F8F6FF] to-white pt-14 pb-16 sm:pt-20 sm:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <Reveal className="lg:col-span-6 space-y-6">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#F1EEFF] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#24117F]">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Sector 63, Noida</span>
              </span>
              <h1 className="font-display text-4xl font-extrabold tracking-tight text-[#17143D] sm:text-5xl">
                Your Digital Growth Partner for Sustainable Online Presence
              </h1>
              <p className="text-base leading-relaxed text-[#56566A] sm:text-lg">
                {BRAND.description}
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  to="/contact?intent=consultation"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#24117F] px-6 py-3.5 text-sm font-semibold text-white shadow-md hover:bg-[#17143D] transition-colors"
                >
                  <span>Get a Free Consultation</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#D4CCF7] bg-white px-6 py-3.5 text-sm font-semibold text-[#17143D] hover:border-[#24117F] transition-colors"
                >
                  <span>Explore Our Services</span>
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-[1.75rem] border border-[#E5E0FF] bg-white shadow-[0_20px_50px_rgba(23,20,61,0.1)]">
                <img
                  src="/images/about-studio.jpg"
                  alt="Dashy Digital Marketing Agency strategy room"
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="bg-[#17143D] px-6 py-4 text-white flex flex-wrap items-center justify-between gap-2">
                  <span className="font-display text-sm font-bold">{BRAND.tagline}</span>
                  <span className="text-xs text-[#C8BFFF]">{BRAND.supportingTagline}</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#24117F]">
                01 / Who We Are
              </span>
              <h2 className="mt-3 font-display text-3xl font-extrabold text-[#17143D]">
                Focused on Practical Digital Growth
              </h2>
            </Reveal>
            <Reveal delay={0.08} className="lg:col-span-8 space-y-5 text-base leading-relaxed text-[#56566A]">
              <p>
                Dashy Digital Marketing Agency is a full-service digital marketing and web solutions
                agency based in Sector 63, Noida, Uttar Pradesh. We work with businesses that want
                a clear, dependable path to building visibility, earning customer trust, and
                generating inquiries online.
              </p>
              <p>
                Rather than treating websites, search optimization, social media, and paid ads as
                isolated tasks, we connect them into one unified system—ensuring that every click,
                search impression, and social interaction leads visitors toward meaningful action.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-[#F8F6FF] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-2xl border border-[#E5E0FF] bg-white p-8 sm:p-10 shadow-sm">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#24117F] text-white">
                  <Target className="h-6 w-6" aria-hidden="true" />
                </span>
                <p className="mt-6 text-xs font-bold uppercase tracking-wider text-[#24117F]">
                  02 / Our Mission
                </p>
                <h2 className="mt-2 font-display text-2xl font-extrabold text-[#17143D]">
                  Empower Businesses With Clear, Measurable Digital Strategies
                </h2>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#56566A]">
                  Our mission is to help businesses establish a strong, trustworthy digital
                  footprint through thoughtful website engineering, search visibility, engaging
                  social content, and disciplined advertising—turning online channels into a
                  dependable driver of business inquiries.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="h-full rounded-2xl border border-[#E5E0FF] bg-[#17143D] p-8 sm:p-10 text-white shadow-sm">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#24117F] text-[#F1EEFF]">
                  <Eye className="h-6 w-6" aria-hidden="true" />
                </span>
                <p className="mt-6 text-xs font-bold uppercase tracking-wider text-[#C8BFFF]">
                  03 / Our Vision
                </p>
                <h2 className="mt-2 font-display text-2xl font-extrabold text-white">
                  A Long-Term Growth Partner for Modern Brands
                </h2>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#D7D2F2]">
                  Our vision is to be recognized by businesses in Noida and beyond as a transparent,
                  craft-driven digital partner—known for strategic clarity, modern design
                  standards, and consistent execution that supports lasting business growth.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-[#24117F]">
              04 / Our Approach
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-[#17143D] sm:text-4xl">
              How We Turn Strategy Into Execution
            </h2>
            <p className="mt-3 text-base text-[#56566A]">
              Smart strategies and real results come from disciplined fundamentals executed
              consistently.
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {APPROACH_PILLARS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 0.06}>
                  <div className="h-full rounded-2xl border border-[#ECE8FF] bg-[#F8F6FF]/60 p-7">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F1EEFF] text-[#24117F]">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 font-display text-xl font-bold text-[#17143D]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#56566A]">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* What Makes Us Different */}
      <section className="bg-[#F8F6FF] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-[#24117F]">
              05 / What Makes Us Different
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-[#17143D] sm:text-4xl">
              Built Around Real Business Needs
            </h2>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {DIFFERENCES.map((diff, idx) => {
              const Icon = diff.icon;
              return (
                <Reveal key={diff.title} delay={idx * 0.06}>
                  <div className="h-full rounded-2xl border border-[#E8E3FF] bg-white p-7 shadow-sm">
                    <Icon className="h-7 w-7 text-[#24117F]" aria-hidden="true" />
                    <h3 className="mt-5 font-display text-lg font-bold text-[#17143D]">
                      {diff.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#56566A]">
                      {diff.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={0.12} className="mt-14 rounded-2xl bg-[#24117F] p-8 sm:p-10 text-white flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h3 className="font-display text-2xl font-bold">
                Ready to discuss your business goals?
              </h3>
              <p className="mt-2 text-sm text-[#E2DCF9]">
                Connect with Dashy Digital Marketing Agency in Sector 63, Noida for a tailored
                growth consultation.
              </p>
            </div>
            <Link
              to="/contact?intent=consultation"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-[#24117F] hover:bg-[#F1EEFF] transition-colors"
            >
              <span>Schedule a Consultation</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
