import { PHONES, QUOTE_PHONE } from '../data/contact';
import { useBooking } from '../lib/booking';
import Dialog from './Dialog';
import QuoteForm from './QuoteForm';

const VIBER = PHONES.find(p => p.e164 === QUOTE_PHONE)!;
const pad = 'px-[clamp(20px,4.5vw,40px)]';
const bleed = '-mx-[clamp(20px,4.5vw,40px)]';

/**
 * "Book your ride": a centered modal (full screen on phones) that scrolls inside, with a sticky
 * header (logo, close) and the trip quote form, whose "Request a Quote" bar sticks to the bottom.
 * Scroll lock, backdrop, open/close motion, Esc and focus return come from Dialog and motion.css.
 */
export default function BookingDialog() {
  const { open, onBookingClosed } = useBooking();
  return (
    <Dialog
      open={open}
      onClose={onBookingClosed}
      id="booking"
      labelledBy="booking-title"
      className={`panel m-auto max-h-[90dvh] w-[min(720px,calc(100%-48px))] max-w-none overflow-auto overscroll-contain rounded-[20px] border border-[#2c2c2e] bg-[#0f0f10] ${pad} scroll-pt-24 scroll-pb-44 font-jakarta text-paper shadow-[0_30px_100px_#000a] max-sm:h-dvh max-sm:max-h-dvh max-sm:w-full max-sm:rounded-none max-sm:border-0`}
    >
      <div className={`sticky top-0 z-2 ${bleed} ${pad} flex items-center justify-between bg-[#0f0f10]/92 pt-[max(16px,env(safe-area-inset-top))] pb-4 backdrop-blur-md`}>
        <span className="flex items-center gap-2.5 text-[.875rem] font-semibold tracking-[-.01em] text-[#e8e8e8]">
          <img className="h-9 w-auto invert" src="/shama-bird-black.webp" width={211} height={240} alt="" decoding="async" />
          SHAMA Travel and Tours
        </span>
        <form method="dialog">
          <button
            className="grid size-10 cursor-pointer place-items-center rounded-full border border-white/15 bg-white/6 text-[#d8d8da] motion-safe:transition-colors hover:border-white/35 hover:bg-white/12 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper"
            aria-label="Close booking"
            autoFocus
          >
            <svg viewBox="0 0 24 24" width="18" height="18" className="fill-none stroke-current stroke-2 [stroke-linecap:round]" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
          </button>
        </form>
      </div>
      <h2 id="booking-title" className="mt-2 text-[clamp(1.875rem,4vw,2.375rem)] leading-[1.1] font-bold tracking-[-.025em]">Book your ride.</h2>
      <p className="mt-2 text-[.9375rem] text-[#a9a9ad]">Tell us about your trip and we’ll send you a quote.</p>
      <p className="mt-1.5 text-[.8125rem] text-[#8d8d91]">
        Prefer to talk?{' '}
        <a className="font-medium text-[#d8d8da] tabular-nums underline-offset-3 hover:underline" href={`tel:${PHONES[0].e164}`}>{PHONES[0].display}</a>
        {' · '}Viber{' '}
        <a className="font-medium text-[#d8d8da] tabular-nums underline-offset-3 hover:underline" href={`viber://chat?number=${encodeURIComponent(VIBER.e164)}`}>{VIBER.display}</a>
      </p>
      <QuoteForm pad={pad} bleed={bleed} />
    </Dialog>
  );
}
