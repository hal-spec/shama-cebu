import { useEffect, useRef, useState } from 'react';
import { useBooking } from '../lib/booking';

const LINKS = [
  { href: '#destinations', label: 'Destinations' },
  { href: '#services', label: 'Services' },
  { href: '#fleet', label: 'Fleet' },
];

/**
 * Fixed header over the hero: section links on the left, the bird logo in the middle, "Book now"
 * on the right (as in the reference video).
 * - Transparent over the hero photo; turns solid near-black once the hero has mostly scrolled
 *   away. Publishes its height as --header-h for anchor offsets.
 * - Marks the section on screen.
 * - On the other pages (home={false}) it is solid from the start and its links lead back to the home sections.
 * - On phones the section links fold behind a menu button (html.js is set by the head script,
 *   so the bar is collapsed from the first paint; without JavaScript the links stay visible).
 */
export default function Header({ home = true }: { home?: boolean }) {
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
    // Solid once the hero is mostly gone (the hero is one screen tall).
    const onScroll = () => setScrolled(!home || window.scrollY > window.innerHeight * 0.6);
    sync(); onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', sync);
    return () => { removeEventListener('scroll', onScroll); removeEventListener('resize', sync); };
  }, [home]);

  // Scroll spy: the link of the section in the middle band of the screen is active.
  useEffect(() => {
    if (!home) return;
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
  }, [home]);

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
      className={
        'site-header fixed inset-x-0 top-0 z-30 grid grid-cols-[1fr_auto_1fr] items-center gap-3 px-[3%] py-2.5 text-white max-sm:px-[5%] max-tab:grid-cols-[auto_1fr] ' +
        'border-b motion-safe:transition-[background-color,border-color,backdrop-filter] motion-safe:duration-(--nav-time) ' +
        (scrolled || !home || menuOpen ? `is-scrolled border-white/10 ${home ? 'bg-ink/70' : 'bg-ink/95' /* over white text the glass would turn grey */} backdrop-blur-xl backdrop-saturate-150` : 'border-transparent bg-transparent') // frosted glass once scrolled
      }
      onBlur={e => { if (menuOpen && e.relatedTarget && !header.current?.contains(e.relatedTarget as Node)) setMenuOpen(false); }}
    >
      <a
        className="invisible col-start-2 row-start-1 block rounded-sm opacity-0 motion-safe:transition-[opacity,visibility] motion-safe:duration-(--nav-time) [.is-scrolled_&]:visible [.is-scrolled_&]:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white max-tab:col-start-1"
        href={home ? '#home' : '/'}
      >
        <img
          className="block h-14 w-auto invert max-tab:h-11" /* hidden over the hero (the giant SHAMA already carries the bird); shown white on the solid dark bar */
          src="/shama-bird-black.webp" width={211} height={240} alt="SHAMA Travel and Tours home"
        />
      </a>
      <nav aria-label="Main navigation" className="contents">
        <div
          id="nav-links"
          className={
            'col-start-1 row-start-1 flex items-center gap-10 max-xl:gap-8 max-tab:col-span-full max-tab:row-start-2 max-tab:gap-5 ' +
            // Phones (with JavaScript): a drop-down panel under the bar. Grid placement is reset so
            // the panel spans the whole header, not just its grid area.
            'max-tab:in-[.js]:col-auto! max-tab:in-[.js]:row-auto! ' +
            'max-tab:in-[.js]:absolute max-tab:in-[.js]:top-full max-tab:in-[.js]:right-0 max-tab:in-[.js]:left-0 max-tab:in-[.js]:flex-col max-tab:in-[.js]:items-stretch ' +
            'max-tab:in-[.js]:border-b max-tab:in-[.js]:border-white/10 max-tab:in-[.js]:bg-ink/85 max-tab:in-[.js]:backdrop-blur-xl max-tab:in-[.js]:px-[5%] max-tab:in-[.js]:pt-1.5 max-tab:in-[.js]:pb-3.5 max-tab:in-[.js]:shadow-[0_14px_24px_rgba(0,0,0,.35)] ' +
            (menuOpen ? 'max-tab:in-[.js]:flex' : 'max-tab:in-[.js]:hidden')
          }
          onClick={e => { if ((e.target as Element).closest('a')) setMenuOpen(false); }}
        >
          {LINKS.map(({ href, label }) => (
            <a
              key={href}
              href={home ? href : '/' + href}
              aria-current={active === href ? 'location' : undefined}
              className={
                `grow-underline text-[1.0625rem] font-[620] tracking-[-.01em] text-white/90 no-underline [text-shadow:0_1px_10px_rgb(0_0_0/.35)] hover:text-white ${active === href ? 'is-active text-white' : ''} ` +
                'max-tab:inline-flex max-tab:min-h-11 max-tab:items-center max-tab:text-base ' +
                'max-tab:in-[.js]:flex max-tab:in-[.js]:min-h-[52px] max-tab:in-[.js]:border-b max-tab:in-[.js]:border-[#1f1f1f] max-tab:in-[.js]:bg-none max-tab:in-[.js]:text-[1.0625rem] max-tab:in-[.js]:last:border-b-0'
              }
            >
              {label}
            </a>
          ))}
        </div>
        <div className="col-start-3 row-start-1 flex items-center justify-end gap-2 max-tab:col-start-2">
        <a
          className={
            'inline-flex min-h-11 items-center rounded-full border border-white/55 bg-white/10 px-6 text-[.95rem] font-semibold tracking-[.01em] whitespace-nowrap text-white no-underline backdrop-blur-md ' +
            'hover:border-white hover:bg-white hover:text-ink motion-safe:transition-colors motion-safe:duration-(--hover-time) ' +
            'focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white max-tab:px-5 max-tab:text-base'
          }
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
          className="hidden size-11 place-items-center rounded-full border border-white/35 bg-transparent p-0 text-white max-tab:in-[.js]:inline-grid"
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
        </div>
      </nav>
    </header>
  );
}
