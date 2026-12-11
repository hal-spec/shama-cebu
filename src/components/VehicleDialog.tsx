import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { Vehicle } from '../data/fleet';
import { useBooking } from '../lib/booking';
import { motionAllowed } from '../lib/motion';
import Dialog from './Dialog';
import { CarIcon, LuggageIcon, SeatIcon, SeatsIcon } from './icons';

type Props = {
  vehicle: Vehicle | null;
  open: boolean;
  onClose: () => void;
  /** Where focus goes when the booking panel opened from here closes. */
  returnFocusTo: () => HTMLElement | null;
};

/**
 * Vehicle details: photo first, then name, a few specs, the rental options side by side and one
 * "Get a quote" button that stays in view. Deposit, requirements, payment and cancellation are
 * folded into "Rental details & requirements".
 */
export default function VehicleDialog({ vehicle, open, onClose, returnFocusTo }: Props) {
  const { openBooking } = useBooking();
  const dialog = useRef<HTMLDialogElement>(null);
  const [moreOpen, setMoreOpen] = useState(false);

  useEffect(() => {
    if (open) { setMoreOpen(false); if (dialog.current) dialog.current.scrollTop = 0; }
  }, [open, vehicle]);

  const v = vehicle;
  const [seatText, featureText] = (v?.seats ?? '').split(' · ');
  const close = () => dialog.current?.close();

  return (
    <Dialog
      open={open}
      onClose={onClose}
      id="vehicle-details"
      labelledBy="vehicle-title"
      dialogRef={dialog}
      className="panel m-auto max-h-[88dvh] w-[min(600px,calc(100%_-_24px))] overflow-auto overscroll-contain rounded-[26px] border-0 bg-white p-0 text-[#161616] shadow-[0_20px_90px_#0005] max-md:max-h-[92dvh] max-md:w-[calc(100%_-_16px)] max-md:rounded-[20px]"
    >
      <form method="dialog" className="absolute top-3 right-3 z-3 m-0">
        <button className="size-10 cursor-pointer rounded-full border-0 bg-white text-[1.4rem] leading-none text-[#111] shadow-[0_1px_6px_rgba(0,0,0,.18)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111]" aria-label="Close vehicle details" autoFocus>
          ×
        </button>
      </form>
      {v && (
        <>
          <PhotoCarousel key={v.name} vehicle={v} />
          <div className="px-6 pt-5 pb-2 max-md:px-[18px] max-md:pt-4 max-md:pb-1">
            <p className="m-0 text-[.6875rem] leading-[1.3] font-semibold tracking-[.1em] text-[#6a6a6a] uppercase max-md:text-[.8125rem] max-md:tracking-[.08em]">Toyota · {v.kind}</p>
            <h2 id="vehicle-title" className="mt-1 text-[clamp(1.5rem,4.2vw,1.875rem)] leading-[1.15] tracking-[-.035em]">{v.name}</h2>
            <p className="mt-1.5 text-[.9375rem] leading-normal text-[#555] max-md:text-base">{v.about}</p>
            <ul className="mt-[18px] flex flex-wrap gap-x-[22px] gap-y-2.5 max-md:mt-3.5 max-md:grid max-md:grid-cols-2 max-md:gap-x-3.5" aria-label="Specifications">
              <Spec icon={<SeatsIcon />}>{seatText}</Spec>
              <Spec icon={<LuggageIcon />}>{v.load.replace('Up to 7 standard suitcases with the rear seats up', '7 suitcases (rear seats up)')}</Spec>
              <Spec icon={<CarIcon />}>{v.type}</Spec>
              {featureText && <Spec icon={<SeatIcon />}>{featureText}</Spec>}
            </ul>
            <RentalOptions vehicle={v} />
            <details className="mt-1" open={moreOpen} onToggle={e => setMoreOpen(e.currentTarget.open)}>
              <summary className="chevron flex min-h-12 cursor-pointer items-center justify-between text-[.9375rem] font-[550] text-[#222] focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111] max-md:text-base">
                Rental details &amp; requirements
              </summary>
              <div className="pt-0.5 pb-2.5 text-[.875rem] leading-normal text-[#444] max-md:text-base" onClick={e => { if ((e.target as Element).closest('a[href]')) close(); }}>
                <MoreDetails vehicle={v} />
              </div>
            </details>
          </div>
          <div className="sticky bottom-0 z-2 border-t border-[#eee] bg-white px-6 pt-3 pb-4 max-md:px-[18px] max-md:pt-2.5 max-md:pb-3.5">
            <button
              type="button"
              className="btn-dark w-full justify-center"
              data-booking-opener
              aria-haspopup="dialog"
              aria-controls="booking"
              onClick={() => {
                // Close the details underneath, then open the booking panel with this vehicle picked.
                close();
                openBooking(returnFocusTo(), v.name);
              }}
            >
              Get a quote
            </button>
          </div>
        </>
      )}
    </Dialog>
  );
}

function Spec({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <li className="inline-flex items-center gap-[7px] text-[.875rem] leading-[1.3] text-[#2a2a2a] max-md:text-base [&_svg]:flex-none [&_svg]:text-[#6a6a6a]">
      {icon}<span>{children}</span>
    </li>
  );
}

function RentalOptions({ vehicle: v }: { vehicle: Vehicle }) {
  const options: [string, string, string][] = [];
  if (v.rate) options.push(['Self-drive', `₱${v.rate} / day`, '24-hour rental']);
  options.push(v.driverRate
    ? ['With driver', `Rate starts at ₱${v.driverRate}`, 'City pier transfer · other trips quoted']
    : ['With driver', 'Get a quote', 'Rate depends on route and duration']);
  return (
    <div
      className={`mt-5 grid border-y border-[#e6e6e4] ${options.length > 1 ? 'grid-cols-2 max-[340px]:grid-cols-1' : 'grid-cols-1'}`}
      aria-label="Rental options" role="group"
    >
      {options.map(([name, price, note], i) => (
        <div
          key={name}
          className={`py-3.5 ${i === 0 && options.length > 1 ? 'pr-[18px] max-md:pr-3.5' : ''} ${i > 0 ? 'border-l border-[#e6e6e4] pl-[18px] max-md:pl-3.5 max-[340px]:border-t max-[340px]:border-l-0 max-[340px]:pl-0' : ''}`}
        >
          <p className="text-[.6875rem] leading-[1.3] font-semibold tracking-[.1em] text-[#6a6a6a] uppercase max-md:text-[.8125rem] max-md:tracking-[.08em]">{name}</p>
          <p className="mt-1 text-[1.0625rem] font-[650] tracking-[-.015em] text-[#111]">{price}</p>
          <p className="mt-0.5 text-[.8125rem] leading-[1.4] text-[#666] max-md:text-base">{note}</p>
        </div>
      ))}
    </div>
  );
}

function MoreDetails({ vehicle: v }: { vehicle: Vehicle }) {
  const items: [string, string[]][] = [];
  if (v.rate) {
    items.push(['Self-drive', [
      'Rates are per day of 24 hours. A 12-hour rental is available on request and quoted separately.',
      'Refundable security deposit equal to one day’s rate, returned within 7–15 business days.',
      'The driver must be at least 23 and have held a physical driver’s license for at least 2 years. Bring a valid government-issued ID, which we keep during the rental.',
      'Foreign licenses are valid for up to 90 days after arrival, with an International Driving Permit if the license isn’t in English.',
      'Self-drive vehicles stay within the Province of Cebu unless we approve otherwise in writing.',
    ]]);
  }
  items.push(['With driver', v.driverRate ? [
    'All-in includes the vehicle, a driver and fuel. Unit and driver only is also available, with fuel paid separately.',
    'The starting rate covers one Cebu City pier pick-up or drop-off. Trips outside the city are quoted per 12 hours, based on the vehicle, destination and itinerary.',
  ] : ['Send your route and travel date and we’ll send a quote.']]);
  items.push(['Booking and payment', [
    'A reservation fee of 20% of your quotation confirms the booking. We accept cash, GCash and bank transfer.',
    'Reservation fee refunds: full if you cancel at least 7 days before the trip, 50% at 3–6 days, none at 1–2 days. You may reschedule once at no charge.',
  ]]);
  return (
    <>
      {items.map(([title, lines], i) => (
        <div key={title}>
          <h3 className={`mb-1 text-[.8125rem] font-semibold text-[#111] max-md:text-base ${i ? 'mt-3' : ''}`}>{title}</h3>
          <ul className="list-disc pl-[1.1em] [&>li+li]:mt-[3px]">
            {lines.map(line => <li key={line}>{line}</li>)}
          </ul>
        </div>
      ))}
      <p className="mt-3">More in our <a href="#faq">FAQ</a> and <a href="/booking-terms/">Booking Terms</a>.</p>
    </>
  );
}

/** Every photo of the vehicle, with arrows; the old photo crossfades out as the new one slides in. */
function PhotoCarousel({ vehicle: v }: { vehicle: Vehicle }) {
  const [index, setIndex] = useState(0);
  const [ghost, setGhost] = useState<{ index: number; dir: number; key: number } | null>(null);
  const n = v.photos.length;

  const step = (dir: number) => {
    if (motionAllowed()) setGhost({ index, dir, key: Date.now() });
    setIndex(i => (i + dir + n) % n);
  };
  const photo = v.photos[index];

  return (
    <div className="relative">
      <div className="relative aspect-3/2 max-h-[46vh] w-full overflow-hidden bg-[#e9e9e8] max-md:max-h-[34vh]" aria-live="polite">
        <img
          key={ghost?.key ?? 'still'}
          className={`block size-full object-cover object-[center_60%] ${ghost ? 'photo-in' : ''}`}
          style={ghost ? ({ '--dir': ghost.dir } as React.CSSProperties) : undefined}
          src={photo.src} alt={photo.alt} width={photo.width} height={photo.height}
        />
        {ghost && (
          <img
            key={'ghost' + ghost.key}
            className="fleet-ghost block size-full object-cover object-[center_60%]"
            src={v.photos[ghost.index].src} alt="" aria-hidden="true"
            onAnimationEnd={() => setGhost(null)}
          />
        )}
        {/* Preload the rest so the arrows feel instant */}
        <div hidden>{v.photos.map(p => <img key={p.src} src={p.src} alt="" />)}</div>
      </div>
      <div className="pointer-events-none absolute inset-x-1.5 top-1/2 flex -translate-y-1/2 justify-between" role="group" aria-label={`${v.name} photos`}>
        {[-1, 1].map(dir => (
          <button
            key={dir}
            type="button"
            className="pointer-events-auto size-11 cursor-pointer border-0 bg-transparent p-0 text-[1.45rem] leading-none font-semibold text-white [text-shadow:0_1px_3px_#111,0_0_2px_#111] hover:[text-shadow:0_1px_4px_#000,0_0_2px_#000] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
            aria-label={`${dir < 0 ? 'Previous' : 'Next'} ${v.name} photo`}
            onClick={() => step(dir)}
          >
            {dir < 0 ? '<' : '>'}
          </button>
        ))}
      </div>
    </div>
  );
}
