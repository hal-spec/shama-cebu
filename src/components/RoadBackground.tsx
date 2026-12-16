import { useEffect, type RefObject } from 'react';

type Line = { d: string; width: number; delay: number };
type Props = { id: string; glowX: string; lines: Line[]; dash: string };


/** Faint road lines behind a dark section. They draw themselves once, when the section comes into view. */
export default function RoadBackground({ id, glowX, lines, dash }: Props) {
  return (
    <div className="road-bg" aria-hidden="true" style={{ '--glow-x': glowX } as React.CSSProperties}>
      <svg viewBox="0 0 1440 720" preserveAspectRatio="xMidYMid slice" focusable="false">
        <defs>
          <mask id={id} maskUnits="userSpaceOnUse" x="0" y="0" width="1440" height="720">
            <path className="road-line road-mask" pathLength={1} style={{ '--d': '0.35s' } as React.CSSProperties} stroke="#fff" strokeWidth="10" d={dash} />
          </mask>
        </defs>
        {lines.map(l => (
          <path key={l.d} className="road-line" pathLength={1} style={{ '--d': `${l.delay.toFixed(2)}s` } as React.CSSProperties} strokeWidth={l.width} d={l.d} />
        ))}
        <path className="road-dash" mask={`url(#${id})`} d={dash} />
      </svg>
    </div>
  );
}

/** Adds .is-drawn to a .road-panel section once 18% of it is on screen. */
export function useRoadPanel(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) { el.classList.add('is-drawn'); return; }
    const io = new IntersectionObserver(entries => {
      if (entries.some(e => e.isIntersecting)) { io.disconnect(); el.classList.add('is-drawn'); }
    }, { threshold: 0.18 });
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
}
