import { useState } from 'react';
import {
  ArrowRight, BadgeDollarSign, Building2, ChevronDown, CircleCheck, CloudCog, Code2, Headset, Home, Landmark,
  Megaphone, Palette, PenTool, Search, ShoppingBag, ShoppingCart, Smartphone, Store, Target, TrendingUp,
  type LucideIcon,
} from 'lucide-react';
import { homeFaqs } from '../../lib/homeFaqs';
import { servicePath } from '../../lib/siteNavigation';
import { FullProposalForm } from './ProposalForms';
import {
  caseStudies, faq, finalCta, industries, insights, process, services, stats, testimonials, why,
  type IndustryIcon, type InsightIcon, type ServiceIcon,
} from './homeContent';

/**
 * Homepage sections below the hero, in page order. Copy comes from homeContent.ts.
 * Section titles are h2; card and case study titles are h3.
 */

const serviceIcons: Record<ServiceIcon, LucideIcon> = {
  code: Code2, phone: Smartphone, design: PenTool, search: Search, megaphone: Megaphone,
  target: Target, cart: ShoppingBag, palette: Palette, headset: Headset,
};
const industryIcons: Record<IndustryIcon, LucideIcon> = {
  enterprise: Building2, government: Landmark, saas: CloudCog, store: Store, realestate: Home,
};
const insightIcons: Record<InsightIcon, LucideIcon> = { cost: BadgeDollarSign, search: TrendingUp, sales: ShoppingCart };

const light = 'home-scope home-section bg-[var(--home-light)]';
const white = 'home-scope home-section bg-white';
const navy = 'home-scope home-dark home-section bg-[var(--home-navy)] text-white';
const iconClass = 'text-[var(--home-icon)]';

export function StatsBar() {
  return (
    <section className="home-scope home-dark bg-[var(--home-navy)] py-10 text-white md:py-12" aria-label="ITGS in numbers">
      <ul className="home-container m-0 grid list-none gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <li key={stat.label} className="border-white/15 sm:pr-6 lg:border-l lg:pl-8 lg:first:border-l-0 lg:first:pl-0">
            <p className="text-[2.5rem] font-semibold leading-none tracking-[-0.03em] text-white">{stat.value}</p>
            <p className="mt-2 text-[15px] text-[#c3d2e0]">{stat.label}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ServicesSection() {
  return (
    <section id="services" className={light} aria-labelledby="services-title">
      <div className="home-container">
        <h2 id="services-title" className="home-h2">{services.title}</h2>
        <p className="home-lead">{services.intro}</p>

        <div className="mt-12 grid gap-10 lg:grid-cols-3 lg:gap-6">
          {services.groups.map((group) => (
            <div key={group.name} role="group" aria-labelledby={`services-group-${group.name}`}>
              <p id={`services-group-${group.name}`} className="border-b border-[var(--home-line)] pb-3 text-lg font-semibold text-ink">{group.name}</p>
              <ul className="m-0 mt-5 grid list-none gap-5 p-0 md:grid-cols-3 lg:grid-cols-1">
                {group.cards.map((card) => {
                  const Icon = serviceIcons[card.icon];
                  return (
                    <li key={card.id} className="home-card flex flex-col p-6">
                      <Icon size={26} className={iconClass} aria-hidden="true" />
                      <h3 className="mt-4 text-xl leading-snug">{card.title}</h3>
                      <p className="mt-2 flex-1 text-[15px] leading-6">{card.text}</p>
                      <a href={servicePath(card.id)} className="mt-4 inline-flex min-h-11 items-center gap-2 self-start text-sm font-semibold text-ink hover:text-electric">
                        {card.link} <ArrowRight size={16} aria-hidden="true" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <a href="/services/" className="home-btn mt-10">{services.button}</a>
      </div>
    </section>
  );
}

/** Decorative browser-window sketch used where a project screenshot will go. */
function WindowSketch({ columns }: { columns: number }) {
  return (
    <div className="rounded-lg bg-[var(--home-navy)] p-4" aria-hidden="true">
      <div className="flex gap-1.5">
        <span className="size-1.5 rounded-full bg-[var(--home-cyan)]" /><span className="size-1.5 rounded-full bg-white/25" /><span className="size-1.5 rounded-full bg-white/25" />
      </div>
      <div className="mt-3 rounded-md bg-[var(--home-navy-raised)] p-4">
        <div className="h-2 w-2/3 rounded bg-white/25" />
        <div className="mt-2 h-2 w-1/3 rounded bg-white/15" />
        <div className="mt-4 grid gap-2" style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}>
          {Array.from({ length: columns }, (_, index) => <div key={index} className="h-10 rounded bg-[var(--home-navy)]" />)}
        </div>
      </div>
    </div>
  );
}

export function CaseStudiesSection() {
  return (
    <section id="work" className={white} aria-labelledby="work-title">
      <div className="home-container">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 id="work-title" className="home-h2">{caseStudies.title}</h2>
            <p className="home-lead">{caseStudies.intro}</p>
          </div>
          <a href="/work/" className="home-btn shrink-0 self-start md:self-auto">{caseStudies.button}</a>
        </div>

        <ul className="m-0 mt-12 grid list-none gap-6 p-0 lg:grid-cols-3">
          {caseStudies.cards.map((card, index) => (
            <li key={index} className="home-card flex flex-col bg-[var(--home-light)] p-6">
              <WindowSketch columns={3 - index} />
              <h3 className="mt-6 text-xl leading-snug">{card.title}</h3>
              {card.text && <p className="mt-3 text-[15px] leading-6">{card.text}</p>}
              <p className="mt-4 flex-1 text-[15px] font-semibold leading-6 text-ink">{caseStudies.resultLabel} {card.result}</p>
              <ul className="m-0 mt-5 flex list-none flex-wrap gap-2 border-t border-[var(--home-line)] p-0 pt-5" aria-label="Project tags">
                {card.tags.map((tag) => <li key={tag} className="rounded-full bg-[#e3edf9] px-3 py-1 text-xs font-semibold text-ink">{tag}</li>)}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function IndustriesSection() {
  return (
    <section id="industries" className={light} aria-labelledby="industries-title">
      <div className="home-container">
        <h2 id="industries-title" className="home-h2">{industries.title}</h2>
        <ul className="m-0 mt-12 grid list-none gap-5 p-0 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5">
          {industries.tiles.map((tile) => {
            const Icon = industryIcons[tile.icon];
            return (
              <li key={tile.name} className="home-card p-6">
                <Icon size={26} className={iconClass} aria-hidden="true" />
                <h3 className="mt-4 text-lg leading-snug">{tile.name}</h3>
                <p className="mt-2 text-sm leading-6">{tile.text}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export function ProcessSection() {
  return (
    <section id="process" className={navy} aria-labelledby="process-title">
      <div className="home-container">
        <h2 id="process-title" className="home-h2 text-white">{process.title}</h2>
        <ol className="m-0 mt-12 grid list-none gap-10 p-0 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {process.steps.map((step, index) => (
            <li key={step.number} className="relative">
              {/* Connector line between the numbered markers on wide screens. */}
              {index < process.steps.length - 1 && <span className="absolute left-12 right-[-2rem] top-5 hidden h-px bg-white/15 lg:block" aria-hidden="true" />}
              <span className="relative flex size-10 items-center justify-center rounded-full border border-[var(--home-cyan)] bg-[var(--home-navy-raised)] text-xs font-semibold text-[var(--home-cyan)]" aria-hidden="true">{step.number}</span>
              <h3 className="mt-5 text-xl text-white">{step.name}</h3>
              <p className="mt-3 text-[15px] leading-7 text-[#c3d2e0]">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function WhySection() {
  return (
    <section id="why-itgs" className={light} aria-labelledby="why-title">
      <div className="home-container grid gap-10 lg:grid-cols-[5fr_7fr] lg:items-center lg:gap-14">
        <div>
          <h2 id="why-title" className="home-h2">{why.title}</h2>
          <p className="home-lead">{why.paragraph}</p>
        </div>
        <ul className="m-0 grid list-none gap-5 p-0 sm:grid-cols-2">
          {why.points.map((point) => (
            <li key={point} className="home-card p-6">
              <CircleCheck size={24} className={iconClass} aria-hidden="true" />
              <p className="mt-4 text-lg font-semibold leading-snug text-ink">{point}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function TestimonialsSection() {
  return (
    <section id="testimonials" className={white} aria-labelledby="testimonials-title">
      <div className="home-container">
        <h2 id="testimonials-title" className="home-h2">{testimonials.title}</h2>
        <ul className="m-0 mt-12 grid list-none gap-6 p-0 lg:grid-cols-3">
          {testimonials.cards.map((card, index) => (
            <li key={index} className="home-card bg-[var(--home-light)] p-6">
              <figure className="m-0 flex h-full flex-col">
                <blockquote className="m-0 flex-1 text-base leading-7 text-ink">“{card.quote}”</blockquote>
                <figcaption className="mt-6 border-t border-[var(--home-line)] pt-5 text-sm leading-6">
                  <span className="block font-semibold text-ink">{card.name}</span>
                  <span className="block">{card.role}, {card.company}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function InsightsSection() {
  return (
    <section id="insights" className={light} aria-labelledby="insights-title">
      <div className="home-container">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 id="insights-title" className="home-h2">{insights.title}</h2>
            <p className="home-lead">{insights.intro}</p>
          </div>
          <a href="/insights/" className="home-btn shrink-0 self-start md:self-auto">{insights.button}</a>
        </div>
        <ul className="m-0 mt-12 grid list-none gap-6 p-0 md:grid-cols-3">
          {insights.cards.map((card) => {
            const Icon = insightIcons[card.icon];
            return (
              <li key={card.title} className="home-card overflow-hidden">
                <div className="flex h-36 items-center justify-center bg-[var(--home-navy)]" aria-hidden="true">
                  <Icon size={40} className="text-[var(--home-cyan)]" />
                </div>
                <h3 className="p-6 text-lg leading-snug">{card.title}</h3>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export function FaqSection() {
  const [open, setOpen] = useState<ReadonlySet<number>>(new Set([0]));
  const toggle = (index: number) => setOpen((current) => {
    const next = new Set(current);
    if (next.has(index)) next.delete(index); else next.add(index);
    return next;
  });
  return (
    <section id="faq" className={white} aria-labelledby="faq-title">
      <div className="home-container grid gap-10 lg:grid-cols-[4fr_8fr] lg:gap-14">
        <h2 id="faq-title" className="home-h2">{faq.title}</h2>
        <div className="grid gap-3">
          {homeFaqs.map((item, index) => {
            const expanded = open.has(index);
            return (
              <div key={item.question} className="home-card bg-[var(--home-light)]">
                <h3 className="text-base tracking-normal">
                  <button
                    type="button"
                    id={`faq-button-${index}`}
                    aria-expanded={expanded}
                    aria-controls={`faq-panel-${index}`}
                    onClick={() => toggle(index)}
                    className="flex min-h-14 w-full cursor-pointer items-center justify-between gap-4 rounded-xl px-5 py-3 text-left font-semibold text-ink"
                  >
                    {item.question}
                    <ChevronDown size={20} aria-hidden="true" className={`shrink-0 transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`} />
                  </button>
                </h3>
                <div id={`faq-panel-${index}`} role="region" aria-labelledby={`faq-button-${index}`} hidden={!expanded}>
                  <p className="border-t border-[var(--home-line)] px-5 py-4 text-[15px] leading-7">{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section id="proposal" className={navy} aria-labelledby="proposal-title">
      <div className="home-container grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-14">
        <div>
          <h2 id="proposal-title" className="home-h2 text-white">{finalCta.title}</h2>
          <p className="home-lead text-[#c3d2e0]">{finalCta.text}</p>
        </div>
        <div className="rounded-xl border border-white/10 bg-[var(--home-navy-raised)] p-6 md:p-8">
          <FullProposalForm />
        </div>
      </div>
    </section>
  );
}
