import { useEffect, useRef } from 'react';

/** Thin reading-progress bar fixed at the very top of the page (0% at the top, 100% at the bottom). */
export default function ScrollProgress() {
  const fill = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    let queued = false;
    const update = () => {
      queued = false;
      const room = root.scrollHeight - innerHeight;
      const done = room > 0 ? Math.min(Math.max(scrollY / room, 0), 1) : 0;
      if (fill.current) fill.current.style.transform = `scaleX(${done})`;
    };
    const request = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
    addEventListener('scroll', request, { passive: true });
    addEventListener('resize', request);
    // The page grows as photos load.
    const ro = new ResizeObserver(request);
    ro.observe(document.body);
    update();
    return () => { removeEventListener('scroll', request); removeEventListener('resize', request); ro.disconnect(); };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-10 h-[3px] bg-[#e4e4e4] print:hidden" aria-hidden="true">
      <span ref={fill} className="block h-full origin-left bg-header will-change-transform" style={{ transform: 'scaleX(0)' }} />
    </div>
  );
}
