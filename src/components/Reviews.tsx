import { useEffect, useRef, useState } from 'react';
import { GOOGLE_REVIEWS, GOOGLE_WRITE_REVIEW } from '../data/contact';
import { REVIEWS, REVIEW_SCORE } from '../data/content';
import { motionReady, useReveal } from '../lib/motion';
import { ArrowUpRight, GoogleLogo, PenIcon } from './icons';
import RoadBackground, { useRoadPanel } from './RoadBackground';

const ROAD = {
  glowX: '20%',
  dash: 'M1500 86C1300 106 1225 200 1275 280S1135 396 902 376 575 436 534 534 305 656 -40 626',
  lines: [
    { d: 'M1500 70C1300 90 1210 190 1260 270S1120 380 900 360 560 420 520 520 300 640 -40 610', width: 1.4, delay: 0 },
    { d: 'M1500 102C1300 122 1240 210 1290 290S1150 412 905 392 590 452 548 548 310 672 -40 642', width: 1.4, delay: 0.18 },
    { d: 'M-40 150C160 120 260 230 420 210S700 90 860 140', width: 1, delay: 0.36 },
    { d: 'M980 760C1060 650 1220 680 1300 600S1420 520 1500 540', width: 1, delay: 0.54 },
  ],
};
const STAR = 'M12 2.6l2.9 5.9 6.5.95-4.7 4.6 1.1 6.5L12 17.5l-5.8 3.05 1.1-6.5-4.7-4.6 6.5-.95z';

/** "Good trips. Great memories.": three Google reviews as postcards, quoted with the guests' permission. */
export default function Reviews() {
  const section = useRef<HTMLElement>(null);
  const intro = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [scrolls, setScrolls] = useState(false);
  const [current, setCurrent] = useState(0);
  useRoadPanel(section);
  useReveal(intro);
  useReveal(track, ':scope > .postcard');

  // Stars fill in left to right, once, when a card is mostly on screen.
  useEffect(() => {
    const el = track.current;
    if (!el || !motionReady() || !('IntersectionObserver' in window)) return;
    const rated = new IntersectionObserver(entries => {
      let k = 0; // cards that arrive together still go one after another
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        rated.unobserve(entry.target);
        (entry.target as HTMLElement).style.setProperty('--card-delay', 320 + k++ * 160 + 'ms');
        entry.target.classList.add('is-rated');
      }
    }, { threshold: 0.6 });
    el.querySelectorAll('.postcard').forEach(card => rated.observe(card));
    return () => rated.disconnect();
  }, []);

  // Narrow screens: the row scrolls natively; dots show and pick the card in the middle.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let queued = false;
    const update = () => {
      queued = false;
      const s = el.scrollWidth > el.clientWidth + 4;
      setScrolls(s);
      if (!s) return;
      const mid = el.scrollLeft + el.clientWidth / 2;
      let best = 0, bestD = Infinity;
      [...el.children].forEach((c, i) => {
        const card = c as HTMLElement;
        const d = Math.abs(card.offsetLeft + card.offsetWidth / 2 - mid);
        if (d < bestD) { bestD = d; best = i; }
      });
      setCurrent(best);
    };
    const schedule = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
    el.addEventListener('scroll', schedule, { passive: true });
    addEventListener('resize', schedule);
    update();
    return () => { el.removeEventListener('scroll', schedule); removeEventListener('resize', schedule); };
  }, []);

  const goTo = (i: number) => {
    const el = track.current, card = el?.children[i] as HTMLElement | undefined;
    if (!el || !card) return;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollTo({ left: card.offsetLeft - (el.clientWidth - card.offsetWidth) / 2, behavior: calm ? 'auto' : 'smooth' });
  };

  return (
    <section ref={section} id="reviews" className="road-panel on-dark border-t border-[#080808]" aria-labelledby="reviews-title">
      <RoadBackground id="rr-m0" {...ROAD} />
      <div ref={intro} className="wrap py-[clamp(32px,4.2vw,56px)]">
        <span className="label mb-2.5 text-[#b4b4b8]">Words from our guests</span>
        <h2 id="reviews-title">Good trips. Great memories.</h2>
        <p className="mt-2 flex flex-wrap items-baseline gap-x-2.5 gap-y-1.5 text-[#d0d0d3]">
          <b className="text-[1.35rem] font-semibold tracking-[-.02em] text-[#fafafa]">{REVIEW_SCORE.score}</b>
          <span className="tracking-[2px] text-gold" aria-hidden="true">★★★★★</span>
          <span className="text-[#c6c6c9]">from {REVIEW_SCORE.count} reviews on Google</span>
        </p>
        <div className="postcard-deck relative mt-1.5">
          <div
            ref={track}
            className="postcard-track"
            role="region"
            aria-label="Guest reviews"
            tabIndex={scrolls ? 0 : undefined}
          >
            {REVIEWS.map(r => (
              <figure key={r.name} className="postcard" style={{ '--rot': r.rot, '--lift': r.lift } as React.CSSProperties}>
                <span className="postcard-stamp" aria-hidden="true">
                  <img src="/shama-bird-original.webp" alt="" width={28} height={28} loading="lazy" />
                </span>
                <svg className="postcard-postmark" viewBox="0 0 92 40" aria-hidden="true" focusable="false">
                  <circle cx="20" cy="20" r="17" />
                  <path d="M44 12q8-5 16 0t16 0t16 0M44 20q8-5 16 0t16 0t16 0M44 28q8-5 16 0t16 0t16 0" />
                </svg>
                <span className="postcard-quote" aria-hidden="true">“</span>
                <div className="relative z-1 flex gap-1 leading-none" role="img" aria-label={`${r.rating} out of 5 stars`}>
                  {Array.from({ length: r.rating }, (_, s) => (
                    <span key={s} className="star" style={{ '--s': s } as React.CSSProperties} aria-hidden="true">
                      <svg viewBox="0 0 24 24" focusable="false"><path className="star-outline" d={STAR} /><path className="star-fill" d={STAR} /></svg>
                    </span>
                  ))}
                </div>
                <blockquote><p>{r.text}</p></blockquote>
                <figcaption>
                  <span className="text-[.94rem] font-semibold text-ink max-tab:text-base">{r.name}</span>
                  <span className="text-[.76rem] text-[#6d6658] max-tab:text-base">{r.source}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="postcard-dots mt-0.5 flex justify-center gap-2 max-tab:gap-0" hidden={!scrolls}>
            {REVIEWS.map((_, i) => (
              <button
                key={i}
                type="button"
                className="grid size-7 cursor-pointer place-items-center border-0 bg-none p-0 max-tab:size-11"
                aria-label={`Show review ${i + 1} of ${REVIEWS.length}`}
                aria-current={i === current ? 'true' : 'false'}
                onClick={() => goTo(i)}
              />
            ))}
          </div>
        </div>
        <div className="mt-0.5 flex flex-wrap items-center gap-x-[26px] gap-y-3">
          <a
            className="group inline-flex min-h-10 items-center gap-[9px] rounded-full bg-[#fafafa] pr-4 pl-3.5 text-[.875rem] font-medium text-[#111] no-underline transition-[background-color,translate,box-shadow] duration-220 ease-shama hover:-translate-y-px hover:bg-white hover:shadow-[0_6px_18px_rgba(255,255,255,.12)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#fafafa] max-tab:min-h-11 max-tab:text-base"
            href={GOOGLE_REVIEWS} target="_blank" rel="noopener"
          >
            <GoogleLogo />
            <span>Read our reviews</span>
            <ArrowUpRight className="transition-[translate] duration-220 ease-shama group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <a
            className="group inline-flex min-h-10 items-center gap-2 text-[.875rem] font-medium text-[#ededed] no-underline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#fafafa] max-tab:min-h-11 max-tab:text-base"
            href={GOOGLE_WRITE_REVIEW} target="_blank" rel="noopener"
          >
            <PenIcon />
            <span className="link-grow">Share your experience</span>
            <ArrowUpRight className="opacity-55 transition-[translate,opacity] duration-220 ease-shama group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
          </a>
        </div>
        <p className="mt-3 text-[.78rem] text-[#a7a7ab] max-tab:text-base">Shared with permission from guests who reviewed us on Google.</p>
      </div>
    </section>
  );
}
