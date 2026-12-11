// Inline SVG icons, drawn on a 24px grid unless noted. All are decorative (aria-hidden).
import type { SVGProps } from 'react';

type P = SVGProps<SVGSVGElement>;
const line = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.65, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

export const PhoneIcon = (p: P) => (
  <svg viewBox="0 0 24 24" width="22" height="22" {...line} aria-hidden="true" {...p}>
    <path d="M6 3h3l2 5-2 2a16 16 0 0 0 5 5l2-2 5 2v3a3 3 0 0 1-3 3A20 20 0 0 1 3 6a3 3 0 0 1 3-3Z" />
  </svg>
);

export const ViberIcon = (p: P) => (
  <svg viewBox="0 0 24 24" width="22" height="22" {...line} aria-hidden="true" {...p}>
    <path d="M5 4q7-3 14 0 4 7 0 14-3 2-8 2l-4 3v-4q-5-1-5-8 0-5 3-7Z" />
    <path d="M8 8q-1 5 6 8l2-2-3-2-1 1-2-2 1-1-2-3Z" />
    <path d="M13 6q4 0 5 5" />
  </svg>
);

export const MailIcon = (p: P) => (
  <svg viewBox="0 0 24 24" width="22" height="22" {...line} aria-hidden="true" {...p}>
    <rect x="2" y="4" width="20" height="16" rx="3" />
    <path d="m3 6 9 7 9-7" />
  </svg>
);

export const FacebookIcon = (p: P) => (
  <svg viewBox="0 0 24 24" width="22" height="22" {...line} aria-hidden="true" {...p}>
    <path fill="currentColor" stroke="none" d="M14 22v-9h3l.5-3H14V8c0-1.1.4-1.6 1.8-1.6H18V3.5c-.7-.2-1.7-.3-2.6-.3-3 0-4.6 1.8-4.6 4.8v2H8v3h2.8v9Z" />
  </svg>
);

export const InstagramIcon = (p: P) => (
  <svg viewBox="0 0 24 24" width="22" height="22" {...line} aria-hidden="true" {...p}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.2" cy="6.8" r=".9" fill="currentColor" stroke="none" />
  </svg>
);

export const ArrowRight = (p: P) => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false" {...p}>
    <path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** ↗ on a 16px grid */
export const ArrowUpRight = (p: P) => (
  <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true" focusable="false" {...p}>
    <path d="M5 11 11 5M6 5h5v5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const PenIcon = (p: P) => (
  <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false" {...p}>
    <path d="M4 20h4L19 9l-4-4L4 16v4zM13.5 6.5l4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const GoogleLogo = (p: P) => (
  <svg viewBox="0 0 48 48" width="16" height="16" aria-hidden="true" focusable="false" {...p}>
    <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.6 5.4 2.6 13.2l7.9 6.2C12.4 13.6 17.7 9.5 24 9.5z" />
    <path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.4 5.7c4.3-4 6.9-9.9 6.9-17.1z" />
    <path fill="#FBBC05" d="M10.5 28.6c-.5-1.4-.8-3-.8-4.6s.3-3.2.8-4.6l-7.9-6.2C.9 16.5 0 20.1 0 24s.9 7.5 2.6 10.8l7.9-6.2z" />
    <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.4-5.7c-2.1 1.4-4.8 2.3-8.5 2.3-6.3 0-11.6-4.2-13.5-9.9l-7.9 6.2C6.6 42.6 14.6 48 24 48z" />
  </svg>
);

const spec = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
export const SeatsIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4.5 20a7.5 7.5 0 0 1 15 0" {...spec} /></svg>
);
export const LuggageIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path d="M6 8h12a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1ZM9 8V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V8M9 12v5M15 12v5" {...spec} /></svg>
);
export const CarIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path d="M3 16v-3.5l2.2-4.4A2 2 0 0 1 7 7h10a2 2 0 0 1 1.8 1.1L21 12.5V16a1 1 0 0 1-1 1h-1M5 17H4a1 1 0 0 1-1-1M3 12.5h18M7 17a2 2 0 1 0 4 0 2 2 0 0 0-4 0ZM15 17a2 2 0 1 0 4 0 2 2 0 0 0-4 0ZM11 17h4" {...spec} /></svg>
);
export const SeatIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path d="M7 4h6a2 2 0 0 1 2 2v7H7V4ZM5 13h12a2 2 0 0 1 2 2v1H5v-3ZM7 16v4M17 16v4" {...spec} /></svg>
);
