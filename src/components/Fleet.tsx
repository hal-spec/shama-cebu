import { useRef, useState } from 'react';
import { FLEET, modeLabel, type Vehicle } from '../data/fleet';
import { useReveal } from '../lib/motion';
import { ArrowRight } from './icons';
import VehicleDialog from './VehicleDialog';

/**
 * Six vehicles in an open two-column gallery. Each vehicle's full details are also in the page
 * as a visually hidden list (for screen readers and search engines), and open in the
 * "Vehicle details" panel when the vehicle is clicked.
 */
export default function Fleet() {
  const [selected, setSelected] = useState<Vehicle | null>(null);
  const [open, setOpen] = useState(false);
  const openers = useRef(new Map<string, HTMLButtonElement>());
  const head = useRef<HTMLDivElement>(null);
  const gallery = useRef<HTMLDivElement>(null);
  useReveal(head, ':scope > .label, :scope > .heading');
  useReveal(gallery, ':scope > .fleet-item');

  const show = (v: Vehicle) => { setSelected(v); setOpen(true); };

  return (
    <section id="fleet" className="bg-pale">
      <div ref={head} className="wrap section pt-[clamp(24px,2.3vw,32px)]">
        <span className="label">Our fleet</span>
        <div className="heading flex flex-col items-start gap-3">
          <h2>Choose the right ride.</h2>
          <p className="max-w-[62ch] text-body">Explore our car and van rentals in Cebu, with flexible rental options to suit your travel needs.</p>
        </div>
        <div ref={gallery} className="mt-9 grid grid-cols-2 gap-x-[clamp(28px,4vw,60px)] gap-y-[30px] max-md:mt-7 max-md:grid-cols-1 max-md:gap-[34px]">
          {FLEET.filter(v => !v.hidden).map(v => (
            <article
              key={v.name}
              className="fleet-item group relative grid cursor-pointer grid-cols-[minmax(0,11fr)_minmax(0,9fr)] items-center gap-[clamp(14px,2vw,28px)] rounded-[4px] has-[.vehicle-opener:focus-visible]:outline-2 has-[.vehicle-opener:focus-visible]:outline-offset-8 has-[.vehicle-opener:focus-visible]:outline-[#111] max-lg:grid-cols-1 max-lg:items-start max-lg:gap-2.5"
              onClick={e => { if (!(e.target as Element).closest('a')) show(v); }}
            >
              <div className="aspect-16/10 overflow-hidden rounded-[10px] max-md:aspect-video">
                <img
                  className="block size-full object-cover object-[center_62%] transition-[scale] duration-600 ease-shama motion-reduce:transition-none group-hover:scale-[1.035] motion-reduce:group-hover:scale-100"
                  src={v.photos[0].src} alt={v.photos[0].alt} loading="lazy" decoding="async" width={v.photos[0].width} height={v.photos[0].height}
                />
              </div>
              <div className="grid justify-items-start gap-[5px]">
                <p className="text-[.6875rem] leading-[1.3] font-semibold tracking-[.1em] text-[#6a6a6a] uppercase max-md:text-[.8125rem] max-md:tracking-[.08em]">{modeLabel(v)}</p>
                <h3 className="m-0 text-[clamp(1.125rem,1.55vw,1.375rem)] leading-[1.2] font-semibold tracking-[-.025em] max-md:text-xl">
                  <button
                    type="button"
                    ref={el => { if (el) openers.current.set(v.name, el); }}
                    className="vehicle-opener cursor-pointer text-left [font:inherit] [letter-spacing:inherit] focus-visible:outline-none max-tab:-my-2.5 max-tab:py-2.5"
                    aria-haspopup="dialog" aria-controls="vehicle-details"
                  >
                    {v.name}
                  </button>
                </h3>
                <ArrowRight className="mt-1.5 text-ink transition-[translate] duration-320 ease-shama group-hover:translate-x-[5px] motion-reduce:transition-none" />
              </div>
              <dl className="sr">
                <dt>Type</dt><dd>{v.fullType}</dd>
                <dt>About</dt><dd>{v.about}</dd>
                <dt>Seating</dt><dd>{v.seats}</dd>
                <dt>{v.loadLabel ?? 'Luggage'}</dt><dd>{v.load}</dd>
                <dt>With driver</dt>
                <dd>{v.driverRate ? `Rate starts at ₱${v.driverRate} (All-in, Cebu City pier transfer: one pick-up or drop-off). Trips outside the city are quoted per 12 hours.` : 'Quoted on request'}</dd>
                {v.rate && <><dt>Self-drive</dt><dd>₱{v.rate} per day (24 hours)</dd></>}
              </dl>
            </article>
          ))}
        </div>
      </div>
      <VehicleDialog
        vehicle={selected}
        open={open}
        onClose={() => {
          setOpen(false);
          if (selected) openers.current.get(selected.name)?.focus({ preventScroll: true });
        }}
        returnFocusTo={() => (selected ? openers.current.get(selected.name) ?? null : null)}
      />
    </section>
  );
}
