import { useEffect, useRef, useState } from 'react';
import { track } from '../../lib/analytics';
import { useBooking } from '../../lib/booking';
import { clamp, motionAllowed } from '../../lib/motion';
import Dialog from '../Dialog';
import art from './journey-art.svg.txt?raw';

/*
 * The SHAMA Journey. Four illustrated scenes: city, mountains, coastline, fleet. The floating
 * "SHAMA Journey" tab opens it full-screen; it plays once on a timer (about 5 seconds) and rests
 * on the final scene with its buttons. Close (×, Esc) returns the visitor to the same place on
 * the page. With "reduce motion" the tab shows the still version of the scene instead.
 * Off switch: <html data-journey="off">.
 */
const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2);
const out = (x: number) => 1 - (1 - x) ** 3;
const seg = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
const SCENES = 3; // gaps between the four resting points: p = 0, 1/3, 2/3, 1
// [in-start, in-end, out-start, out-end] in scene progress; line 1 enters with the opening.
const LINES: [number | null, number | null, number, number][] = [[null, null, 0.05, 0.11], [0.2, 0.28, 0.38, 0.44], [0.53, 0.61, 0.71, 0.77], [0.82, 0.9, 2, 2]];
const SCENE_NAMES = ['city', 'mountains', 'coastline', 'finale'];
const LINEUP_TALL = ['translate(560,0) scale(.4)', 'translate(800,0) scale(.4)', 'translate(1042,0) scale(.4)'];
// Timeline (ms): the opening (road line, curtain, car) runs 0–1400; then each scene holds briefly
// and glides to the next; it ends resting on the final scene. It never replays by itself.
const ENTRY = 1400, FIRST = 1500, GLIDE = 650, HOLD = 450;
const END = FIRST + SCENES * GLIDE + (SCENES - 1) * HOLD;

function progressAt(t: number): [number, number] {
  const q = clamp(t / ENTRY);
  let p = 0;
  for (let i = 0; i < SCENES; i++) {
    const start = FIRST + i * (GLIDE + HOLD);
    if (t >= start) p = (i + ease(clamp((t - start) / GLIDE))) / SCENES;
  }
  return [q, p];
}

export default function Journey() {
  const { openBooking } = useBooking();
  const [enabled, setEnabled] = useState(false);
  const [still, setStill] = useState(true);
  const [open, setOpen] = useState(false);
  const section = useRef<HTMLElement>(null);
  const tab = useRef<HTMLButtonElement>(null);
  const scene = useRef<{ frame: (q: number, p: number) => void; fit: () => void } | null>(null);
  const run = useRef(0);
  const now = useRef<[number, number]>([1, 1]);
  const savedY = useRef(0);
  const keepPlace = useRef(false);

  useEffect(() => {
    if (document.documentElement.dataset.journey === 'off') return;
    setEnabled(true);
    setStill(!motionAllowed());
  }, []);

  // Phones: the pill tucks away while scrolling down (so it never sits on content) and returns on scroll up.
  useEffect(() => {
    const el = tab.current;
    if (!enabled || !el) return;
    let lastY = scrollY;
    const onScroll = () => {
      const y = scrollY;
      if (Math.abs(y - lastY) < 8) return; // ignore jitter and tiny nudges
      el.classList.toggle('is-tucked', y > lastY && y > innerHeight * 0.6);
      lastY = y;
    };
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, [enabled]);

  // Wire the scene drawing once, when the dialog's content first exists.
  useEffect(() => {
    const root = section.current;
    if (!enabled || !root) return;
    const $ = <T extends Element>(s: string) => root.querySelector<T>(s)!;
    const $$ = <T extends Element>(s: string) => [...root.querySelectorAll<T>(s)];
    const svg = $<SVGSVGElement>('.jy-art'), curtain = $<HTMLElement>('.journey-curtain'), cta = $<HTMLElement>('.journey-cta');
    const lines = $$<HTMLElement>('.journey-lines li');
    const wipeA = $('.jy-wipe-a'), wipeB = $('.jy-wipe-b'), seam = $('.jy-seam'), veil = $('.jy-veil');
    const far = $$('.jy-far'), mid = $$('.jy-mid'), near = $$('.jy-near');
    const drives = $$('.jy-drive'), lineup = $$<SVGGElement>('.jy-lineup > g');
    const LINEUP_WIDE = lineup.map(g => g.getAttribute('transform')!);
    let lineupBase = LINEUP_WIDE, carX = 640;

    const frame = (q: number, p: number) => {
      // q: 0→1 during the opening. p: 0→1 across the scenes.
      curtain.style.setProperty('--draw', out(seg(q, 0.15, 0.5)).toFixed(3));
      curtain.style.setProperty('--split', ease(seg(q, 0.45, 0.92)).toFixed(3));
      curtain.style.setProperty('--line', (1 - seg(q, 0.75, 0.9)).toFixed(3));
      curtain.style.visibility = q >= 0.99 ? 'hidden' : 'visible';

      far.forEach(g => g.setAttribute('transform', `translate(${(-p * 380).toFixed(1)} 0)`));
      mid.forEach(g => g.setAttribute('transform', `translate(${(-p * 900).toFixed(1)} 0)`));
      near.forEach(g => g.setAttribute('transform', `translate(${(-p * 2000).toFixed(1)} 0)`));

      const a = ease(seg(p, 0.08, 0.25)), b = ease(seg(p, 0.41, 0.58));
      wipeA.setAttribute('x', (1600 * (1 - a)).toFixed(1));
      wipeB.setAttribute('x', (1600 * (1 - b)).toFixed(1));
      const active = a > 0 && a < 1 ? a : b > 0 && b < 1 ? b : null;
      seam.setAttribute('opacity', active === null ? '0' : Math.sin(Math.PI * active).toFixed(3));
      if (active !== null) seam.setAttribute('transform', `translate(${(1600 * (1 - active)).toFixed(1)} 0)`);

      // Final scene: the scenery steps back so the fleet and the call to action lead.
      veil.setAttribute('opacity', (ease(seg(p, 0.74, 0.86)) * 0.72).toFixed(3));

      const enter = out(seg(q, 0.55, 1)), leave = ease(seg(p, 0.72, 0.85));
      const x = carX - (1 - enter) * 1100 + leave * 1250;
      drives.forEach(g => g.setAttribute('transform', `translate(${x.toFixed(1)} 700)`));

      lineup.forEach((g, i) => {
        const k = out(seg(p, 0.78 + i * 0.03, 0.88 + i * 0.03));
        g.style.opacity = k.toFixed(3);
        g.setAttribute('transform', `${lineupBase[i]} translate(0 ${((1 - k) * 60).toFixed(1)})`);
      });

      lines.forEach((li, i) => {
        const [s, e, os, oe] = LINES[i];
        const k = s === null ? out(seg(q, 0.7, 1)) : out(seg(p, s, e!));
        const o = ease(seg(p, os, oe));
        li.style.opacity = k > 0 ? (1 - o).toFixed(3) : '0';
        li.style.clipPath = `inset(-20% 0 ${((1 - k) * 100).toFixed(1)}% 0)`;
        li.style.transform = `translateY(${((1 - k) * 45 - o * 30).toFixed(1)}px)`;
      });
      const c = out(seg(p, 0.88, 0.96));
      cta.style.opacity = c.toFixed(3);
      cta.style.transform = `translateY(${((1 - c) * 16).toFixed(1)}px)`;
    };

    const fit = () => {
      const portrait = innerWidth / innerHeight < 1;
      svg.setAttribute('viewBox', portrait ? '420 160 760 740' : '0 0 1600 900');
      svg.setAttribute('preserveAspectRatio', portrait ? 'xMidYMax meet' : 'xMidYMax slice');
      lineupBase = portrait ? LINEUP_TALL : LINEUP_WIDE;
      carX = portrait ? 800 : 640; // keep the whole vehicle inside the narrower phone frame
    };
    scene.current = { frame, fit };
  }, [enabled]);

  // Keep the framing right if the window is resized or rotated while playing.
  useEffect(() => {
    if (!open || still) return;
    const onResize = () => { scene.current?.fit(); scene.current?.frame(...now.current); };
    addEventListener('resize', onResize);
    return () => removeEventListener('resize', onResize);
  }, [open, still]);

  // Analytics: which scenes visitors actually reach (once each).
  const reported = useRef(new Set<number>());
  const report = (p: number) => {
    const reached = Math.floor(p * SCENES + 0.02);
    for (let i = 0; i <= Math.min(reached, SCENES); i++) {
      if (reported.current.has(i)) continue;
      reported.current.add(i);
      track('journey_scene', { scene: SCENE_NAMES[i], scene_number: i + 1 });
    }
  };

  const play = () => {
    const id = ++run.current;
    const start = performance.now();
    const step = (time: number) => {
      if (id !== run.current) return;
      const t = time - start;
      now.current = progressAt(t);
      scene.current?.frame(...now.current);
      report(now.current[1]);
      if (t < END) requestAnimationFrame(step);
      else { now.current = [1, 1]; scene.current?.frame(1, 1); }
    };
    requestAnimationFrame(step);
  };

  const openPlayer = () => {
    savedY.current = scrollY;
    keepPlace.current = false;
    document.documentElement.classList.add('journey-player-open');
    if (!still) { scene.current?.fit(); now.current = [0, 0]; scene.current?.frame(0, 0); }
    setOpen(true);
    track('journey_open');
    if (!still) play();
  };

  const onClosed = () => {
    run.current++;
    setOpen(false);
    document.documentElement.classList.remove('journey-player-open');
    if (!keepPlace.current) {
      window.scrollTo({ top: savedY.current, behavior: 'instant' });
      tab.current?.focus({ preventScroll: true });
    }
  };

  if (!enabled) return null;
  return (
    <>
      <button ref={tab} className="journey-tab" type="button" aria-haspopup="dialog" aria-controls="journey-player" onClick={openPlayer}>
        <svg className="size-3.5 flex-none" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" focusable="false"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg>
        <span className="journey-tab-label">SHAMA Journey</span>
      </button>
      <Dialog open={open} onClose={onClosed} id="journey-player" className="journey-player" labelledBy="journey-title">
        <button type="button" className="journey-close" aria-label="Close the SHAMA Journey" autoFocus onClick={() => setOpen(false)}>×</button>
        <section
          ref={section}
          id="shama-journey"
          className={`journey is-player ${still ? '' : 'is-live'} ${open ? 'is-onscreen' : ''}`}
          aria-labelledby="journey-title"
        >
          <div className="journey-stage">
            <svg
              className="jy-art" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false"
              dangerouslySetInnerHTML={{ __html: art }}
            />
            <div className="journey-curtain" aria-hidden="true"><span /></div>
            <div className="journey-copy">
              <h2 id="journey-title" className="journey-label">The SHAMA Journey</h2>
              <ol className="journey-lines">
                <li>From the city.</li>
                <li>To the mountains.</li>
                <li>Beyond the coastline.</li>
                <li>Wherever life takes you.</li>
              </ol>
              <div className="journey-cta">
                <p>Send your route and travel date, and we’ll send you a quote.</p>
                <div className="journey-actions">
                  <a
                    className="journey-book" href="#contact"
                    onClick={e => { e.preventDefault(); setOpen(false); openBooking(document.getElementById('open-booking')); }}
                  >
                    Plan your journey
                  </a>
                  <a className="journey-fleet" href="#fleet" onClick={() => { keepPlace.current = true; setOpen(false); }}>See the fleet</a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </Dialog>
    </>
  );
}
