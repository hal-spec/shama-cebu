import { useEffect, useRef } from 'react';
import { clamp01, easeInOut, motionReady } from '../lib/motion';

/**
 * First screen. On desktop it fills the visible height minus the header and the service strip,
 * so both fit on the first screen. While it scrolls away (motion allowed), the photo eases
 * forward and drifts left more slowly than the page, the headline rises and fades, and a dark
 * veil deepens: a calm hand-over to the next section. Nothing is pinned.
 */
export default function Hero() {
  const hero = useRef<HTMLElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const intro = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const h = hero.current, s = scene.current, i = intro.current;
    if (!h || !s || !i || !motionReady()) return;
    h.classList.add('is-cinematic');
    let last = -1, queued = false;
    const frame = () => {
      queued = false;
      const height = h.offsetHeight || 1;
      const p = clamp01(-h.getBoundingClientRect().top / height);
      if (Math.abs(p - last) < 0.0005) return;
      last = p;
      // On phones the photo is a strip at the bottom of the hero, so it barely sinks.
      const lag = window.innerWidth <= 740 ? 0.06 : 0.22;
      s.style.transform = `translate3d(${(-2.5 * p).toFixed(3)}%, ${(p * height * lag).toFixed(1)}px, 0) scale(${(1 + 0.07 * p).toFixed(4)})`;
      i.style.transform = `translate3d(0, ${(-p * height * 0.12).toFixed(1)}px, 0)`;
      i.style.opacity = (1 - 0.85 * easeInOut(p)).toFixed(3);
      h.style.setProperty('--hero-veil', (0.5 * p).toFixed(3));
    };
    const request = () => {
      // Only work while the hero is on screen (plus one frame to settle at the end).
      if (queued || (h.getBoundingClientRect().bottom < -h.offsetHeight * 0.05 && last >= 1)) return;
      queued = true;
      requestAnimationFrame(frame);
    };
    const onResize = () => { last = -1; request(); };
    addEventListener('scroll', request, { passive: true });
    addEventListener('resize', onResize);
    frame();
    return () => { removeEventListener('scroll', request); removeEventListener('resize', onResize); };
  }, []);

  return (
    <section
      ref={hero}
      className={
        'hero on-dark relative isolate overflow-hidden bg-night text-white ' +
        'max-tab:pb-[240px] max-sm:pb-[215px] ' +
        'tab:flex tab:min-h-[max(360px,calc(100svh_-_var(--header-h,64px)_-_var(--strip-h)))] tab:items-center'
      }
    >
      <div
        ref={scene}
        className={
          'hero-scene absolute inset-[0_0_0_38%] -z-1 ' +
          'bg-[image:linear-gradient(90deg,#101012,transparent_35%),url(/cebu-hero.webp)] bg-cover bg-center bg-no-repeat ' +
          'max-tab:inset-[auto_0_0] max-tab:h-[43%] max-tab:bg-[image:linear-gradient(#101012,transparent_24%),url(/cebu-hero.webp)] max-tab:bg-position-[50%_61%] max-sm:h-[37%]'
        }
      />
      <div className="wrap tab:flex-[0_1_auto]">
        <div
          ref={intro}
          className="hero-intro w-[min(46%,530px)] py-[clamp(64px,7vw,110px)] tab:py-[clamp(18px,5vh,96px)] max-tab:w-full max-tab:pt-[42px] max-tab:pb-4"
        >
          <h1 className="text-[clamp(3.2rem,4.8vw,5.4rem)] leading-[1.03] font-semibold tracking-[-.065em] tab:text-[clamp(2.4rem,min(max(4.8vw,3.2rem),8.4vh),5.4rem)]">
            <span className="hero-kicker mb-3 block text-[.875rem] leading-[1.6] font-medium tracking-[.01em] text-[#c6c6c8] tab:mb-[clamp(6px,1.2vh,12px)]">
              Cebu, Philippines · Car &amp; van rental with driver
            </span>{' '}
            <span className="hero-line block"><span>Your journey.</span></span>{' '}
            <span className="hero-line block"><span>Our home.</span></span>{' '}
            <span className="hero-line block">
              <span><em className="text-[#bebec1] not-italic">The <span className="hero-shine">SHAMA</span> way.</em></span>
            </span>
          </h1>
          <p className="hero-copy my-6 max-w-[420px] text-[1.08rem] text-[#dadada] tab:[@media(max-height:720px)]:mt-3 tab:[@media(max-height:720px)]:mb-[18px] tab:[@media(max-height:720px)]:leading-[1.5]">
            Car and van rental in Cebu with a local driver, or take the wheel yourself. From Mactan airport transfers to full-day tours, in a premium sedan or spacious van.
          </p>
          <div className="hero-actions flex flex-wrap items-center gap-2.5 max-tab:gap-2">
            <a className="btn btn-glow arrow-right" href="#contact">Check availability</a>
            <a className="btn-outline arrow-down" href="#fleet">Explore the fleet</a>
          </div>
        </div>
      </div>
    </section>
  );
}
