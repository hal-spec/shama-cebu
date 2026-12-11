import { useBooking } from '../lib/booking';
import ContactReach from './ContactReach';
import Dialog from './Dialog';
import QuoteForm from './QuoteForm';

/** "Book your ride": the trip quote form, then the contact icons. */
export default function BookingDialog() {
  const { open, onBookingClosed } = useBooking();
  return (
    <Dialog
      open={open}
      onClose={onBookingClosed}
      id="booking"
      labelledBy="booking-title"
      className="panel m-auto max-h-[88dvh] w-[min(480px,calc(100%_-_26px))] overflow-auto overscroll-contain rounded-[26px] border border-[#414143] bg-night p-[clamp(20px,4vw,32px)] text-[#fafafa] shadow-[0_20px_90px_#0005]"
    >
      <div className="mb-2 flex items-center justify-between">
        <span className="label m-0 text-[#b2b2b5]">SHAMA Travel and Tours</span>
        <form method="dialog">
          <button className="size-[42px] cursor-pointer rounded-full border border-[#515151] bg-[#252525] font-[Arial] text-[1.6rem] leading-none text-[#fafafa]" aria-label="Close booking options" autoFocus>
            ×
          </button>
        </form>
      </div>
      <h2 id="booking-title" className="text-[2.3rem]">Book your <em className="font-[inherit] text-[#bebec1] not-italic">ride.</em></h2>
      <p className="mt-3 mb-[18px] text-[#b2b2b5]">Tell us about your trip and we’ll send you a quote.</p>
      <QuoteForm />
      <p className="mt-[22px] border-t border-[#333336] pt-[18px] text-[.875rem] text-[#b2b2b5]">Or reach our team directly:</p>
      <div className="mt-3">
        <ContactReach variant="panel" />
      </div>
    </Dialog>
  );
}
