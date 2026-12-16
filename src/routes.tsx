import type { ComponentType } from 'react';
import headData from './seo/head-data.json';
import AboutShama from './pages/content/AboutShama';
import AirportPierTransfers from './pages/content/AirportPierTransfers';
import BookingTerms from './pages/content/BookingTerms';
import CebuTourTransport from './pages/content/CebuTourTransport';
import ContactShama from './pages/content/ContactShama';
import PrivacyPolicy from './pages/content/PrivacyPolicy';
import SelfDriveCarRental from './pages/content/SelfDriveCarRental';
import VanRentalWithDriver from './pages/content/VanRentalWithDriver';
import Home from './pages/Home';
import NotFound from './pages/NotFound';

export type Head = { title: string; description: string; robots: string; canonical: string; mainClass: string; jsonLd: string };
type Route = { head: Head; Page: ComponentType; info?: boolean };

const heads = headData as Record<string, Head>;

/** Every page of the site. Each is pre-rendered to <path>index.html at build time. */
export const ROUTES: Record<string, Route> = {
  '/': { head: heads['/'], Page: Home },
  '/airport-pier-transfers/': { head: heads['/airport-pier-transfers/'], Page: AirportPierTransfers, info: true },
  '/van-rental-with-driver/': { head: heads['/van-rental-with-driver/'], Page: VanRentalWithDriver, info: true },
  '/self-drive-car-rental/': { head: heads['/self-drive-car-rental/'], Page: SelfDriveCarRental, info: true },
  '/cebu-tour-transport/': { head: heads['/cebu-tour-transport/'], Page: CebuTourTransport, info: true },
  '/booking-terms/': { head: heads['/booking-terms/'], Page: BookingTerms, info: true },
  '/privacy-policy/': { head: heads['/privacy-policy/'], Page: PrivacyPolicy, info: true },
  '/about/': { head: heads['/about/'], Page: AboutShama, info: true },
  '/contact/': { head: heads['/contact/'], Page: ContactShama, info: true },
};

export const NOT_FOUND: Route = {
  head: { title: 'Page not found | SHAMA Travel and Tours', description: '', robots: 'noindex', canonical: '', mainClass: '', jsonLd: '' },
  Page: NotFound,
};

/** /about → /about/ so both spellings find the page. */
export function routeFor(pathname: string): Route {
  const path = pathname.endsWith('/') ? pathname : pathname + '/';
  return ROUTES[path] ?? NOT_FOUND;
}
