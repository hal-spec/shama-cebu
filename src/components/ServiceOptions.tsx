import { useRef } from 'react';
import { SERVICE_OPTIONS } from '../data/content';
import { useBooking } from '../lib/booking';
import { useReveal } from '../lib/motion';
import RoadBackground, { useRoadPanel } from './RoadBackground';

const ROAD = {
  glowX: '78%',
  dash: 'M-40 625C225 575 335 436 562 446S902 615 1122 536 1362 316 1480 276',
  lines: [
    { d: 'M-40 610C220 560 330 420 560 430S900 600 1120 520 1360 300 1480 260', width: 1.4, delay: 0 },
    { d: 'M-40 640C230 590 340 452 565 462S905 630 1125 552 1365 332 1480 292', width: 1.4, delay: 0.18 },
    { d: 'M-60 210C160 260 300 150 470 170S760 300 960 240 1260 80 1500 120', width: 1, delay: 0.36 },
    { d: 'M200 760C330 640 520 690 690 610S980 470 1200 520', width: 1, delay: 0.54 },
  ],
};

/** "Book it your way": All-in, Self-drive, Unit and Driver Only. */
export default function ServiceOptions() {
  const { setInquiry } = useBooking();
  const section = useRef<HTMLElement>(null);
  const head = useRef<HTMLDivElement>(null);
  const cards = useRef<HTMLDivElement>(null);
  useRoadPanel(section);
  useReveal(head, ':scope > .label, :scope > h2');
  useReveal(cards, ':scope > article');

  return (
    <section ref={section} id="services" className="road-panel on-dark">
      <RoadBackground id="rs-m0" {...ROAD} />
      <div ref={head} className="wrap section">
        <span className="label">Service options</span>
        <h2>Book it your way.</h2>
        <div ref={cards} className="mt-8 grid grid-cols-3 gap-4 max-tab:grid-cols-1 max-tab:gap-6">
          {SERVICE_OPTIONS.map(o => (
            <article
              key={o.title}
              className="flex flex-col items-start rounded-[22px] border border-[#48484a] bg-[#19191b] p-6 motion-safe:transition-[translate,box-shadow] motion-safe:duration-(--hover-time) motion-safe:ease-shama motion-safe:[@media(hover:hover)]:hover:-translate-y-[3px] motion-safe:[@media(hover:hover)]:hover:shadow-[0_6px_16px_#0001]"
            >
              <h3>{o.title}</h3>
              <p className="mt-2.5 mb-[22px] text-[#d1d1d1]">{o.text}</p>
              <a className="btn arrow-right mt-auto" href={o.href} onClick={o.trip ? () => setInquiry(o.trip!) : undefined}>
                {o.cta}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
