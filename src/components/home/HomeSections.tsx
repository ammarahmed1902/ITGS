import type { ReactNode } from 'react';
import {
  ArrowRight, ChevronDown, CircleGauge, Code2, Compass, LayoutTemplate, Layers3, Search,
  ShoppingBag, Smartphone, Target, UsersRound, type LucideIcon,
} from 'lucide-react';
import type { BlogPost } from '../../domain/entities/BlogPost';
import { homeFaqs } from '../../lib/homeFaqs';
import { pathForPage, servicePath, trackSiteEvent } from '../../lib/siteNavigation';
import { SERVICE_CARD_CATALOG } from '../service-cards/serviceCards';

/*
 * Homepage sections below the hero.
 * Visual language: white / light-grey surfaces, 1px borders, 6px radius, one blue accent.
 * Every card is a single link; every section ends with an action.
 */

type Navigate = { setActivePage: (page: string) => void };

const linkClass = 'group inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold text-electric hover:underline underline-offset-4';
const arrowClass = 'shrink-0 motion-safe:transition-transform motion-safe:duration-200 group-hover:translate-x-1';

function SectionHeader({ id, eyebrow, title, intro, action }: { id: string; eyebrow: string; title: string; intro?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
      <div className="max-w-2xl">
        <span className="eyebrow">{eyebrow}</span>
        <h2 id={id} className="text-[clamp(2rem,3.6vw,3rem)] leading-[1.1]">{title}</h2>
        {intro && <p className="mt-4 text-base leading-7 md:text-lg md:leading-8">{intro}</p>}
      </div>
      {action}
    </div>
  );
}

function PageLink({ page, setActivePage, event, className = linkClass, children }: Navigate & { page: string; event: string; className?: string; children: ReactNode }) {
  return (
    <a
      href={pathForPage(page)}
      onClick={(e) => { e.preventDefault(); trackSiteEvent(event, { location: 'homepage' }); setActivePage(page); }}
      className={className}
    >
      {children}
    </a>
  );
}

/* ---------- 1. Services ---------- */

const serviceGroups = [
  { title: 'Build', summary: 'Websites, apps and interfaces.', ids: ['web-development', 'mobile-development', 'ui-ux-design'] },
  { title: 'Grow', summary: 'Be found, convert and learn.', ids: ['digital-marketing', 'seo', 'lead-generation'] },
  { title: 'Commerce & operations', summary: 'Sell, present and keep things running.', ids: ['e-commerce', 'graphic-design', 'virtual-assistance'] },
] as const;

export function ServicesSection({ setActivePage }: Navigate) {
  return (
    <section id="services" className="section-space scroll-mt-28 bg-white" aria-labelledby="services-title">
      <div className="site-container">
        <SectionHeader
          id="services-title"
          eyebrow="Services"
          title="Nine services. One connected team."
          intro="Choose the area you need. Every service links to its own page with deliverables and process."
          action={<PageLink page="Services" setActivePage={setActivePage} event="services_hub_click">View all services <ArrowRight size={17} className={arrowClass} aria-hidden="true" /></PageLink>}
        />
        <div className="mt-12 grid gap-10 lg:grid-cols-3 lg:gap-8">
          {serviceGroups.map((group) => (
            <div key={group.title}>
              <div className="border-b-2 border-ink pb-3">
                <h3 className="text-xl">{group.title}</h3>
                <p className="mt-1 text-sm">{group.summary}</p>
              </div>
              <ul className="divide-y divide-border">
                {group.ids.map((id) => {
                  const { title, description, icon: Icon } = SERVICE_CARD_CATALOG[id];
                  return (
                    <li key={id}>
                      <a
                        href={servicePath(id)}
                        onClick={(e) => { e.preventDefault(); trackSiteEvent('service_page_click', { service: id, location: 'homepage_services' }); setActivePage(`Service:${id}`); }}
                        className="group -mx-3 flex gap-4 rounded-md px-3 py-5 motion-safe:transition-colors hover:bg-[#f2f6fc] focus-visible:bg-[#f2f6fc]"
                      >
                        <span className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-md border border-border bg-white text-electric"><Icon size={20} strokeWidth={1.8} aria-hidden="true" /></span>
                        <span className="min-w-0">
                          <span className="block text-[17px] font-semibold leading-6 tracking-[-.01em] text-ink">{title}</span>
                          <span className="mt-1 line-clamp-3 block text-sm leading-6">{description}</span>
                          <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-electric">Learn more <ArrowRight size={15} className={arrowClass} aria-hidden="true" /></span>
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 2. Solutions (start from the goal) ---------- */

const solutions: { title: string; copy: string; id: string; icon: LucideIcon }[] = [
  { title: 'Launch a digital product', copy: 'Move from a defined opportunity to a usable web or mobile product.', id: 'launch-digital-product', icon: Code2 },
  { title: 'Modernize an existing product', copy: 'Clarify user journeys and improve an existing website or application.', id: 'modernize-product', icon: LayoutTemplate },
  { title: 'Improve organic visibility', copy: 'Strengthen technical foundations, intent-led architecture and useful discovery paths.', id: 'improve-organic-visibility', icon: Search },
  { title: 'Generate qualified demand', copy: 'Connect audience, acquisition, conversion and qualification around useful opportunities.', id: 'generate-qualified-demand', icon: Target },
  { title: 'Strengthen online commerce', copy: 'Connect storefront experience, marketplace needs and day-to-day operations.', id: 'strengthen-online-commerce', icon: ShoppingBag },
  { title: 'Improve digital operations', copy: 'Clarify recurring work and decide what should be delegated, improved or automated.', id: 'improve-digital-operations', icon: Smartphone },
];

export function SolutionsSection({ setActivePage }: Navigate) {
  return (
    <section id="solutions" className="section-space scroll-mt-28 bg-[#f4f6f8]" aria-labelledby="solutions-title">
      <div className="site-container">
        <SectionHeader
          id="solutions-title"
          eyebrow="Solutions"
          title="What are you trying to achieve?"
          intro="Start with the outcome. We connect it to the right capability."
          action={<PageLink page="Solutions" setActivePage={setActivePage} event="solutions_hub_click">View all solutions <ArrowRight size={17} className={arrowClass} aria-hidden="true" /></PageLink>}
        />
        <ul className="mt-12 grid gap-px overflow-hidden rounded-md border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
          {solutions.map(({ title, copy, id, icon: Icon }) => (
            <li key={id} className="bg-white">
              <a
                href={`${pathForPage('Solutions')}#${id}`}
                onClick={(e) => { e.preventDefault(); trackSiteEvent('solution_path_click', { solution: id }); setActivePage('Solutions'); }}
                className="group flex h-full min-h-[14rem] flex-col p-6 motion-safe:transition-colors hover:bg-[#f2f6fc] focus-visible:bg-[#f2f6fc] md:p-8"
              >
                <Icon size={26} strokeWidth={1.6} className="text-electric" aria-hidden="true" />
                <h3 className="mt-6 text-xl leading-7">{title}</h3>
                <p className="mt-2 text-sm leading-6">{copy}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-electric">Explore solution <ArrowRight size={15} className={arrowClass} aria-hidden="true" /></span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- 3. How we work ---------- */

const steps = [
  { title: 'Discover', copy: 'Clarify the business goal, audience, requirements, existing systems and constraints.' },
  { title: 'Define', copy: 'Turn the evidence into a focused scope, roadmap, architecture and measures.' },
  { title: 'Deliver', copy: 'Coordinate design, development, implementation, quality checks and launch.' },
  { title: 'Improve', copy: 'Use analytics, search insight and product feedback to guide the next iteration.' },
];

export function ProcessSection({ setActivePage }: Navigate) {
  return (
    <section id="how-we-work" className="section-space scroll-mt-28 bg-white" aria-labelledby="process-title">
      <div className="site-container">
        <SectionHeader
          id="process-title"
          eyebrow="How we work"
          title="A clear path from question to continuous improvement."
          action={<PageLink page="Contact" setActivePage={setActivePage} event="contact_cta_click_process">Discuss your project <ArrowRight size={17} className={arrowClass} aria-hidden="true" /></PageLink>}
        />
        <ol className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-0">
          {steps.map(({ title, copy }, index) => (
            <li key={title} className="relative border-t-2 border-ink pt-5 lg:pr-8 lg:[&:not(:first-child)]:pl-8 lg:[&:not(:first-child)]:border-l lg:[&:not(:first-child)]:border-l-border">
              <span className="text-sm font-semibold tabular-nums text-electric">{String(index + 1).padStart(2, '0')}</span>
              <h3 className="mt-3 text-2xl">{title}</h3>
              <p className="mt-3 text-sm leading-6">{copy}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- 4. Why ITGS ---------- */

const principles: { title: string; copy: string; icon: LucideIcon }[] = [
  { title: 'One accountable team', copy: 'Strategy, design, development and growth share the same context and priorities.', icon: UsersRound },
  { title: 'Strategy before execution', copy: 'Clarify the problem, audience, scope and success criteria before implementation begins.', icon: Compass },
  { title: 'Decisions tied to an objective', copy: 'Technical and marketing choices are discussed in relation to the agreed business goal.', icon: Target },
  { title: 'Built to keep improving', copy: 'Design and delivery leave room for evidence, maintenance and the next useful iteration.', icon: CircleGauge },
];

export function PrinciplesSection() {
  return (
    <section id="why-itgs" className="section-space scroll-mt-28 bg-[#f4f6f8]" aria-labelledby="why-itgs-title">
      <div className="site-container">
        <SectionHeader id="why-itgs-title" eyebrow="Why ITGS" title="A clearer way to coordinate digital work." intro="Shared context keeps strategy, design, delivery and improvement moving toward the same objective." />
        <ul className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map(({ title, copy, icon: Icon }) => (
            <li key={title}>
              <Icon size={28} strokeWidth={1.6} className="text-electric" aria-hidden="true" />
              <h3 className="mt-5 text-lg leading-7">{title}</h3>
              <p className="mt-2 text-sm leading-6">{copy}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- 5. Work (internal concepts, honestly labelled) ---------- */

const concepts: { label: string; title: string; copy: string; service: string; icon: LucideIcon }[] = [
  { label: 'Web development', title: 'A clearer customer portal', copy: 'Project navigation, files, updates and delivery status organized into one focused workspace.', service: 'web-development', icon: Layers3 },
  { label: 'Mobile app development', title: 'A simpler booking journey', copy: 'A connected mobile flow for selecting a service, reviewing details and confirming a booking.', service: 'mobile-development', icon: Smartphone },
  { label: 'UI/UX design', title: 'From flow to finished interface', copy: 'A user flow, wireframe and interface that make the design decisions easy to follow.', service: 'ui-ux-design', icon: LayoutTemplate },
];

export function WorkSection({ setActivePage }: Navigate) {
  return (
    <section id="work" className="section-space scroll-mt-28 bg-white" aria-labelledby="work-title">
      <div className="site-container">
        <SectionHeader
          id="work-title"
          eyebrow="Our work"
          title="See how we frame and communicate the work."
          intro="Self-initiated concepts. Not client work. No performance claims."
          action={<PageLink page="Work" setActivePage={setActivePage} event="work_hub_click">View all work <ArrowRight size={17} className={arrowClass} aria-hidden="true" /></PageLink>}
        />
        <ul className="mt-12 grid gap-6 lg:grid-cols-3">
          {concepts.map(({ label, title, copy, service, icon: Icon }) => (
            <li key={title}>
              <a
                href={servicePath(service)}
                onClick={(e) => { e.preventDefault(); trackSiteEvent('internal_concept_click', { service }); setActivePage(`Service:${service}`); }}
                className="group flex h-full flex-col rounded-md border border-border bg-white p-6 motion-safe:transition-colors hover:border-electric md:p-8"
              >
                <span className="flex size-12 items-center justify-center rounded-md bg-[#eaf1ff] text-electric"><Icon size={24} strokeWidth={1.7} aria-hidden="true" /></span>
                <span className="mt-6 text-xs font-semibold uppercase tracking-[.12em] text-electric">{label}</span>
                <h3 className="mt-2 text-xl leading-7">{title}</h3>
                <p className="mt-3 text-sm leading-6">{copy}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-electric">Explore {label.toLowerCase()} <ArrowRight size={15} className={arrowClass} aria-hidden="true" /></span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- 6. Insights (only when approved articles exist) ---------- */

export function InsightsSection({ posts, loading, setActivePage }: { posts: BlogPost[]; loading: boolean } & Navigate) {
  const published = posts.filter((post) => post.status === 'Published' && post.approved).slice(0, 3);
  if (!loading && published.length === 0) return null;
  return (
    <section id="insights" className="section-space scroll-mt-28 bg-[#f4f6f8]" aria-labelledby="insights-title">
      <div className="site-container">
        <SectionHeader
          id="insights-title"
          eyebrow="Insights"
          title="Useful thinking for the next decision."
          action={<PageLink page="Blog" setActivePage={setActivePage} event="insights_hub_click">Browse all insights <ArrowRight size={17} className={arrowClass} aria-hidden="true" /></PageLink>}
        />
        <ul className="mt-12 grid gap-6 lg:grid-cols-3">
          {(loading ? [] : published).map((post) => (
            <li key={post.id}>
              <a href={`/insights/${post.slug}/`} className="group flex h-full flex-col rounded-md border border-border bg-white p-6 motion-safe:transition-colors hover:border-electric md:p-8">
                <span className="text-xs font-semibold uppercase tracking-[.12em] text-electric">{post.category}</span>
                <h3 className="mt-3 text-xl leading-7">{post.title}</h3>
                <p className="mt-3 line-clamp-3 text-sm leading-6">{post.excerpt || post.content}</p>
                <span className="mt-auto flex items-center justify-between pt-6 text-xs"><span>{post.date} · {post.readTime}</span><span className="inline-flex items-center gap-1.5 text-sm font-semibold text-electric">Read <ArrowRight size={15} className={arrowClass} aria-hidden="true" /></span></span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- 7. FAQ ---------- */

export function FaqSection({ setActivePage }: Navigate) {
  return (
    <section id="faq" className="section-space scroll-mt-28 bg-white" aria-labelledby="faq-title">
      <div className="site-container grid gap-10 lg:grid-cols-[.7fr_1.3fr] lg:gap-20">
        <div>
          <span className="eyebrow">FAQ</span>
          <h2 id="faq-title" className="text-[clamp(2rem,3.6vw,3rem)] leading-[1.1]">Before we start.</h2>
          <p className="mt-4 max-w-sm text-base leading-7">Clear expectations begin with the questions that shape scope and fit.</p>
          <PageLink page="Contact" setActivePage={setActivePage} event="contact_cta_click_faq" className={`${linkClass} mt-4`}>Ask us something else <ArrowRight size={17} className={arrowClass} aria-hidden="true" /></PageLink>
        </div>
        <div className="border-t border-border">
          {homeFaqs.map(({ question, answer }) => (
            <details key={question} className="group border-b border-border">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-5 py-4 text-base font-semibold text-ink [&::-webkit-details-marker]:hidden">
                {question}
                <ChevronDown className="shrink-0 text-steel motion-safe:transition-transform group-open:rotate-180" size={20} aria-hidden="true" />
              </summary>
              <p className="max-w-2xl pb-6 pr-8 text-[15px] leading-7">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 8. Closing call to action ---------- */

export function ClosingCta({ setActivePage }: Navigate) {
  return (
    <section className="bg-midnight py-16 text-white md:py-20" aria-labelledby="closing-cta-title">
      <div className="site-container flex flex-col justify-between gap-8 lg:flex-row lg:items-center lg:gap-16">
        <div className="max-w-2xl">
          <h2 id="closing-cta-title" className="text-[clamp(2rem,3.6vw,3rem)] leading-[1.1] text-white">Let’s discuss what you need next.</h2>
          <p className="mt-4 text-base leading-7 text-white/75 md:text-lg md:leading-8">Share your goals and we will suggest the most useful next step.</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <PageLink page="Contact" setActivePage={setActivePage} event="contact_cta_click_homepage_final" className="btn-light">Contact us <ArrowRight size={18} aria-hidden="true" /></PageLink>
          <PageLink page="Work" setActivePage={setActivePage} event="work_hub_click_final" className="btn-outline-dark">Explore our work <ArrowRight size={18} aria-hidden="true" /></PageLink>
        </div>
      </div>
    </section>
  );
}
