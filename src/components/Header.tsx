import { useEffect, useRef, useState } from 'react';
import { useBooking } from '../lib/booking';

const LINKS = [
  { href: '#fleet', label: 'Fleet' },
  { href: '#services', label: 'Services' },
  { href: '#packages', label: 'Packages' },
];

/**
 * Sticky header: logo, tagline, section links and "Book now".
 * - Gains a soft shadow once the page scrolls, and publishes its height as --header-h.
 * - Marks the section on screen.
 * - On phones the section links fold behind a menu button (html.js is set by the head script,
 *   so the bar is collapsed from the first paint; without JavaScript the links stay visible).
 */
export default function Header() {
  const { openBooking } = useBooking();
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  // Shadow on scroll + header height for anchor offsets.
  useEffect(() => {
    const root = document.documentElement;
    const sync = () => root.style.setProperty('--header-h', (header.current?.offsetHeight ?? 64) + 'px');
    const onScroll = () => setScrolled(window.scrollY > 8);
    sync(); onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', sync);
    return () => { removeEventListener('scroll', onScroll); removeEventListener('resize', sync); };
  }, []);

  // Scroll spy: the link of the section in the middle band of the screen is active.
  useEffect(() => {
    const sections = LINKS.map(l => document.querySelector(l.href)).filter(Boolean) as Element[];
    if (!sections.length || !('IntersectionObserver' in window)) return;
    const spy = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const id = '#' + entry.target.id;
        if (entry.isIntersecting) setActive(id);
        else setActive(a => (a === id ? null : a));
      }
    }, { rootMargin: '-40% 0px -55% 0px' });
    sections.forEach(s => spy.observe(s));
    return () => spy.disconnect();
  }, []);

  // Mobile menu: close on outside click, Esc, focus leaving, or growing past phone width.
  useEffect(() => {
    if (!menuOpen) return;
    const onClick = (e: MouseEvent) => { if (!header.current?.contains(e.target as Node)) setMenuOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setMenuOpen(false); toggle.current?.focus(); } };
    const wide = matchMedia('(max-width: 740px)');
    const onWide = () => setMenuOpen(false);
    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);
    wide.addEventListener('change', onWide);
    return () => { document.removeEventListener('click', onClick); document.removeEventListener('keydown', onKey); wide.removeEventListener('change', onWide); };
  }, [menuOpen]);

  return (
    <header
      ref={header}
      className={`site-header sticky top-0 z-3 flex items-center justify-between gap-3 border-b border-[#333] bg-header px-[3%] py-2 text-white max-sm:px-[5%] max-tab:flex-nowrap ${scrolled ? 'is-scrolled' : ''} ${menuOpen ? 'nav-open' : ''}`}
      onBlur={e => { if (menuOpen && e.relatedTarget && !header.current?.contains(e.relatedTarget as Node)) setMenuOpen(false); }}
    >
      <div className="flex items-center gap-3 max-[600px]:gap-[5px]">
        <a className="relative size-[46px] flex-none overflow-hidden" href="#home">
          <img
            className="absolute top-1/2 left-1/2 size-[82px] max-w-none -translate-1/2 mix-blend-screen"
            src="/shama-bird-original.webp" width={1080} height={1080} alt="SHAMA Travel and Tours home"
          />
        </a>
        <span className="border-l border-[#474747] pl-3 text-[.94rem] leading-[1.25] whitespace-nowrap text-[#d3d3d3] max-[600px]:pl-[7px] max-[600px]:text-[.82rem] max-[359px]:in-[.js]:hidden">
          Premium rides,<br />your way.
        </span>
      </div>
      <nav aria-label="Main navigation" className="flex items-center gap-5 max-tab:gap-3 max-tab:in-[.js]:gap-2">
        <div
          id="nav-links"
          className={
            'contents ' +
            // Phones (with JavaScript): a drop-down panel under the bar.
            'max-tab:in-[.js]:absolute max-tab:in-[.js]:top-full max-tab:in-[.js]:right-0 max-tab:in-[.js]:left-0 max-tab:in-[.js]:flex-col max-tab:in-[.js]:items-stretch ' +
            'max-tab:in-[.js]:border-b max-tab:in-[.js]:border-[#333] max-tab:in-[.js]:bg-header max-tab:in-[.js]:px-[5%] max-tab:in-[.js]:pt-1.5 max-tab:in-[.js]:pb-3.5 max-tab:in-[.js]:shadow-[0_14px_24px_rgba(0,0,0,.35)] ' +
            (menuOpen ? 'max-tab:in-[.js]:flex' : 'max-tab:in-[.js]:hidden')
          }
          onClick={e => { if ((e.target as Element).closest('a')) setMenuOpen(false); }}
        >
          {LINKS.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              aria-current={active === href ? 'location' : undefined}
              className={
                `grow-underline text-[.91rem] font-semibold text-[#d9d9d9] no-underline hover:text-white ${active === href ? 'is-active text-white' : ''} ` +
                'max-tab:inline-flex max-tab:min-h-11 max-tab:items-center max-tab:text-base ' +
                'max-tab:in-[.js]:flex max-tab:in-[.js]:min-h-[52px] max-tab:in-[.js]:border-b max-tab:in-[.js]:border-[#1f1f1f] max-tab:in-[.js]:bg-none max-tab:in-[.js]:text-[1.0625rem] max-tab:in-[.js]:last:border-b-0'
              }
            >
              {label}
            </a>
          ))}
        </div>
        <a
          className="btn btn-glow max-tab:inline-flex max-tab:min-h-11 max-tab:items-center max-tab:px-4 max-tab:py-0 max-tab:text-base max-tab:whitespace-nowrap"
          id="open-booking"
          href="#contact"
          data-booking-opener
          aria-haspopup="dialog"
          aria-controls="booking"
          onClick={e => { e.preventDefault(); openBooking(e.currentTarget); }}
        >
          Book now
        </a>
        <button
          ref={toggle}
          className="hidden size-11 place-items-center rounded-[4px] border border-[#474747] bg-transparent p-0 text-white max-tab:in-[.js]:inline-grid"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="nav-links"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen(o => !o)}
        >
          <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </nav>
    </header>
  );
}
