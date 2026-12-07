import { emitAnalytics } from '../../lib/analytics';
import { servicePath } from '../../lib/siteNavigation';
import Logo from '../Logo';
import { footer, industries, services, stickyBar, whatsappHref } from './homeContent';

const heading = 'mb-4 text-sm font-semibold tracking-normal text-white';
const list = 'm-0 grid list-none p-0 text-sm text-[#b9c8d6]';
const link = 'inline-flex min-h-11 items-center hover:text-white';

/** Homepage footer. Other pages keep the shared Footer. */
export default function HomeFooter() {
  return (
    <footer className="home-scope home-dark border-t border-white/10 bg-midnight py-14 text-white">
      <div className="home-container">
        <div className="grid gap-10 border-b border-white/15 pb-12 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr_1fr]">
          <div>
            <Logo lazy />
            <p className="mt-5 max-w-sm text-sm leading-6 text-[#b9c8d6]">{footer.line}</p>
          </div>
          <div>
            <h2 className={heading}>{footer.columns.services}</h2>
            <ul className={list}>
              {services.groups.flatMap((group) => group.cards).map((card) => (
                <li key={card.id}><a href={servicePath(card.id)} className={link}>{card.title}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className={heading}>{footer.columns.industries}</h2>
            <ul className={list}>
              {industries.tiles.map((tile) => <li key={tile.name}><a href="/#industries" className={link}>{tile.name}</a></li>)}
            </ul>
          </div>
          <div>
            <h2 className={heading}>{footer.columns.company}</h2>
            <ul className={list}>
              {footer.company.map((item) => <li key={item.label}><a href={item.href} className={link}>{item.label}</a></li>)}
            </ul>
          </div>
          <div>
            <h2 className={heading}>{footer.columns.contact}</h2>
            <ul className={`${list} gap-3`}>
              {footer.contact.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        </div>
        <p className="pt-7 text-xs text-[#b9c8d6]">© 2026 ITGS. All rights reserved.</p>
      </div>
      {/* Keeps the last footer line clear of the mobile sticky bar. */}
      <div className="h-16 md:hidden" aria-hidden="true" />
    </footer>
  );
}

/** Mobile-only sticky actions. The WhatsApp button stays inactive until a number is set in homeContent.ts. */
export function MobileStickyBar() {
  const base = 'flex min-h-12 items-center justify-center rounded-lg text-[15px] font-semibold';
  return (
    <div className="home-scope home-dark home-sticky-bar fixed inset-x-0 bottom-0 z-40 border-t border-white/15 bg-midnight/95 backdrop-blur md:hidden" role="region" aria-label="Quick actions">
      <div className="grid grid-cols-2 gap-3 px-4 py-2">
        <a href="/#proposal" data-analytics="proposal_click" className="home-btn">{stickyBar.proposal}</a>
        {whatsappHref ? (
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer" onClick={() => emitAnalytics('whatsapp_click', '/')} className={`${base} border border-[#5fd98a] text-white`}>{stickyBar.whatsapp}</a>
        ) : (
          <span role="link" aria-disabled="true" className={`${base} border border-white/30 text-white/80`}>{stickyBar.whatsapp}</span>
        )}
      </div>
    </div>
  );
}
