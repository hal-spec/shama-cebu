import { useRef, type ReactNode } from 'react';
import { useReveal } from '../lib/motion';

/** Layout for the service pages, Booking Terms and Privacy Policy: one readable column. */
export default function InfoPage({ className, children }: { className: string; children: ReactNode }) {
  const main = useRef<HTMLElement>(null);
  useReveal(main);
  return (
    <>
      <a className="absolute -top-16 left-3 z-30 rounded-lg bg-white px-3.5 py-2.5 font-semibold text-[#111] no-underline focus:top-3" href="#content">
        Skip to content
      </a>
      <main ref={main} className={className} id="content">
        {children}
      </main>
    </>
  );
}
