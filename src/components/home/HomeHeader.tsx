import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import Logo from '../Logo';
import { header } from './homeContent';

/** Homepage header: sticky glass bar. Other pages keep the shared Navbar. */
export default function HomeHeader() {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); menuButton.current?.focus(); }
    };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [open]);

  // App handles internal link clicks before they reach the links themselves, so the open
  // mobile menu is closed from a document-level listener instead of per-link handlers.
  useEffect(() => {
    if (!open) return;
    const closeOnLink = (event: MouseEvent) => {
      if ((event.target as Element).closest('#home-mobile-navigation a')) setOpen(false);
    };
    document.addEventListener('click', closeOnLink, true);
    return () => document.removeEventListener('click', closeOnLink, true);
  }, [open]);

  return (
    <header className="home-scope home-dark home-header fixed inset-x-0 top-0 z-50">
      <nav className="home-container" aria-label="Main navigation">
        <div className="flex min-h-[72px] items-center justify-between gap-4">
          <a href="/" aria-label="ITGS home" className="flex min-h-11 min-w-11 shrink-0 items-center"><Logo /></a>

          <ul className="m-0 hidden list-none items-center gap-7 p-0 lg:flex">
            {header.menu.map((item) => (
              <li key={item.label}>
                <a href={item.href} className="flex min-h-11 items-center text-[15px] text-white/85 transition-colors hover:text-white">{item.label}</a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <a href="/#proposal" data-analytics="proposal_click" className="home-btn hidden min-h-11 px-5 sm:inline-flex">{header.button}</a>
            <button
              ref={menuButton}
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="home-mobile-navigation"
              className="flex min-h-11 items-center gap-2 rounded-md border border-white/20 bg-white/5 px-3 text-sm text-white lg:hidden"
            >
              Menu {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
            </button>
          </div>
        </div>

        {open && (
          <div id="home-mobile-navigation" className="max-h-[calc(100dvh-72px)] overflow-y-auto border-t border-white/15 pb-4 pt-2 lg:hidden">
            <ul className="m-0 list-none p-0">
              {header.menu.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="flex min-h-12 items-center justify-between border-b border-white/10 px-1 text-white/90">
                    {item.label}<span aria-hidden="true">→</span>
                  </a>
                </li>
              ))}
            </ul>
            <a href="/#proposal" data-analytics="proposal_click" className="home-btn mt-4 w-full">{header.button}</a>
          </div>
        )}
      </nav>
    </header>
  );
}
