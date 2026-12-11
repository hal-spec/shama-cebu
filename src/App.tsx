import { useEffect } from 'react';
import { CookieBar } from './components/CookieConsent';
import ScrollProgress from './components/ScrollProgress';
import { initAnalytics } from './lib/analytics';
import { BookingProvider } from './lib/booking';
import InfoPage from './pages/InfoPage';
import { routeFor } from './routes';

declare global {
  interface Window { __shamaMotion?: boolean }
}

/** The whole site. Pages are plain links between pre-rendered HTML files, so there is no client router. */
export default function App({ pathname }: { pathname: string }) {
  const { Page, head, info } = routeFor(pathname);

  useEffect(() => {
    // In development the HTML has no per-page head; keep the tab title right.
    if (document.title !== head.title) document.title = head.title;
    // Not on the 404 page (it has no analytics, as before).
    if (head.robots !== 'noindex') initAnalytics();
  }, [head]);

  return (
    <BookingProvider>
      <ScrollProgress />
      {info ? <InfoPage className={head.mainClass}><Page /></InfoPage> : <Page />}
      <CookieBar />
    </BookingProvider>
  );
}
