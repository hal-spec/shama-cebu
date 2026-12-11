import { useRef, type ReactNode } from 'react';
import { useBooking } from '../lib/booking';
import { useReveal } from '../lib/motion';

type Service = { name: string; icon: ReactNode } & ({ href: string } | { trip: string });

// pathLength="1" lets the icon lines draw in with a 0→1 dash offset.
const SERVICES: Service[] = [
  {
    name: 'Airport & Port Transfers', href: '/airport-pier-transfers/',
    icon: <path pathLength={1} d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />,
  },
  {
    name: 'Cebu Tours & Provincial Trips', href: '/cebu-tour-transport/',
    icon: <path pathLength={1} d="m8 3 4 8 5-5 5 15H2L8 3z" />,
  },
  {
    name: 'Corporate Transportation', trip: 'Corporate transportation',
    icon: <><path pathLength={1} d="M4 7h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2z" /><path pathLength={1} d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" /><path pathLength={1} d="M2 13h20" /></>,
  },
  {
    name: 'Weddings & Special Events', trip: 'Wedding and special event transportation',
    icon: <><circle pathLength={1} cx="9" cy="15" r="6" /><circle pathLength={1} cx="15" cy="15" r="6" /><path pathLength={1} d="M7.5 4.5 9 2.5l1.5 2L9 6.5z" /></>,
  },
];

/** The four services as icons, right under the hero. Their lines trace themselves in once. */
export default function ServiceStrip() {
  const { openBooking, setInquiry } = useBooking();
  const row = useRef<HTMLDivElement>(null);
  useReveal(row, ':scope > .service-link');

  return (
    <nav className="bg-white" id="packages" aria-label="Our services">
      <div
        ref={row}
        className="wrap grid grid-cols-4 gap-[clamp(12px,2vw,32px)] py-[clamp(26px,3vw,40px)] tab:py-(--strip-pad) max-[560px]:grid-cols-2 max-[560px]:gap-y-[18px]"
      >
        {SERVICES.map(service => {
          const trip = 'trip' in service ? service.trip : undefined;
          return (
            <a
              key={service.name}
              href={'href' in service ? service.href : '#contact'}
              className="service-link group grid justify-items-center gap-3 rounded-lg px-1.5 py-2 text-center text-ink no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111] tab:gap-2 tab:p-1.5"
              {...(trip && {
                'data-booking-opener': '',
                'aria-haspopup': 'dialog' as const,
                'aria-controls': 'booking',
                onClick: (e: React.MouseEvent<HTMLAnchorElement>) => {
                  e.preventDefault();
                  setInquiry(trip);
                  openBooking(e.currentTarget);
                },
              })}
            >
              <svg
                className="service-icon size-10 fill-none stroke-current stroke-[1.35] [stroke-linecap:round] [stroke-linejoin:round] transition-[translate] duration-350 ease-shama group-hover:-translate-y-1"
                viewBox="0 0 24 24" width="40" height="40" aria-hidden="true" focusable="false"
              >
                {service.icon}
              </svg>
              <span className="max-w-[18ch] text-[.875rem] leading-[1.35] font-[550] tracking-[-.005em] text-[#333] underline decoration-transparent underline-offset-5 transition-colors duration-250 group-hover:text-[#111] group-hover:decoration-current tab:max-w-[30ch] max-[560px]:text-base">
                {service.name}
              </span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
