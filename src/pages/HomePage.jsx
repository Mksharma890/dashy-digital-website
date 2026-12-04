import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Lightbulb,
  BarChart3,
  Target,
  Layers,
  Sparkles,
  MessageSquare,
  Briefcase,
  Headphones,
  LineChart,
  SearchCheck,
  PenTool,
  Rocket,
  SlidersHorizontal,
  MessageCircle,
  Star,
  Quote,
} from 'lucide-react';
import { BRAND } from '../data/brand';
import { SERVICES } from '../data/services';
import { PORTFOLIO_CATEGORIES, PORTFOLIO_PROJECTS } from '../data/portfolio';
import ServiceIcon from '../components/ServiceIcon';
import Reveal from '../components/Reveal';
import { usePageSEO } from '../hooks/usePageSEO';

const TRUST_PILLARS = [
  {
    title: 'Strategic Approach',
    description:
      'Every campaign starts with clear business objectives, audience mapping, and prioritized growth channels.',
    icon: Compass,
  },
  {
    title: 'Creative Solutions',
    description:
      'Modern visual storytelling, responsive web experiences, and ad creatives built to stand out.',
    icon: Lightbulb,
  },
  {
    title: 'Data-Driven Decisions',
    description:
      'We base optimizations on real campaign signals, user behavior, and conversion tracking.',
    icon: BarChart3,
  },
  {
    title: 'Result-Oriented Execution',
    description:
      'Disciplined implementation focused on qualified inquiries, brand visibility, and long-term value.',
    icon: Target,
  },
];

const WHY_CHOOSE_US = [
  {
    title: 'Customized Marketing Strategies',
    description:
      'Tailored growth plans built around your industry, audience, and stage of growth—never one-size-fits-all templates.',
    icon: Layers,
  },
  {
    title: 'Creative & Modern Approach',
    description:
      'Clean contemporary design and current digital marketing practices that position your brand with authority.',
    icon: Sparkles,
  },
  {
    title: 'Transparent Communication',
    description:
      'Clear timelines, straightforward explanations, and open collaboration at every stage of your project.',
    icon: MessageSquare,
  },
  {
    title: 'Business-Focused Solutions',
    description:
      'Every website, SEO update, and ad campaign is aligned with real business leads and customer retention.',
    icon: Briefcase,
  },
  {
    title: 'Dedicated Support',
    description:
      'Responsive local support from our Noida team via phone, email, and WhatsApp whenever you need guidance.',
    icon: Headphones,
  },
  {
    title: 'Focus on Measurable Growth',
    description:
      'Structured tracking and iterative refinements so you can see how your digital channels contribute to inquiries.',
    icon: LineChart,
  },
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discover',
    description: 'Understand the business, audience, market landscape, and growth goals.',
    icon: SearchCheck,
  },
  {
    step: '02',
    title: 'Strategize',
    description: 'Build the right digital strategy across web, search, social, and paid channels.',
    icon: PenTool,
  },
  {
    step: '03',
    title: 'Execute',
    description: 'Implement high-craft campaigns, websites, and conversion funnels with precision.',
    icon: Rocket,
  },
  {
    step: '04',
    title: 'Optimize',
    description: 'Analyze real performance signals and continuously refine for stronger outcomes.',
    icon: SlidersHorizontal,
  },
];

const REVIEW_SLOTS = [
  {
    slotLabel: 'Client Review Slot 01',
    focusArea: 'Website Design & Development',
  },
  {
    slotLabel: 'Client Review Slot 02',
    focusArea: 'SEO & Local Visibility',
  },
  {
    slotLabel: 'Client Review Slot 03',
    focusArea: 'Google & Meta Advertising',
  },
];

export default function HomePage() {
  usePageSEO({
    title: 'Digital Marketing Agency in Noida | We Grow Your Business',
    description:
      'Dashy Digital Marketing Agency in Sector 63, Noida offers digital marketing, website development, SEO, social media marketing, Google Ads, Meta Ads, and Google Business Profile optimization.',
    path: '/',
  });

  const [activeCategory, setActiveCategory] = useState('All');
  const shouldReduceMotion = useReducedMotion();

  const filteredProjects =
    activeCategory === 'All'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <>
      {/* B. Hero Section */}
      <section className="relative overflow-hidden hero-gradient bg-grid-lavender pt-12 pb-20 sm:pt-16 sm:pb-28 lg:pt-20 lg:pb-32">
        {/* Decorative background accents */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[#24117F]/8 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-[#F1EEFF] blur-2xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Hero Copy */}
            <div className="lg:col-span-6 space-y-7">
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#DCD6FA] bg-white/90 px-4 py-1.5 text-xs font-semibold text-[#24117F] shadow-sm"
              >
                <span className="h-2 w-2 rounded-full bg-[#24117F]" />
                <span>{BRAND.supportingTagline}</span>
                <span className="text-[#9E96CC]">•</span>
                <span className="text-[#56566A]">Sector 63, Noida</span>
              </motion.div>

              <motion.h1
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.06 }}
                className="font-display text-4xl font-extrabold tracking-tight text-[#17143D] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
              >
                WE GROW YOUR{' '}
                <span className="relative inline-block text-[#24117F]">
                  BUSINESS
                  <svg
                    viewBox="0 0 260 14"
                    className="absolute -bottom-2 left-0 w-full h-3 text-[#24117F]/25"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M3 10.5C75 3.5 185 3.5 257 10.5"
                      stroke="currentColor"
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </motion.h1>

              <motion.p
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.12 }}
                className="max-w-xl text-base leading-relaxed text-[#56566A] sm:text-lg"
              >
                Transform your digital presence into measurable business growth with smart
                marketing strategies and creative digital solutions.
              </motion.p>

              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.18 }}
                className="flex flex-wrap items-center gap-4 pt-1"
              >
                <Link
                  to="/contact?intent=consultation"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#24117F] px-7 py-4 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(36,17,127,0.28)] transition-all duration-200 hover:bg-[#17143D] hover:-translate-y-0.5"
                >
                  <span>Get Free Consultation</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href="#services"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#D4CCF7] bg-white px-7 py-4 text-sm font-semibold text-[#17143D] shadow-sm transition-all duration-200 hover:border-[#24117F] hover:bg-[#F8F6FF]"
                >
                  <span>Explore Our Services</span>
                </a>
              </motion.div>

              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.55, delay: 0.26 }}
                className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs font-medium text-[#56566A]"
              >
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#24117F]" aria-hidden="true" />
                  Website & SEO Solutions
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#24117F]" aria-hidden="true" />
                  Google & Meta Ads
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#24117F]" aria-hidden="true" />
                  Social & Local Visibility
                </span>
              </motion.div>
            </div>

            {/* Hero Visual */}
            <div className="lg:col-span-6 relative">
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.12 }}
                className="relative mx-auto max-w-xl"
              >
                {/* Geometric backdrop card */}
                <div
                  aria-hidden="true"
                  className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-[#24117F]/15 via-[#F1EEFF] to-transparent -rotate-2"
                />
                <div className="relative overflow-hidden rounded-[1.75rem] border border-[#E5E0FF] bg-white shadow-[0_24px_60px_rgba(23,20,61,0.12)]">
                  <img
                    src="/images/hero-agency.jpg"
                    alt="Dashy Digital Marketing Agency modern digital strategy workspace"
                    className="aspect-[4/3] w-full object-cover"
                    loading="eager"
                  />
                  <div className="border-t border-[#F1EEFF] bg-white/95 px-6 py-4 flex items-center justify-between gap-4">
                    <div>
                      <p className="font-display text-sm font-bold text-[#17143D]">
                        {BRAND.name}
                      </p>
                      <p className="text-xs text-[#56566A]">
                        Digital Growth Partner • Noida, India
                      </p>
                    </div>
                    <Link
                      to="/services"
                      className="shrink-0 rounded-lg bg-[#F1EEFF] px-3.5 py-2 text-xs font-semibold text-[#24117F] hover:bg-[#24117F] hover:text-white transition-colors"
                    >
                      7 Core Services
                    </Link>
                  </div>
                </div>

                {/* Subtle floating elements */}
                <motion.div
                  animate={shouldReduceMotion ? undefined : { y: [0, -7, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="hidden sm:flex absolute -left-6 top-8 items-center gap-3 rounded-2xl border border-[#E5E0FF] bg-white/95 px-4 py-3 shadow-[0_14px_30px_rgba(23,20,61,0.1)] backdrop-blur-sm"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F1EEFF] text-[#24117F]">
                    <Target className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-bold text-[#17143D]">Focused Growth</p>
                    <p className="text-[11px] text-[#56566A]">Search, Social & Ads</p>
                  </div>
                </motion.div>

                <motion.div
                  animate={shouldReduceMotion ? undefined : { y: [0, 7, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
                  className="hidden sm:flex absolute -right-4 bottom-20 items-center gap-3 rounded-2xl bg-[#17143D] px-4 py-3 text-white shadow-[0_14px_30px_rgba(23,20,61,0.22)]"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#24117F] text-[#E8E2FF]">
                    <BarChart3 className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-bold">Smart Strategies</p>
                    <p className="text-[11px] text-[#C8BFFF]">Real Business Results</p>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Subtle curved bottom divider */}
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 overflow-hidden leading-none">
          <svg
            viewBox="0 0 1440 56"
            className="w-full h-8 sm:h-12 text-white"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              fill="currentColor"
              d="M0,24 C360,64 1080,-8 1440,32 L1440,56 L0,56 Z"
            />
          </svg>
        </div>
      </section>

      {/* C. Trust / Value Section */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full bg-[#F1EEFF] px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#24117F]">
              Our Commitment
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold text-[#17143D] sm:text-4xl">
              Your Growth Is Our Priority
            </h2>
            <p className="mt-3 text-base text-[#56566A]">
              We partner with ambitious businesses to build credible online visibility and steady,
              sustainable lead pipelines.
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TRUST_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.title} delay={idx * 0.06}>
                  <div className="h-full rounded-2xl border border-[#ECE8FF] bg-[#F8F6FF]/70 p-6 transition-all duration-300 hover:border-[#24117F]/35 hover:bg-white hover:shadow-[0_14px_35px_rgba(36,17,127,0.08)]">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#24117F] text-white shadow-sm">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-display text-lg font-bold text-[#17143D]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#56566A]">
                      {pillar.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* D. Services Section */}
      <section id="services" className="relative bg-[#F8F6FF] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <span className="inline-block rounded-full bg-white px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#24117F] border border-[#E5E0FF]">
                Our Core Services
              </span>
              <h2 className="mt-4 font-display text-3xl font-extrabold text-[#17143D] sm:text-4xl">
                Everything Your Business Needs to Grow
              </h2>
              <p className="mt-3 text-base text-[#56566A]">
                Integrated digital marketing, modern web engineering, and targeted advertising under
                one roof.
              </p>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 self-start rounded-xl border border-[#D4CCF7] bg-white px-5 py-3 text-sm font-semibold text-[#24117F] hover:bg-[#24117F] hover:text-white transition-colors"
            >
              <span>View Full Service Details</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service, index) => (
              <Reveal
                key={service.id}
                delay={index * 0.04}
                className={index === 6 ? 'md:col-span-2 lg:col-span-1' : ''}
              >
                <article className="group flex h-full flex-col justify-between rounded-2xl border border-[#E8E3FF] bg-white p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#24117F]/45 hover:shadow-[0_18px_40px_rgba(36,17,127,0.1)]">
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="flex h-13 w-13 items-center justify-center rounded-2xl bg-[#F1EEFF] text-[#24117F] transition-colors duration-300 group-hover:bg-[#24117F] group-hover:text-white">
                        <ServiceIcon name={service.iconName} className="h-6 w-6" />
                      </span>
                      <span className="rounded-full bg-[#F8F6FF] px-3 py-1 text-[11px] font-semibold text-[#56566A] border border-[#ECE8FF]">
                        {service.accentTag}
                      </span>
                    </div>

                    <h3 className="mt-6 font-display text-xl font-bold text-[#17143D] group-hover:text-[#24117F] transition-colors">
                      {service.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#56566A]">
                      {service.summary}
                    </p>

                    <ul className="mt-4 space-y-2 border-t border-[#F1EEFF] pt-4">
                      {service.shortPoints.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2 text-xs font-medium text-[#20202A]"
                        >
                          <CheckCircle2
                            className="h-4 w-4 shrink-0 text-[#24117F] mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-2">
                    <Link
                      to={`/services#${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#24117F] group-hover:gap-2.5 transition-all"
                    >
                      <span>Learn More</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* E. Why Choose Us */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <Reveal className="lg:col-span-5 space-y-6">
              <span className="inline-block rounded-full bg-[#F1EEFF] px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#24117F]">
                The Dashy Advantage
              </span>
              <h2 className="font-display text-3xl font-extrabold text-[#17143D] sm:text-4xl">
                Why Businesses Choose Dashy Digital
              </h2>
              <p className="text-base leading-relaxed text-[#56566A]">
                We combine practical marketing experience with modern design and disciplined
                execution so your digital channels work together as a reliable growth engine.
              </p>

              <div className="overflow-hidden rounded-2xl border border-[#ECE8FF] shadow-sm">
                <img
                  src="/images/about-studio.jpg"
                  alt="Modern digital marketing agency collaboration room"
                  className="aspect-[16/10] w-full object-cover"
                  loading="lazy"
                />
              </div>

              <div className="pt-1">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#24117F] hover:text-[#17143D] transition-colors"
                >
                  <span>Learn more about our agency</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            <div className="lg:col-span-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {WHY_CHOOSE_US.map((feature, idx) => {
                const Icon = feature.icon;
                return (
                  <Reveal key={feature.title} delay={idx * 0.05}>
                    <div className="h-full rounded-2xl border border-[#ECE8FF] bg-white p-6 shadow-[0_6px_24px_rgba(23,20,61,0.03)] transition-all duration-300 hover:border-[#24117F]/35 hover:shadow-[0_14px_30px_rgba(36,17,127,0.08)]">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F1EEFF] text-[#24117F]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="mt-4 font-display text-base font-bold text-[#17143D]">
                        {feature.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#56566A]">
                        {feature.description}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* F. Our Work / Portfolio */}
      <section className="bg-[#F8F6FF] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <span className="inline-block rounded-full bg-white px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#24117F] border border-[#E5E0FF]">
                Our Work & Concepts
              </span>
              <h2 className="mt-4 font-display text-3xl font-extrabold text-[#17143D] sm:text-4xl">
                Sample Blueprints & Demo Projects
              </h2>
              <p className="mt-3 text-base text-[#56566A]">
                Explore representative demo concepts illustrating our approach to web architecture,
                SEO, social media, and paid campaigns. Verified client case studies will be added as
                engagements publish.
              </p>
            </div>
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 self-start rounded-xl bg-[#24117F] px-5 py-3 text-sm font-semibold text-white hover:bg-[#17143D] transition-colors"
            >
              <span>View All Projects</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>

          {/* Category Filters */}
          <div
            className="mt-8 flex flex-wrap gap-2.5"
            role="group"
            aria-label="Filter projects by category"
          >
            {PORTFOLIO_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-5 py-2 text-sm font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#24117F] text-white shadow-sm'
                      : 'bg-white text-[#20202A] border border-[#E5E0FF] hover:border-[#24117F] hover:text-[#24117F]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2">
            {filteredProjects.map((project, idx) => (
              <Reveal key={project.slug} delay={idx * 0.05}>
                <article className="group overflow-hidden rounded-2xl border border-[#E8E3FF] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_45px_rgba(36,17,127,0.1)]">
                  <div className="relative overflow-hidden bg-[#F1EEFF]">
                    <img
                      src={project.image}
                      alt={`${project.title} visual preview`}
                      className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                      <span className="rounded-full bg-[#17143D]/90 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                        {project.category}
                      </span>
                      <span className="rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-[#24117F] border border-[#E5E0FF] backdrop-blur-sm">
                        {project.badge}
                      </span>
                    </div>
                  </div>
                  <div className="p-7">
                    <h3 className="font-display text-xl font-bold text-[#17143D] group-hover:text-[#24117F] transition-colors">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#56566A]">
                      {project.shortDescription}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.serviceTags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg bg-[#F1EEFF] px-2.5 py-1 text-xs font-semibold text-[#24117F]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="mt-6 border-t border-[#F1EEFF] pt-4">
                      <Link
                        to={`/portfolio/${project.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#24117F] hover:gap-2.5 transition-all"
                      >
                        <span>Inspect Project Blueprint</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* G. Our Process */}
      <section className="relative overflow-hidden bg-[#17143D] bg-dots-navy py-20 sm:py-24 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full border border-white/15 bg-white/10 px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#C8BFFF]">
              How We Work
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold text-white sm:text-4xl">
              Our 4-Step Growth Process
            </h2>
            <p className="mt-3 text-base text-[#D7D2F2]">
              A structured, transparent workflow designed to turn strategy into repeatable
              execution.
            </p>
          </Reveal>

          <div className="relative mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 0.08}>
                  <div className="relative h-full rounded-2xl border border-white/12 bg-white/[0.04] p-7 backdrop-blur-sm transition-colors hover:border-[#C8BFFF]/40 hover:bg-white/[0.08]">
                    <div className="flex items-center justify-between">
                      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#24117F] text-white shadow-md">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </span>
                      <span className="font-display text-3xl font-extrabold text-white/20">
                        {item.step}
                      </span>
                    </div>
                    <h3 className="mt-6 font-display text-xl font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#D7D2F2]">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* H. Testimonials (Authentic Review-Ready Layout) */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full bg-[#F1EEFF] px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#24117F]">
              Client Feedback
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold text-[#17143D] sm:text-4xl">
              Verified Client Reviews
            </h2>
            <p className="mt-3 text-base text-[#56566A]">
              We publish only authentic, verified reviews from businesses we work with. As client
              feedback is submitted, verified reviews will appear below.
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {REVIEW_SLOTS.map((slot, idx) => (
              <Reveal key={slot.slotLabel} delay={idx * 0.06}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-dashed border-[#D4CCF7] bg-[#F8F6FF]/65 p-7">
                  <div>
                    <div className="flex items-center justify-between">
                      <Quote className="h-7 w-7 text-[#24117F]/30" aria-hidden="true" />
                      <div className="flex items-center gap-1 text-[#D4CCF7]" aria-hidden="true">
                        {[...Array(5)].map((_, starIdx) => (
                          <Star key={starIdx} className="h-4 w-4" />
                        ))}
                      </div>
                    </div>
                    <p className="mt-5 text-sm leading-relaxed text-[#56566A]">
                      Verified client testimonial space reserved for{' '}
                      <span className="font-semibold text-[#17143D]">{slot.focusArea}</span>{' '}
                      feedback. No fabricated quotes are displayed here.
                    </p>
                  </div>
                  <div className="mt-6 border-t border-[#E5E0FF] pt-4 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#24117F]">
                        {slot.slotLabel}
                      </p>
                      <p className="text-xs text-[#56566A]">Awaiting verified review</p>
                    </div>
                    <Link
                      to="/contact"
                      className="text-xs font-semibold text-[#24117F] hover:underline"
                    >
                      Share Feedback →
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* I. Final CTA */}
      <section className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#24117F] via-[#20126B] to-[#17143D] px-6 py-14 text-center text-white shadow-[0_24px_60px_rgba(23,20,61,0.24)] sm:px-12 sm:py-18">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-white/10 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-[#C8BFFF]/15 blur-3xl"
              />

              <div className="relative mx-auto max-w-2xl space-y-6">
                <span className="inline-block rounded-full border border-white/20 bg-white/10 px-4 py-1 text-xs font-semibold tracking-wide text-[#E8E2FF]">
                  {BRAND.tagline} • {BRAND.supportingTagline}
                </span>
                <h2 className="font-display text-3xl font-extrabold sm:text-4xl lg:text-5xl">
                  Ready to Grow Your Business?
                </h2>
                <p className="text-base text-[#E2DCF9] sm:text-lg">
                  Let&apos;s build a stronger digital presence for your business.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
                  <a
                    href={BRAND.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-7 py-4 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Talk to Our Team</span>
                  </a>
                  <Link
                    to="/contact?intent=consultation"
                    className="inline-flex items-center gap-2 rounded-xl bg-white px-7 py-4 text-sm font-semibold text-[#24117F] shadow-lg transition-all hover:bg-[#F1EEFF] hover:-translate-y-0.5"
                  >
                    <span>Get a Free Consultation</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
