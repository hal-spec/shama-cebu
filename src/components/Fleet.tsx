import { useRef, useState } from 'react';
import { FLEET, modeLabel, type Vehicle } from '../data/fleet';
import { useReveal } from '../lib/motion';
import { ArrowRight, LuggageIcon, SeatsIcon } from './icons';
import VehicleDialog from './VehicleDialog';

/**
 * Six vehicles as photo tiles (four across on desktop, the last two centred beneath) with seats, luggage and the
 * starting rate on each tile. Each vehicle's full details are also in the page
 * as a visually hidden list (for screen readers and search engines), and open in the
 * "Vehicle details" panel when the vehicle is clicked.
 * With motion, once: each card rises in while its photo settles from a slight zoom (effects.css). --c is the
 * card's column, so a row sweeps left to right whichever way the grid wraps.
 */
export default function Fleet() {
  const [selected, setSelected] = useState<Vehicle | null>(null);
  const [open, setOpen] = useState(false);
  const openers = useRef(new Map<string, HTMLButtonElement>());
  const head = useRef<HTMLDivElement>(null);
  const gallery = useRef<HTMLDivElement>(null);
  useReveal(head, ':scope > .heading');
  useReveal(gallery, ':scope > .fleet-item');

  const show = (v: Vehicle) => { setSelected(v); setOpen(true); };

  return (
    <section id="fleet">
      <div ref={head} className="wrap section pt-[clamp(24px,2.3vw,32px)]">
        <div className="heading flex flex-col items-start gap-3 xl:mx-[calc(50%-min(47vw,800px))]" /* desktop: lines up with the cards, which run wider */>
          <h2 className="display">Choose the <span className="hollow">right ride.</span></h2>
          <p className="max-w-[62ch] text-body">Explore our car and van rentals in Cebu, with flexible rental options to suit your travel needs.</p>
        </div>
        <div ref={gallery} className="mt-10 flex flex-wrap justify-center gap-x-3 gap-y-8 max-[560px]:gap-y-6 xl:mx-[calc(50%-min(47vw,800px))]" /* flex-wrap + centring puts the last row's two cards in the middle; on desktop the row runs wider than the text column */>
          {FLEET.filter(v => !v.hidden).map((v, i) => (
            <article
              key={v.name}
              style={{ '--c4': i % 4, '--c2': i % 2 } as React.CSSProperties}
              className="fleet-item group relative w-[calc((100%-2.25rem)/4)] cursor-pointer rounded-[12px] max-xl:w-[calc((100%-0.75rem)/2)] has-[.vehicle-opener:focus-visible]:outline-2 has-[.vehicle-opener:focus-visible]:outline-offset-6 has-[.vehicle-opener:focus-visible]:outline-ink"
              onClick={e => { if (!(e.target as Element).closest('a')) show(v); }}
            >
              <div className="relative aspect-4/3 overflow-hidden rounded-[12px] bg-[#e4e4e6]" /* landscape frame: the whole vehicle fits */>
                <img
                  className="block size-full object-cover transition-[scale] duration-700 ease-shama motion-reduce:transition-none group-hover:scale-[1.045] motion-reduce:group-hover:scale-100"
                  style={{ objectPosition: `center ${v.cardY ?? '50%'}` }}
                  src={v.photos[0].src} alt={v.photos[0].alt} loading="lazy" decoding="async" width={v.photos[0].width} height={v.photos[0].height}
                />
                <span
                  className="absolute right-3 bottom-3 grid size-10 place-items-center max-[560px]:right-2 max-[560px]:bottom-2 max-[560px]:size-8 rounded-full bg-white text-ink shadow-[0_4px_14px_#0002] transition-[translate,opacity] duration-(--hover-time) ease-shama motion-reduce:transition-none [@media(hover:hover)]:translate-y-1.5 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100"
                  aria-hidden="true"
                >
                  <ArrowRight />
                </span>
              </div>
              <div className="px-1 pt-3">
                <p className="text-[.875rem] text-muted max-[560px]:text-[.8125rem]">{modeLabel(v)}</p>
                <h3 className="mt-0.5 text-[clamp(1.125rem,1.35vw,1.3rem)] leading-[1.2] max-[560px]:text-base">
                  <button
                    type="button"
                    ref={el => { if (el) openers.current.set(v.name, el); }}
                    className="vehicle-opener cursor-pointer text-left [font:inherit] [letter-spacing:inherit] focus-visible:outline-none"
                    aria-haspopup="dialog" aria-controls="vehicle-details"
                  >
                    {v.name}
                  </button>
                </h3>
                <ul className="mt-2.5 grid gap-1.5 text-[.9375rem] text-[#444] max-md:text-base max-[560px]:text-[.8125rem] max-[560px]:leading-snug" aria-hidden="true">
                  <li className="flex items-center gap-2 max-[560px]:items-start max-[560px]:gap-1.5 [&_svg]:size-[18px] max-[560px]:[&_svg]:size-4 max-[560px]:[&_svg]:mt-px [&_svg]:flex-none">
                    <SeatsIcon />{v.seats.split(' · ')[0]}
                  </li>
                  <li className="flex items-center gap-2 max-[560px]:items-start max-[560px]:gap-1.5 [&_svg]:size-[18px] max-[560px]:[&_svg]:size-4 max-[560px]:[&_svg]:mt-px [&_svg]:flex-none">
                    <LuggageIcon />{v.load === 'Up to 7 standard suitcases with the rear seats up'
                      ? <span>7 suitcases<span className="max-[560px]:hidden"> (rear seats up)</span></span>
                      : v.load}
                  </li>
                </ul>
                {v.driverRate && <p className="mt-2.5 font-semibold text-ink max-[560px]:text-[.875rem]" aria-hidden="true">Rate starts at ₱{v.driverRate}</p>}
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
