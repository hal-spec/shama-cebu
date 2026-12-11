import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from 'react';

/**
 * Shared booking state:
 * - the "Book your ride" panel (opened by Book now, Get my trip quote, Get a quote, …),
 * - the vehicle picked in its quote form,
 * - the inquiry chosen from a service link, shown above the footer contact icons.
 */
type Booking = {
  open: boolean;
  /** Opens the panel. `returnTo` gets focus back when it closes. */
  openBooking: (returnTo?: HTMLElement | null, vehicle?: string) => void;
  onBookingClosed: () => void;
  vehicle: string;
  setVehicle: (name: string) => void;
  inquiry: string | null;
  setInquiry: (subject: string) => void;
};

const BookingContext = createContext<Booking | null>(null);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [vehicle, setVehicle] = useState('');
  const [inquiry, setInquiry] = useState<string | null>(null);
  const returnTo = useRef<HTMLElement | null>(null);

  const openBooking = useCallback((target?: HTMLElement | null, name?: string) => {
    returnTo.current = target ?? (document.activeElement as HTMLElement | null);
    if (name) setVehicle(name);
    setOpen(true);
  }, []);
  const onBookingClosed = useCallback(() => {
    setOpen(false);
    returnTo.current?.focus({ preventScroll: true });
  }, []);

  const value = useMemo(
    () => ({ open, openBooking, onBookingClosed, vehicle, setVehicle, inquiry, setInquiry }),
    [open, openBooking, onBookingClosed, vehicle, inquiry],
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
