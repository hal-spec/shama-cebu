import { useEffect, useRef, useState } from 'react';
import { DESTINATIONS } from '../data/content';

/**
 * Four Cebu photos side by side, full width. Titles always show; the short line appears on
 * hover or keyboard focus. On touch screens it appears on the photo in view, and a tap toggles it.
 */
export default function Destinations() {
  const gallery = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<Record<string, boolean>>({});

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

  return (
    <section id="destinations" aria-label="Places to explore in Cebu">
      <div ref={gallery} className="dest-gallery" role="group" aria-label="Places to explore in Cebu">
        {DESTINATIONS.map(d => (
          <figure
            key={d.key}
            data-dest={d.key}
            tabIndex={0}
            className={`dest ${open[d.key] ? 'is-open' : ''}`}
            onClick={() => { if (matchMedia('(hover: none)').matches) setOpen(o => ({ ...o, [d.key]: !o[d.key] })); }}
          >
            <img
              className="dest-photo"
              src={`/destinations/${d.photo}.webp`}
              srcSet={`/destinations/${d.photo}-540.webp 540w, /destinations/${d.photo}.webp 900w`}
              sizes="(max-width: 740px) 82vw, (max-width: 1024px) 50vw, 25vw"
              alt={d.alt} width={900} height={1200} loading="lazy" decoding="async"
            />
            <figcaption>
              <span className="dest-cat">{d.title}</span>
              <span className="dest-text">{d.text}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
