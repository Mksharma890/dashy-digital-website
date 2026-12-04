import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Info } from 'lucide-react';
import { PORTFOLIO_CATEGORIES, PORTFOLIO_PROJECTS } from '../data/portfolio';
import Reveal from '../components/Reveal';
import { usePageSEO } from '../hooks/usePageSEO';

export default function PortfolioPage() {
  usePageSEO({
    title: 'Our Work & Demo Portfolio | Website Design, SEO & Paid Ads',
    description:
      'Browse Dashy Digital sample blueprints and demo concepts across Website Design, SEO, Social Media Marketing, and Paid Advertising.',
    path: '/portfolio',
  });

  const [selectedCategory, setSelectedCategory] = useState('All');

  const projects =
    selectedCategory === 'All'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <>
      <section className="bg-gradient-to-b from-[#F8F6FF] to-white pt-14 pb-12 sm:pt-20 sm:pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl space-y-4">
            <span className="inline-block rounded-full bg-[#F1EEFF] px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#24117F]">
              Our Work
            </span>
            <h1 className="font-display text-4xl font-extrabold tracking-tight text-[#17143D] sm:text-5xl">
              Portfolio & Strategy Blueprints
            </h1>
            <p className="text-base leading-relaxed text-[#56566A] sm:text-lg">
              Explore our demo concepts across website engineering, local SEO, social media systems,
              and paid lead acquisition.
            </p>
            <div className="inline-flex items-start gap-2.5 rounded-xl border border-[#E5E0FF] bg-white px-4 py-3 text-xs text-[#56566A]">
              <Info className="h-4 w-4 shrink-0 text-[#24117F] mt-0.5" aria-hidden="true" />
              <span>
                The projects below are clearly labeled <strong>Demo Projects</strong> illustrating
                our capabilities until verified client case studies are published.
              </span>
            </div>
          </Reveal>

          <div
            className="mt-8 flex flex-wrap gap-2.5"
            role="group"
            aria-label="Filter portfolio projects"
          >
            {PORTFOLIO_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-5 py-2 text-sm font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-[#24117F] text-white shadow-sm'
                      : 'bg-white text-[#20202A] border border-[#E5E0FF] hover:border-[#24117F] hover:text-[#24117F]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="pb-20 pt-4 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {projects.map((project, idx) => (
              <Reveal key={project.slug} delay={idx * 0.05}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E8E3FF] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_45px_rgba(36,17,127,0.1)]">
                  <div className="relative overflow-hidden bg-[#F1EEFF]">
                    <img
                      src={project.image}
                      alt={`${project.title} preview`}
                      className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                      <span className="rounded-full bg-[#17143D]/90 px-3 py-1 text-xs font-semibold text-white">
                        {project.category}
                      </span>
                      <span className="rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-[#24117F] border border-[#E5E0FF]">
                        {project.badge}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-7">
                    <div>
                      <h2 className="font-display text-2xl font-bold text-[#17143D] group-hover:text-[#24117F] transition-colors">
                        {project.title}
                      </h2>
                      <p className="mt-3 text-sm leading-relaxed text-[#56566A]">
                        {project.shortDescription}
                      </p>

                      <div className="mt-5 space-y-2">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#56566A]">
                          Services & Technologies
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {project.serviceTags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-lg bg-[#F1EEFF] px-2.5 py-1 text-xs font-semibold text-[#24117F]"
                            >
                              {tag}
                            </span>
                          ))}
                          {project.techTags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-lg border border-[#E5E0FF] bg-[#F8F6FF] px-2.5 py-1 text-xs font-medium text-[#56566A]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 border-t border-[#F1EEFF] pt-4 flex items-center justify-between">
                      <Link
                        to={`/portfolio/${project.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#24117F] hover:gap-2.5 transition-all"
                      >
                        <span>View Project Details</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                      <Link
                        to="/contact?intent=consultation"
                        className="text-xs font-semibold text-[#56566A] hover:text-[#24117F]"
                      >
                        Request Similar →
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
