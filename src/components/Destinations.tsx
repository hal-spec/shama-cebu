import { useEffect, useRef, useState } from 'react';
import { DESTINATIONS, type Destination } from '../data/content';
import { motionReady } from '../lib/motion';

/** The photo, or nothing while it is still to come (the tile's dark background shows). */
function Photo({ d, className, sizes }: { d: Destination; className?: string; sizes: string }) {
  if (!d.photo) return null;
  return (
    <img
      className={className}
      src={`/destinations/${d.photo}.webp`} srcSet={`/destinations/${d.photo}-540.webp 540w, /destinations/${d.photo}.webp 900w`}
      sizes={sizes} alt={d.alt} width={900} height={1200} loading="lazy" decoding="async"
    />
  );
}

/**
 * Four Cebu photos side by side, full width (two by two on tablets, a swipeable row on phones). With motion
 * allowed, they wipe in left to right once, the first time the section comes into view.
 * Titles always show; the short line appears on hover or keyboard focus. On touch screens it appears
 * on the photo in view, and a tap toggles it. Phones: dots under the row show which photo is in view, and pick one.
 */
export default function Destinations() {
  const section = useRef<HTMLElement>(null);
  const gallery = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const [current, setCurrent] = useState(0);

  // Phones (a swipeable row): the dot of the photo nearest the left edge, where the row snaps.
  useEffect(() => {
    const el = gallery.current;
    if (!el) return;
    let queued = false;
    const update = () => {
      queued = false;
      const tiles = [...el.children] as HTMLElement[];
      const i = tiles.reduce((best, t, k) => Math.abs(t.offsetLeft - el.scrollLeft) < Math.abs(tiles[best].offsetLeft - el.scrollLeft) ? k : best, 0);
      setCurrent(i);
    };
    const schedule = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
    el.addEventListener('scroll', schedule, { passive: true });
    return () => el.removeEventListener('scroll', schedule);
  }, []);

  const goTo = (i: number) => {
    const el = gallery.current, tile = el?.children[i] as HTMLElement | undefined;
    if (!el || !tile) return;
    el.scrollTo({ left: tile.offsetLeft, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };

  useEffect(() => {
    const touch = matchMedia('(hover: none)');
    if (!gallery.current || !('IntersectionObserver' in window)) return;
    const seen = new IntersectionObserver(entries => {
      if (!touch.matches) return;
      setOpen(prev => {
        const next = { ...prev };
        for (const e of entries) next[(e.target as HTMLElement).dataset.dest!] = e.intersectionRatio >= 0.6;
        return next;
      });
    }, { threshold: [0, 0.6, 1] });
    gallery.current.querySelectorAll('.dest').forEach(tile => seen.observe(tile));
    return () => seen.disconnect();
  }, []);

  // The wipe (effects.css) plays once, when the photos are well in view.
  useEffect(() => {
    const sec = section.current;
    if (!sec) return;
    if (!motionReady() || !('IntersectionObserver' in window)) { sec.classList.add('is-in'); return; }
    const io = new IntersectionObserver(([en]) => { if (en?.isIntersecting) { sec.classList.add('is-in'); io.disconnect(); } }, { threshold: 0.3 });
    io.observe(sec);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={section} id="destinations" className="bg-white" aria-labelledby="destinations-title">
      <h2 id="destinations-title" className="display px-[clamp(18px,2vw,28px)] pt-[clamp(20px,3vw,44px)] pb-[clamp(16px,2vw,28px)] max-tab:px-[5%]" /* lines up with the photo captions; phones: with the page margin */>Explore <span className="hollow">Cebu</span></h2>
      <div ref={gallery} className="dest-gallery" role="group" aria-label="Places to explore in Cebu">
        {DESTINATIONS.map((d, i) => (
          <figure
            key={d.key}
            style={{ '--i': i } as React.CSSProperties}
            data-dest={d.key}
            tabIndex={0}
            className={`dest ${open[d.key] ? 'is-open' : ''}`}
            onClick={() => { if (matchMedia('(hover: none)').matches) setOpen(o => ({ ...o, [d.key]: !o[d.key] })); }}
          >
            <Photo d={d} className="dest-photo" sizes="(max-width: 740px) 82vw, (max-width: 1024px) 50vw, 25vw" />
            <figcaption>
              <span className="dest-cat">{d.title}</span>
              <span className="dest-text">{d.text}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="dest-dots" role="group" aria-label="Choose a place">
        {DESTINATIONS.map((d, i) => (
          <button key={d.key} type="button" aria-label={`Show ${d.title}`} aria-current={i === current ? 'true' : 'false'} onClick={() => goTo(i)} />
        ))}
      </div>
    </section>
  );
}
