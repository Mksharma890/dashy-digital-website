import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Info } from 'lucide-react';
import { PORTFOLIO_PROJECTS } from '../data/portfolio';
import Reveal from '../components/Reveal';
import { usePageSEO } from '../hooks/usePageSEO';

export default function PortfolioDetailPage() {
  const { slug } = useParams();
  const project = PORTFOLIO_PROJECTS.find((p) => p.slug === slug);

  usePageSEO({
    title: project ? `${project.title} | Portfolio` : 'Project Not Found | Portfolio',
    description: project
      ? project.shortDescription
      : 'Explore Dashy Digital Marketing Agency sample project blueprints.',
    path: project ? `/portfolio/${project.slug}` : '/portfolio',
  });

  if (!project) {
    return (
      <section className="py-24 text-center px-4">
        <div className="mx-auto max-w-lg space-y-5">
          <h1 className="font-display text-3xl font-extrabold text-[#17143D]">
            Project Not Found
          </h1>
          <p className="text-sm text-[#56566A]">
            The requested portfolio blueprint could not be found. Explore our available projects
            below.
          </p>
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 rounded-xl bg-[#24117F] px-6 py-3 text-sm font-semibold text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Portfolio</span>
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-white pt-10 pb-20 sm:pt-14 sm:pb-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/portfolio"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#24117F] hover:text-[#17143D] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to All Projects</span>
        </Link>

        <Reveal className="mt-6 space-y-5">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full bg-[#17143D] px-3.5 py-1 text-xs font-semibold text-white">
              {project.category}
            </span>
            <span className="rounded-full bg-[#F1EEFF] px-3.5 py-1 text-xs font-semibold text-[#24117F]">
              {project.badge}
            </span>
          </div>

          <h1 className="font-display text-3xl font-extrabold text-[#17143D] sm:text-4xl lg:text-5xl">
            {project.title}
          </h1>
          <p className="text-base leading-relaxed text-[#56566A] sm:text-lg">
            {project.shortDescription}
          </p>
        </Reveal>

        <Reveal delay={0.08} className="mt-8">
          <div className="overflow-hidden rounded-[1.75rem] border border-[#E5E0FF] bg-[#F8F6FF] shadow-sm">
            <img
              src={project.image}
              alt={`${project.title} visual showcase`}
              className="aspect-[16/9] w-full object-cover"
            />
          </div>
        </Reveal>

        <div className="mt-8 rounded-xl border border-[#E5E0FF] bg-[#F8F6FF] px-5 py-3.5 flex items-start gap-3 text-xs text-[#56566A]">
          <Info className="h-4 w-4 shrink-0 text-[#24117F] mt-0.5" aria-hidden="true" />
          <span>
            This entry is a <strong>demonstration blueprint</strong> created by Dashy Digital to
            illustrate project structure and deliverables. No fabricated client names or campaign
            statistics are shown.
          </span>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          <Reveal className="rounded-2xl border border-[#E8E3FF] bg-white p-7">
            <h2 className="font-display text-xl font-bold text-[#17143D]">Project Overview</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#56566A]">{project.overview}</p>

            <h3 className="mt-6 font-display text-base font-bold text-[#17143D]">
              Strategic Objectives
            </h3>
            <ul className="mt-3 space-y-2.5">
              {project.objectives.map((obj) => (
                <li key={obj} className="flex items-start gap-2.5 text-sm text-[#20202A]">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#24117F] mt-0.5" aria-hidden="true" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.06} className="space-y-6">
            <div className="rounded-2xl border border-[#E8E3FF] bg-[#F8F6FF]/70 p-7">
              <h2 className="font-display text-xl font-bold text-[#17143D]">Key Deliverables</h2>
              <ul className="mt-4 space-y-2.5">
                {project.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#20202A]">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#24117F] mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#E8E3FF] bg-white p-7">
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#24117F]">
                Service & Technology Tags
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.serviceTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg bg-[#F1EEFF] px-3 py-1.5 text-xs font-semibold text-[#24117F]"
                  >
                    {tag}
                  </span>
                ))}
                {project.techTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-[#E5E0FF] bg-[#F8F6FF] px-3 py-1.5 text-xs font-medium text-[#56566A]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-12 rounded-2xl bg-[#17143D] p-8 sm:p-10 text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div>
            <h2 className="font-display text-2xl font-bold">
              Interested in a similar solution for your business?
            </h2>
            <p className="mt-2 text-sm text-[#D7D2F2]">
              Talk with Dashy Digital Marketing Agency to customize this approach for your goals.
            </p>
          </div>
          <Link
            to="/contact?intent=consultation"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-[#24117F] hover:bg-[#F1EEFF] transition-colors"
          >
            <span>Get a Free Consultation</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
