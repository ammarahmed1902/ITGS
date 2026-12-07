import { ArrowRight } from 'lucide-react';
import HeroCanvas from './HeroCanvas';
import { HeroProposalForm } from './ProposalForms';
import { hero } from './homeContent';

/**
 * Hero content layer. The background and its animation live in HeroCanvas and src/index.css,
 * which are locked: this file only places content on top of them.
 */
export default function Hero() {
  return (
    <HeroCanvas showFollowOn={false}>
      <div className="home-scope home-dark home-container flex min-h-[inherit] flex-col items-center justify-center pb-10 pt-28 text-center text-white md:pb-12 md:pt-32">
        <div className="mx-auto w-full max-w-[860px]">
          <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--home-cyan)]">{hero.label}</p>
          <h1 className="text-balance mx-auto max-w-[760px] text-[clamp(2.25rem,5.2vw,3.75rem)] font-semibold leading-[1.05] tracking-[-0.045em] text-white">
            {hero.title}
          </h1>
          <p className="mx-auto mt-6 max-w-[620px] text-lg leading-8 text-[#d3dee6]">{hero.subtext}</p>
          <HeroProposalForm />
          <p className="mt-1 text-sm text-[#d3dee6]">{hero.proof}</p>
          <a href="/work/" className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[var(--home-cyan)] hover:text-white">
            {hero.link} <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>

        <div className="mt-10 w-full border-t border-white/15 pt-8">
          <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/80">{hero.logosLabel}</p>
          <ul className="m-0 grid list-none grid-cols-2 gap-3 p-0 sm:grid-cols-3 lg:grid-cols-6">
            {hero.logoSlots.map((slot, index) => (
              <li key={index} className="flex min-h-12 items-center justify-center rounded-lg border border-white/20 bg-[#06131f]/55 px-3 text-xs font-medium tracking-wide text-white/85">
                {slot}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </HeroCanvas>
  );
}
