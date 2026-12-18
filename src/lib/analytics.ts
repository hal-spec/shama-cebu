import { initPostHog, posthogClient } from './posthog';

/* SHAMA website analytics: Google Analytics 4, Google Tag Manager, Plerdy heatmaps and contact-click tracking.

   CONSENT: nothing loads until the visitor taps "Accept" on the cookie bar. "Decline" loads
   nothing and sets no cookies. The choice is kept in this browser (localStorage, not a cookie)
   for 12 months, then the bar asks again. Any CookieSettingsButton reopens the bar.

   TURN IT OFF: set GA4_ID to ''. While it is empty, nothing loads and no bar is shown. */
export const GA4_ID = 'G-NCV4BFCBMH';
const GTM_ID = 'GTM-WNHW54DB';
const PLERDY = { hash: '52b03fef38aa918309529f5283321c4e', suid: 84653 };

const KEY = 'shamaCookieConsent';
const YEAR = 365 * 24 * 60 * 60 * 1000;
type Choice = 'granted' | 'denied' | '';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    __plerdyCode?: number;
    _protocol?: string;
    _site_hash_code?: string;
    _suid?: number;
    [key: `ga-disable-${string}`]: boolean;
  }
}

export const analyticsEnabled = () => /^G-[A-Z0-9]{4,}$/i.test(GA4_ID);

export function readChoice(): Choice {
  try {
    const [value, time] = (localStorage.getItem(KEY) || '').split('|');
    if ((value === 'granted' || value === 'denied') && Date.now() - Number(time) < YEAR) return value;
  } catch { /* storage blocked */ }
  return '';
}

function saveChoice(value: Choice) {
  try { localStorage.setItem(KEY, value + '|' + Date.now()); } catch { /* storage blocked */ }
}

/** Send an event to GA4 and PostHog, only if the visitor accepted analytics. */
export function track(event: string, params: Record<string, unknown> = {}) {
  window.gtag?.('event', event, params);
  // PostHog is initialised only after consent (see start()); before that it is not loaded.
  const posthog = posthogClient();
  if (posthog) {
    posthog.capture(event, params);
    if (event === 'quote_request') posthog.logger.info('quote request submitted', { page_path: location.pathname });
  }
}

// ---- Cookie bar state (a tiny store for useSyncExternalStore) ----
let barOpen = false;
const listeners = new Set<() => void>();
export const consentStore = {
  subscribe(fn: () => void) { listeners.add(fn); return () => listeners.delete(fn); },
  get: () => barOpen,
  getServer: () => false,
};
function setBar(open: boolean) { barOpen = open; listeners.forEach(fn => fn()); }
export const openCookieBar = () => setBar(true);

let started = false;

export function initAnalytics() {
  if (!analyticsEnabled()) return;
  const choice = readChoice();
  if (choice === 'granted') start();
  else if (choice === 'denied') window[`ga-disable-${GA4_ID}`] = true;
  else setBar(true);
}

export function choose(choice: 'granted' | 'denied') {
  saveChoice(choice);
  setBar(false);
  if (choice === 'granted') { start(); return; }
  window[`ga-disable-${GA4_ID}`] = true;
  clearTrackingData();
  // Plerdy and PostHog can't be switched off once running: reload so this page runs without them.
  if (started) location.reload();
}

/** Remove Google Analytics cookies (_ga, _ga_XXXX) and PostHog's cookie and storage (ph_…) from this site. */
function clearTrackingData() {
  for (const store of [localStorage, sessionStorage]) {
    try { Object.keys(store).filter(k => k.startsWith('ph_')).forEach(k => store.removeItem(k)); } catch { /* storage blocked */ }
  }
  const parts = location.hostname.split('.');
  document.cookie.split(';').forEach(c => {
    const name = c.split('=')[0].trim();
    if (!/^(_ga|ph_)/.test(name)) return;
    for (let i = 0; i < parts.length; i++) {
      document.cookie = `${name}=; Max-Age=0; path=/; domain=${parts.slice(i).join('.')}`;
    }
    document.cookie = `${name}=; Max-Age=0; path=/`;
  });
}

function start() {
  if (started) return;
  started = true;
  const id = GA4_ID;
  window[`ga-disable-${id}`] = false;
  window.dataLayer = window.dataLayer || [];
  // gtag must push the real `arguments` object, as Google's snippet does.
  window.gtag = function gtag() { window.dataLayer!.push(arguments); }; // eslint-disable-line prefer-rest-params
  window.gtag('js', new Date());
  // Analytics only: Google signals and ad personalization stay off (Privacy Policy, section 9).
  window.gtag('config', id, { allow_google_signals: false, allow_ad_personalization_signals: false });

  const tag = document.createElement('script');
  tag.async = true;
  tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
  document.head.appendChild(tag);

  // Google Tag Manager, same consent as GA4. The 'gtm.js' event is what fires its page-view triggers.
  window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
  const gtm = document.createElement('script');
  gtm.async = true;
  gtm.src = 'https://www.googletagmanager.com/gtm.js?id=' + GTM_ID;
  document.head.appendChild(gtm);

  startPlerdy();
  initPostHog();

  // Capture phase, so the event is sent before the phone, SMS or Viber app opens.
  document.addEventListener('click', event => {
    const link = (event.target as Element).closest?.('a[href]');
    if (!link) return;
    const method = contactMethod(link.getAttribute('href') || '');
    if (method) track('contact_click', { contact_method: method, link_location: where(link), page_path: location.pathname });
  }, true);

  // "Book now", "Get my trip quote" and other buttons that open the booking panel.
  document.addEventListener('click', event => {
    const opener = (event.target as Element).closest?.('[data-booking-opener]');
    if (opener) track('open_booking_panel', { link_location: where(opener) });
  }, true);

  // Visitors who reach the fleet section (once per page view).
  const fleet = document.querySelector('#fleet');
  if (fleet && 'IntersectionObserver' in window) {
    const seen = new IntersectionObserver(entries => {
      if (!entries.some(e => e.isIntersecting)) return;
      seen.disconnect();
      track('fleet_view', { page_path: location.pathname });
    }, { threshold: 0.25 });
    seen.observe(fleet);
  }
}

function startPlerdy() {
  if (window.__plerdyCode) return;
  window.__plerdyCode = 1;
  window._protocol = location.protocol === 'https:' ? 'https://' : 'http://';
  window._site_hash_code = PLERDY.hash;
  window._suid = PLERDY.suid;
  const s = document.createElement('script');
  s.async = true;
  s.referrerPolicy = 'strict-origin-when-cross-origin';
  s.src = 'https://a.plerdy.com/public/js/click/main.js?v=' + Math.random();
  document.head.appendChild(s);
}

/** Which contact option a link opens. Anything else is not tracked here. */
function contactMethod(href: string) {
  if (/^tel:/i.test(href)) return 'phone_call';
  if (/^sms:/i.test(href)) return 'sms';
  if (/^viber:/i.test(href)) return 'viber';
  if (/^mailto:/i.test(href)) return 'email';
  if (/^https?:\/\/(www\.)?m\.me\//i.test(href)) return 'messenger';
  if (/^https?:\/\/(www\.)?facebook\.com\//i.test(href)) return 'facebook';
  if (/^https?:\/\/(maps\.app\.goo\.gl|maps\.google\.com|www\.google\.com\/maps)/i.test(href)) return 'directions';
  return '';
}

function where(el: Element) {
  if (el.closest('#booking')) return 'booking_panel';
  if (el.closest('#contact')) return 'footer_contact';
  if (el.closest('#reviews')) return 'reviews';
  if (el.closest('main')) return 'page_body';
  return 'other';
}
