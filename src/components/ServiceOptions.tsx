import { useEffect, useRef } from 'react';
import { SERVICE_ICONS, SERVICE_OPTIONS } from '../data/content';
import { useBooking } from '../lib/booking';
import { clamp01, motionReady, useReveal } from '../lib/motion';

/**
 * Under the four service icons, on the same near-black the hero photo dissolves into: the three
 * rental arrangements as slim edge-to-edge columns between hairlines. Each link opens "Book your
 * ride" with that arrangement chosen. Once per page load the columns wipe in left to right (heading,
 * then text and link) as their hairlines draw (effects.css .opt-col); the road behind drifts with the scroll.
 */
export default function ServiceOptions() {
  const { openBooking, setInquiry } = useBooking();
  const head = useRef<HTMLDivElement>(null);
  const cols = useRef<HTMLDivElement>(null);
  useReveal(head);
  useReveal(cols, ':scope > article');
  const section = useRef<HTMLElement>(null);

  // The road behind (this section's RoadBand) moves with the scroll: a slow drift, dashes running forward.
  useEffect(() => {
    const band = section.current?.parentElement;
    // Styled directly, not through variables on the band: those made the browser restyle the whole section every frame.
    const svg = band?.querySelector<SVGSVGElement>('.road-bg svg'), dash = band?.querySelector<SVGPathElement>('.road-dash');
    if (!band || !svg || !dash || !motionReady()) return;
    let queued = false;
    const frame = () => {
      queued = false;
      const r = band.getBoundingClientRect(), vh = innerHeight;
      if (r.bottom < 0 || r.top > vh) return;
      const p = clamp01((vh - r.top) / (vh + r.height)); // 0 entering at the bottom → 1 gone off the top
      svg.style.translate = `0 ${((0.5 - p) * 70).toFixed(1)}px`;
      dash.style.strokeDashoffset = (-p * 600).toFixed(1);
    };
    const request = () => { if (!queued) { queued = true; requestAnimationFrame(frame); } };
    request();
    addEventListener('scroll', request, { passive: true });
    addEventListener('resize', request);
    return () => { removeEventListener('scroll', request); removeEventListener('resize', request); };
  }, []);

  return (
    <section ref={section} id="services" className="relative pt-[clamp(56px,7vw,112px)] pb-[clamp(56px,7vw,112px)] max-md:pt-10 max-md:pb-11 text-ink [--hollow-stroke:var(--color-ink)]">
      <div ref={head} className="wrap lg:mx-0 lg:w-auto lg:px-[clamp(24px,3.4vw,56px)]" /* lines up with the columns' text below */>
        <h2 className="display">Book it <span className="hollow">your way.</span></h2>
      </div>

      {/* Edge to edge: three equal columns between thin lines; stacked on tablets and phones. */}
      <div ref={cols} className="mt-[clamp(24px,3vw,40px)] opt-grid grid grid-cols-3 border-y border-black/12 max-lg:grid-cols-1">
        {SERVICE_OPTIONS.map((o, i) => (
          <article
            key={o.service}
            className="opt-col group/card relative flex flex-col items-start border-l border-black/12 bg-[#ededee]/60 motion-safe:transition-colors motion-safe:duration-300 hover:bg-white/85 before:absolute before:inset-x-0 before:top-0 before:h-0.5 before:origin-left before:scale-x-0 before:bg-ink motion-safe:before:transition-[scale] motion-safe:before:duration-500 motion-safe:before:ease-(--ease) hover:before:scale-x-100 px-[clamp(24px,3.4vw,56px)] py-[clamp(26px,2.8vw,40px)] first:border-l-0 max-lg:border-t max-lg:border-l-0 max-lg:px-[5%] max-lg:first:border-t-0 max-md:py-5"
          >
            <svg
              className="size-7 fill-none stroke-current stroke-[1.3] text-ink/85 [stroke-linecap:round] [stroke-linejoin:round] motion-safe:transition-[translate,color] motion-safe:duration-300 motion-safe:ease-(--ease) group-hover/card:-translate-y-1 group-hover/card:text-ink"
              viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" focusable="false"
            >
              {SERVICE_ICONS[i]}
            </svg>
            <h3 className="display mt-5 max-md:mt-3 text-[clamp(1.0625rem,1.3vw,1.25rem)] font-medium tracking-[.05em]">{o.title}</h3>
            <p className="mt-2 mb-4 max-md:mt-1 max-md:mb-1 text-[.9375rem] text-[#5c5c60]">{o.text}</p>
            <a
              href="#contact"
              className={
                'group mt-auto inline-flex min-h-11 items-center gap-2 text-[.9375rem] font-medium text-ink no-underline ' +
                'underline-offset-5 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink'
              }
              data-booking-opener aria-haspopup="dialog" aria-controls="booking"
              onClick={e => {
                e.preventDefault();
                if (o.service === 'Unit and Driver Only') setInquiry(o.service);
                openBooking(e.currentTarget, undefined, o.service);
              }}
            >
              {o.cta}
              <span aria-hidden="true" className="opt-arrow inline-block">→</span>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
