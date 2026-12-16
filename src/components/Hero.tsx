import { useEffect, useRef } from 'react';
import { FACEBOOK, INSTAGRAM, PHONES } from '../data/contact';
import { clamp01, motionReady } from '../lib/motion';
import { FacebookIcon, InstagramIcon, PhoneIcon } from './icons';

/**
 * First screen (styles in styles/hero.css): the photo, a giant "SHAMA" behind the van, and a bar with the tagline, "Explore the fleet" and contact icons.
 * While it scrolls away (motion allowed): the photo and van drift down slowly, the word rises
 * faster, the bar lifts and fades, and the photo dissolves into the next section.
 */
export default function Hero() {
  const hero = useRef<HTMLElement>(null);
  const photo = useRef<HTMLImageElement>(null);
  const front = useRef<HTMLImageElement>(null);
  const word = useRef<HTMLParagraphElement>(null);
  const sub = useRef<HTMLParagraphElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const h = hero.current;
    if (!h || !motionReady()) return;
    let last = -1, queued = false;
    const frame = () => {
      queued = false;
      const height = h.offsetHeight || 1;
      const p = clamp01(-h.getBoundingClientRect().top / height);
      if (Math.abs(p - last) < 0.0005) return;
      last = p;
      const scene = `translate3d(0, ${(p * height * 0.32).toFixed(1)}px, 0) scale(${(1 + 0.06 * p).toFixed(4)})`;
      photo.current!.style.transform = scene;
      front.current!.style.transform = scene; // must match the photo exactly
      for (const el of [word.current!, sub.current!]) {
        el.style.transform = `translate3d(0, ${(-p * height * 0.28).toFixed(1)}px, 0)`;
        el.style.opacity = (1 - clamp01(p / 0.13)).toFixed(3); // gone before the (tall) word reaches the header
      }
      bar.current!.style.transform = `translate3d(0, ${(-p * height * 0.12).toFixed(1)}px, 0)`;
      bar.current!.style.opacity = (1 - clamp01(p / 0.45)).toFixed(3);
      h.style.setProperty('--p', p.toFixed(3));
    };
    const request = () => {
      if (queued || (last >= 1 && h.getBoundingClientRect().bottom < 0)) return;
      queued = true;
      requestAnimationFrame(frame);
    };
    const onResize = () => { last = -1; request(); };
    addEventListener('scroll', request, { passive: true });
    addEventListener('resize', onResize);
    frame();
    return () => { removeEventListener('scroll', request); removeEventListener('resize', onResize); };
  }, []);

  const icon =
    'grid size-12 place-items-center rounded-full border border-white/25 text-white no-underline [&_svg]:size-[21px] ' +
    'hover:bg-white hover:text-ink motion-safe:transition-colors motion-safe:duration-(--hover-time) focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2';

  return (
    <section ref={hero} className="hero on-dark" aria-labelledby="hero-title">
      <div className="hero-box">
        <img
          ref={photo} className="hero-photo" src="/hero-photo.webp" width={2200} height={1228} fetchPriority="high"
          alt="A black van driving across a cable-stayed bridge over the sea"
        />
        <p ref={word} className="hero-word" aria-hidden="true">SH<img className="hero-bird" src="/shama-bird-black.webp" width={211} height={240} alt="" />MA</p>
        <p ref={sub} className="hero-sub" aria-hidden="true"><span>TRAVEL</span><span>&amp; TOURS</span></p>
        <img ref={front} className="hero-front" src="/hero-front.webp" width={2200} height={1228} alt="" />
      </div>

      <div ref={bar} className="hero-bar">
        <div className="wrap grid grid-cols-[1fr_auto_1fr] items-end gap-6 max-tab:grid-cols-1 max-tab:gap-5">
          <div className="max-w-[440px]">
            <h1 id="hero-title" className="font-jakarta text-[clamp(1.625rem,2.5vw,2.375rem)] leading-[1.08] font-bold tracking-[-.02em] [word-spacing:.1em]">
              Premium rides, your way.
            </h1>
            <p className="mt-3.5 max-w-[38ch] font-jakarta text-[clamp(.9375rem,1.05vw,1rem)] leading-[1.65] font-normal [word-spacing:.06em] text-pretty text-[#d2d2d4]">
              From airport transfers to Cebu getaways, travel in comfort with a local driver or take the wheel yourself.
            </p>
          </div>
          <a
            href="#fleet"
            className={
              // Glass: the photo shows through, blurred, behind a frosted fill and a fine light edge.
              'group justify-self-center inline-flex min-h-13 items-center gap-2.5 rounded-full border border-white/40 bg-white/14 px-8 text-base font-semibold tracking-[-.005em] text-white no-underline backdrop-blur-md backdrop-saturate-150 shadow-[inset_0_1px_0_rgb(255_255_255/.35),0_8px_30px_rgb(0_0_0/.3)] ' +
              'hover:bg-white/24 hover:border-white/60 motion-safe:transition-colors motion-safe:duration-(--hover-time) focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-3 max-tab:justify-self-stretch max-tab:justify-center'
            }
          >
            Explore the fleet
            <span aria-hidden="true" className="motion-safe:transition-[translate] motion-safe:duration-(--hover-time) group-hover:translate-x-1">→</span>
          </a>
          <div className="flex justify-self-end gap-2.5 max-tab:justify-self-start">
            <a className={icon} href={`tel:${PHONES[0].e164}`} aria-label={`Call SHAMA at ${PHONES[0].display}`}><PhoneIcon /></a>
            <a className={icon} href={FACEBOOK} aria-label="SHAMA Travel and Tours on Facebook"><FacebookIcon /></a>
            <a className={icon} href={INSTAGRAM} aria-label="SHAMA Travel and Tours on Instagram"><InstagramIcon /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
