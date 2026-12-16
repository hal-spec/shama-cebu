import { useRef, type ReactNode } from 'react';
import BookingDialog from '../components/BookingDialog';
import Footer from '../components/Footer';
import Header from '../components/Header';
import { useBooking } from '../lib/booking';
import { useReveal } from '../lib/motion';

/**
 * Layout for the pages other than home (services, About, Contact, Booking Terms, Privacy Policy):
 * the site header, footer and booking panel around the page, which brings its own title block and
 * body (components/SubPage). "/#book" links open the booking panel in place.
 */
export default function InfoPage({ children }: { children: ReactNode }) {
  const main = useRef<HTMLElement>(null);
  const { openBooking } = useBooking();
  // Only the title block fades up; text people jump to ("On this page") is never hidden.
  useReveal(main, '.doc-hero .wrap > *');
  return (
    <>
      <a className="absolute -top-16 left-3 z-40 rounded-lg bg-white px-3.5 py-2.5 font-semibold text-ink no-underline focus:top-3" href="#content">
        Skip to content
      </a>
      <Header home={false} />
      <main
        ref={main}
        className="doc"
        id="content"
        onClick={e => {
          const a = (e.target as Element).closest<HTMLAnchorElement>('a[href="/#book"]');
          if (!a) return;
          e.preventDefault();
          openBooking(a, undefined, location.pathname.startsWith('/self-drive') ? 'Self-drive' : undefined);
        }}
      >
        {children}
      </main>
      <Footer home={false} />
      <BookingDialog />
    </>
  );
}
