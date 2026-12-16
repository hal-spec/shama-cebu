import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from 'react';

/**
 * Shared booking state:
 * - the "Book your ride" panel (opened by Book now, Get my trip quote, Get a quote, …),
 * - the rental arrangement and vehicle picked in its quote form,
 * - the inquiry chosen from a service link, shown above the footer contact icons.
 */
type Booking = {
  open: boolean;
  /** Opens the panel. `returnTo` gets focus back when it closes. */
  openBooking: (returnTo?: HTMLElement | null, vehicle?: string, service?: Service) => void;
  onBookingClosed: () => void;
  vehicle: string;
  setVehicle: (name: string) => void;
  service: Service;
  setService: (service: Service) => void;
  inquiry: string | null;
  setInquiry: (subject: string) => void;
};

/** The three rental arrangements, as the site names them. */
export const SERVICES = ['All-in', 'Unit and Driver Only', 'Self-drive'] as const;
export type Service = (typeof SERVICES)[number];

const BookingContext = createContext<Booking | null>(null);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [vehicle, setVehicle] = useState('');
  const [service, setService] = useState<Service>('All-in');
  const [inquiry, setInquiry] = useState<string | null>(null);
  const returnTo = useRef<HTMLElement | null>(null);

  const openBooking = useCallback((target?: HTMLElement | null, name?: string, arrangement?: Service) => {
    returnTo.current = target ?? (document.activeElement as HTMLElement | null);
    if (name) setVehicle(name);
    if (arrangement) setService(arrangement);
    setOpen(true);
  }, []);
  const onBookingClosed = useCallback(() => {
    setOpen(false);
    returnTo.current?.focus({ preventScroll: true });
  }, []);

  const value = useMemo(
    () => ({ open, openBooking, onBookingClosed, vehicle, setVehicle, service, setService, inquiry, setInquiry }),
    [open, openBooking, onBookingClosed, vehicle, service, inquiry],
  );
  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error('useBooking must be used inside <BookingProvider>');
  return ctx;
}

/** Text shown above the footer contact icons for an inquiry such as "Corporate transportation". */
export function inquiryText(subject: string) {
  const [choice, serviceName] = subject.split(' · ');
  return serviceName
    ? `Get a quote for the ${choice} (${serviceName.toLowerCase()}).`
    : `Ask us about ${choice.charAt(0).toLowerCase()}${choice.slice(1)}.`;
}
