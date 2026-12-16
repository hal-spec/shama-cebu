import { Fragment, useEffect, useRef, useState } from 'react';
import { STEPS } from '../data/content';
import { useBooking } from '../lib/booking';
import { clamp01, easeInOut, easeOut, motionReady, useReveal } from '../lib/motion';

/** Each part's slot on the 0–1 scroll progress line: card 1, arrow 1, card 2, arrow 2, card 3. */
const SLOTS = { cards: [[0, 0.2], [0.34, 0.54], [0.68, 0.88]], arrows: [[0.14, 0.4], [0.48, 0.74]] } as const;
const part = (p: number, [from, to]: readonly [number, number]) => clamp01((p - from) / (to - from));

/**
 * "One local team for your Cebu trip": three steps on stacked, slightly turned cards, joined by
 * hand-drawn brush arrows. With motion, the steps are scroll-linked: card 1 lands, its arrow
 * draws to card 2, card 2 lands, and so on, then "Get my trip quote" gets one soft cue.
 * Progress only moves forward, so scrolling back up to read never hides anything.
 */
export default function Experience() {
  const { openBooking } = useBooking();
  const intro = useRef<HTMLDivElement>(null);
  const tiles = useRef<HTMLDivElement>(null);
  const cta = useRef<HTMLButtonElement>(null);
  const [scrub, setScrub] = useState(false);
  useReveal(intro);

  useEffect(() => {
    const box = tiles.current;
    if (!box || !motionReady() || !('IntersectionObserver' in window)) return;
    setScrub(true);
    const cards = [...box.querySelectorAll<HTMLElement>('article')];
    const connectors = [...box.querySelectorAll<HTMLElement>('.step-connector')];
    let best = 0, queued = false, cued = false;

    const render = () => {
      cards.forEach((card, i) => {
        if (card.classList.contains('is-landed')) return;
        const t = easeOut(part(best, SLOTS.cards[i]));
        if (t >= 1) {
          card.classList.add('is-landed');
          card.style.removeProperty('opacity'); card.style.removeProperty('translate'); card.style.removeProperty('scale');
          return;
        }
        card.style.opacity = t.toFixed(3);
        card.style.translate = `0 ${(1 - t) * 40}px`;
        card.style.scale = (0.96 + 0.04 * t).toFixed(4);
      });
      connectors.forEach((connector, i) => {
        if (connector.classList.contains('is-drawn')) return;
        const t = easeInOut(part(best, SLOTS.arrows[i]));
        const guide = connector.querySelector<SVGPathElement>('.brush-guide');
        if (guide) guide.style.strokeDashoffset = (1 - t).toFixed(4);
        if (t >= 1) {
          connector.classList.add('is-drawn');
          connector.querySelector('[mask]')?.removeAttribute('mask'); // finished: show the brush exactly as designed
        }
      });
      if (!cued && best >= 1 && cta.current) {
        cued = true;
        cta.current.classList.add('is-cued'); // left on: removing it would replay the fade-in
      }
    };

    const measure = () => {
      queued = false;
      const r = box.getBoundingClientRect();
      const vh = window.innerHeight;
      // Starts as the steps' top passes 85% of the screen; complete when their bottom reaches 80%.
      const start = vh * 0.85, end = vh * 0.8;
      const progress = clamp01((start - r.top) / (start - end + r.height));
      if (progress <= best && best > 0) return;
      best = Math.max(best, progress);
      render();
    };
    const request = () => { if (!queued && best < 1) { queued = true; requestAnimationFrame(measure); } };
    addEventListener('scroll', request, { passive: true });
    addEventListener('resize', request);
    measure();
    return () => { removeEventListener('scroll', request); removeEventListener('resize', request); };
  }, []);

  return (
    <section id="shama-experience" /* no background: the road band behind (Home.tsx) shows through */>
      <div className="wrap section grid grid-cols-[.85fr_1.35fr] gap-[6%] pb-[clamp(16px,1.7vw,24px)] max-[950px]:grid-cols-[1fr_1.5fr] max-[950px]:gap-[4%] max-tab:grid-cols-1 max-tab:gap-6">
        <div ref={intro}>
          <h2 className="display">One local team for <span className="hollow">your Cebu trip.</span></h2>
          <p className="my-5 text-body">
            Whether you need an airport pickup or a full day exploring Cebu, we’ll help you choose a vehicle that fits your group, your bags, and your plans.
          </p>
          <button
            ref={cta}
            className="btn-dark"
            type="button"
            data-booking-opener
            aria-haspopup="dialog"
            aria-controls="booking"
            onClick={e => openBooking(e.currentTarget)}
          >
            Get my trip quote
          </button>
        </div>
        <div ref={tiles} className={`steps ${scrub ? 'steps-scrub' : ''}`}>
          {STEPS.map((step, i) => (
            <Fragment key={step.title}>
              <article id={i === 2 ? 'reservation' : undefined}>
                <span className="mb-2 block text-[.875rem] font-medium tracking-[.01em] text-quiet">Step {i + 1}</span>
                <h3>{step.title}</h3>
                <p className="mt-2.5 text-body">{step.text}</p>
              </article>
              {i < 2 && <Brush n={i} mirrored={i === 1} animated={scrub} />}
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * A hand-drawn brush arrow between two steps. It is masked by a thick stroke along its centre
 * line, so animating that stroke's dash offset "paints" the arrow in.
 */
function Brush({ n, mirrored, animated }: { n: number; mirrored: boolean; animated: boolean }) {
  const id = `brush-draw-${n}`;
  // Without the scroll animation the brush is shown as designed, unmasked.
  const mask = animated ? `url(#${id})` : undefined;
  return (
    <span className={`step-connector ${mirrored ? 'mirrored' : ''}`} aria-hidden="true">
      {mirrored ? (
        <svg viewBox="7 0 62 56" preserveAspectRatio="none" fill="#333" focusable="false">
          <mask id={id} maskUnits="userSpaceOnUse"><path className="brush-guide" pathLength={1} d="M8 3c17 4 46 1 55 13 8 11-2 24-15 32l-5 4" /></mask>
          <g mask={mask}>
            <path d="M8 3C21 6 54 2 63 16c7 11-3 23-15 31l9-1-15 7c0-7 2-14 5-21l1 11c9-9 17-19 10-27C50 7 25 9 8 3Z" />
            <g fill="none" stroke="#555" strokeLinecap="round">
              <path d="M16 2c15 4 38 0 48 13" strokeWidth=".85" />
              <path d="M66 19c3 8-2 16-8 21M40 52l4-19" strokeWidth=".9" />
              <path d="M46 51l14-7" strokeWidth="1.2" />
            </g>
            <path d="M37 6c10 0 19 3 24 9M61 29c-1 4-4 8-7 11" fill="none" stroke="#fff" strokeOpacity=".8" strokeWidth=".85" />
          </g>
        </svg>
      ) : (
        <svg viewBox="0 0 80 80" fill="#333" focusable="false">
          <mask id={id} maskUnits="userSpaceOnUse"><path className="brush-guide" pathLength={1} d="M44 4C26 10 6 15 5 31c-1 17 30 30 61 38l10 5" /></mask>
          <g mask={mask}>
            <path d="M44 3C26 8 5 14 3 31c-3 18 22 31 61 39l-10 4 24 1-15-20 3 11C39 58 8 47 9 32 10 20 27 13 44 3Z" />
            <g fill="none" stroke="#555" strokeLinecap="round">
              <path d="M36 5C22 9 8 14 4 24M2 35c1 13 13 20 26 26m30 15 19 1" strokeWidth=".9" />
              <path d="M9 39c4 8 13 14 22 18" stroke="#fff" strokeWidth=".8" />
            </g>
          </g>
        </svg>
      )}
    </span>
  );
}
