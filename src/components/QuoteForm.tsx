import { useEffect, useRef, useState, type ReactNode } from 'react';
import { EMAIL, MESSENGER, QUOTE_PHONE } from '../data/contact';
import { SERVICE_ICONS, SERVICE_OPTIONS } from '../data/content';
import { FLEET } from '../data/fleet';
import { track } from '../lib/analytics';
import { useBooking, type Service } from '../lib/booking';

/*
 * Trip quote form. Nothing is sent from the website: the form only writes a message on the
 * visitor's device. Text and Email open with the message filled in. Messenger and Viber can't
 * receive pre-filled text from a link, so the message is copied first and pasted in the chat.
 * The rental arrangement and vehicle live in the booking context, so buttons elsewhere on the
 * page can open the form with them chosen.
 *
 * Packages, as on SHAMA's rate sheet (no prices are shown; the team quotes):
 * - All-in: within Cebu City, PUDO (one pick-up and drop-off) or 8 / 10 / 12 hours; outside the city, always 12 hours.
 * - Vehicle and Driver Only (fuel not included): 8 / 10 / 12 / 24 hours.
 * - Self-drive: by the day.
 */
type Fields = {
  date: string; time: string; pickup: string; destination: string; passengers: string; bags: string;
  days: string; name: string; mobile: string; email: string; payment: string;
};
type Problem = 'trip' | 'hours' | 'days' | 'date' | 'pickup' | 'destination' | 'passengers' | 'name' | 'mobile' | 'email' | 'vehicle';
type Via = 'messenger' | 'viber' | 'sms' | 'email';
const SEND: [Via, string][] = [['messenger', 'Messenger'], ['viber', 'Viber'], ['sms', 'Text'], ['email', 'Email']];
const VIA_KEY = 'shama-send-via';
// As listed in the Booking Terms ("We accept cash, GCash and bank transfer").
const PAYMENTS = ['Cash', 'GCash', 'Bank transfer'];
const WITHIN = 'Within Cebu City';
const OUTSIDE = 'Outside the City';
const TRIPS = [[WITHIN, 'Incl. Mactan'], [OUTSIDE, '']] as const;
const CITY_TYPES = [['PUDO', 'PUDO only', 'Pick-up & drop-off'], ['8', '8 hours', ''], ['10', '10 hours', ''], ['12', '12 hours', '']] as const;
const DRIVER_HOURS = ['8', '10', '12', '24'];
const BLURB: Record<Service, string> = { 'All-in': 'Vehicle, driver and fuel included.', 'Unit and Driver Only': 'Vehicle and driver. Fuel not included.', 'Self-drive': 'You drive.' };
const EMPTY: Fields = { date: '', time: '', pickup: '', destination: '', passengers: '', bags: '', days: '', name: '', mobile: '', email: '', payment: '' };
const selfDrive = (name: string) => !!FLEET.find(v => v.name === name)?.rate;

const input =
  'min-h-[46px] w-full rounded-[10px] border border-[#333336] bg-[#18181a] px-3.5 text-[.9375rem] text-paper placeholder:text-[#6c6c70] ' +
  'motion-safe:transition-colors hover:border-[#48484c] focus-visible:border-[#8a8a8e] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-paper/60 ' +
  'aria-invalid:border-[#ff8f8f]';
const label = 'grid content-start gap-1.5 text-[.8125rem] font-medium text-[#c9c9cc]';
const heading = 'text-[1rem] font-semibold tracking-[-.01em] text-white';
const section = 'grid gap-3.5 sm:grid-cols-2';
const optional = <span className="font-normal text-[#808084]">(optional)</span>;
// Selectable tile: dark with a hairline, white when chosen.
const tile =
  'group/t flex min-h-[52px] cursor-pointer items-center gap-3 rounded-[12px] border border-[#333336] bg-[#161618] px-3.5 py-2.5 ' +
  'motion-safe:transition-[background-color,border-color,color] motion-safe:duration-200 hover:border-[#5a5a5e] ' +
  'has-checked:border-[#f4f4f4] has-checked:bg-[#f4f4f4] has-checked:text-ink ' +
  'has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-paper';
const tileSub = 'block text-[.78rem] font-normal text-[#9d9da1] group-has-checked/t:text-ink/65';
const reveal = 'motion-safe:animate-[fade-up_.32s_var(--ease)_both]';

export default function QuoteForm({ pad, bleed }: { pad: string; bleed: string }) {
  const { vehicle, setVehicle, service, setService } = useBooking();
  const form = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const [f, setF] = useState<Fields>(EMPTY);
  const [trip, setTrip] = useState('');
  const [hours, setHours] = useState('');
  const [via, setVia] = useState<Via>('messenger');
  const [invalid, setInvalid] = useState<Problem[]>([]);
  const [status, setStatus] = useState<{ ok: boolean; text: string; preview: string } | null>(null);
  const [today, setToday] = useState<string>();

  // Set after hydration (the server doesn't know them): today, for the travel date, and the app last sent with.
  useEffect(() => {
    setToday(new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10));
    try { const saved = localStorage.getItem(VIA_KEY); if (SEND.some(([v]) => v === saved)) setVia(saved as Via); } catch { /* storage blocked */ }
  }, []);

  const value = (key: keyof Fields) => f[key].trim();
  const self = service === 'Self-drive';
  const option = SERVICE_OPTIONS.find(o => o.service === service)!;

  // The package, derived so a choice left over from another arrangement or trip category never counts.
  const durations: readonly string[] =
    service === 'Unit and Driver Only' ? DRIVER_HOURS : service === 'All-in' && trip === WITHIN ? CITY_TYPES.map(([v]) => v) : [];
  const duration = service === 'All-in' && trip === OUTSIDE ? '12' : durations.includes(hours) ? hours : '';

  // A self-drive request needs a vehicle that is offered self-drive (only possible when another button preselected one).
  const vehicleProblem = self && vehicle !== '' && !selfDrive(vehicle);
  const vehicles = self ? FLEET.filter(v => v.rate || v.name === vehicle) : FLEET;

  const set = (key: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = e.target.value;
    setF(prev => ({ ...prev, [key]: v }));
    if (v.trim()) setInvalid(list => list.filter(k => k !== key));
  };
  const clear = (...keys: Problem[]) => setInvalid(list => list.filter(k => !keys.includes(k)));
  const pickService = (s: Service) => {
    setService(s);
    setHours('');
    if (s === 'Self-drive' && vehicle && !selfDrive(vehicle)) setVehicle(''); // no longer a valid choice
    clear('trip', 'hours', 'days', 'destination', 'vehicle');
  };
  const pickTrip = (t: string) => { setTrip(t); setHours(''); clear('trip', 'hours'); };
  const pickHours = (h: string) => { setHours(h); clear('hours'); };

  // Filled in but not usable.
  const pastDate = !!today && value('date') !== '' && value('date') < today;
  const pax = Number(value('passengers'));
  const badPax = value('passengers') !== '' && !(Number.isInteger(pax) && pax >= 1 && pax <= 15);
  const dayCount = Number(value('days'));
  const badDays = value('days') !== '' && !(Number.isInteger(dayCount) && dayCount >= 1);
  const badMobile = value('mobile') !== '' && value('mobile').replace(/\D/g, '').length < 7;
  const badEmail = value('email') !== '' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value('email'));

  const required: Problem[] = [
    ...(service === 'All-in' ? ['trip' as const] : []),
    ...(durations.length ? ['hours' as const] : []),
    ...(self ? ['days' as const] : []),
    'date', 'pickup', ...(self ? [] : ['destination' as const]), 'passengers', 'name', 'mobile',
  ];
  const missingOf = (k: Problem) =>
    k === 'trip' ? !trip : k === 'hours' ? !duration : !value(k as keyof Fields);

  function check() {
    const problems: Problem[] = required.filter(k =>
      missingOf(k) || (k === 'date' && pastDate) || (k === 'passengers' && badPax) || (k === 'days' && badDays) || (k === 'mobile' && badMobile));
    if (badEmail) problems.push('email');
    if (vehicleProblem) problems.unshift('vehicle');
    setInvalid(problems);
    if (problems.length) form.current?.querySelector<HTMLElement>(`[name="${problems[0]}"]`)?.focus();
    return !problems.length;
  }

  function message() {
    const date = value('date');
    const when = date ? new Date(date + 'T00:00').toLocaleDateString('en-PH', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }) : '';
    const or = (v: string) => v || 'Not specified';
    const lines = ['Hi SHAMA! I would like a quote.', 'Travel package: ' + option.title + (service === 'Unit and Driver Only' ? ' (fuel not included)' : '')];
    if (service === 'All-in') {
      lines.push('Trip category: ' + trip);
      lines.push('Service type: ' + (duration === 'PUDO' ? 'PUDO (pick-up and drop-off only)' : `${duration} hours`));
    }
    if (service === 'Unit and Driver Only') lines.push(`Service duration: ${duration} hours`);
    if (self) lines.push(`Rental duration: ${value('days')} day${dayCount === 1 ? '' : 's'}`);
    lines.push(
      'Vehicle: ' + (vehicle || 'Not sure yet'),
      (self ? 'Rental start date: ' : 'Travel date: ') + when,
      'Pickup time: ' + or(value('time')),
      (self ? 'Pickup or delivery: ' : 'Pickup: ') + value('pickup'),
      (self ? 'Planned destinations: ' : 'Destination and stops: ') + or(value('destination')),
      'Passengers: ' + value('passengers'),
      'Bags: ' + or(value('bags')),
      'Name: ' + value('name'),
      'Mobile: ' + value('mobile'),
    );
    if (value('email')) lines.push('Email: ' + value('email'));
    if (value('payment')) lines.push('Preferred payment: ' + value('payment'));
    return lines.join('\n');
  }

  async function send() {
    if (!check()) return;
    const text = message();
    track('quote_request', { contact_method: via, service });
    try { localStorage.setItem(VIA_KEY, via); } catch { /* storage blocked */ }
    if (via === 'sms') { location.href = `sms:${QUOTE_PHONE}?&body=${encodeURIComponent(text)}`; return; }
    if (via === 'email') { location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Trip quote request')}&body=${encodeURIComponent(text)}`; return; }
    // Copy while this page still has focus, then open the chat to paste into.
    const copied = await copy(text);
    const app = via === 'viber' ? 'Viber' : 'Messenger';
    setStatus(copied
      ? { ok: true, text: `Copied. Paste it in the ${app} chat that just opened and send.`, preview: text }
      : { ok: false, text: `Copy the message below, then paste it in the ${app} chat and send.`, preview: text });
    requestAnimationFrame(() => statusRef.current?.scrollIntoView({ block: 'nearest' }));
    if (via === 'viber') location.href = 'viber://chat?number=' + encodeURIComponent(QUOTE_PHONE);
    else window.open(MESSENGER, '_blank', 'noopener');
  }

  // Error text: what's missing, then what's filled in wrong.
  const NAMES: Record<Problem, string> = {
    trip: 'trip category', hours: service === 'All-in' ? 'service type' : 'number of hours', days: 'rental duration',
    date: self ? 'rental start date' : 'travel date', pickup: 'pickup point', destination: 'destination', passengers: 'number of passengers',
    name: 'name', mobile: 'mobile number', email: 'email', vehicle: 'vehicle',
  };
  const shown = invalid.filter(k => (k === 'vehicle' ? vehicleProblem : k === 'email' ? badEmail : required.includes(k)));
  const missing = shown.filter(k => k !== 'vehicle' && k !== 'email' && missingOf(k));
  const list = (ks: Problem[]) => (ks.length > 1 ? ks.slice(0, -1).map(k => NAMES[k]).join(', ') + ' and ' + NAMES[ks.at(-1)!] : NAMES[ks[0]]);
  const missingText = [
    shown.includes('vehicle') ? `Self-drive isn’t offered for the ${vehicle}. Choose another vehicle, or the All-in package or Vehicle and Driver Only.` : '',
    missing.length ? `Please add your ${list(missing)}.` : '',
    shown.includes('date') && pastDate ? 'Please choose a date from today onward.' : '',
    shown.includes('passengers') && badPax ? 'Please enter 1 to 15 passengers.' : '',
    shown.includes('days') && badDays ? 'Please enter the number of days as a whole number.' : '',
    shown.includes('mobile') && badMobile ? 'Please check your mobile number.' : '',
    shown.includes('email') ? 'Please check your email address.' : '',
  ].filter(Boolean).join(' ');
  const bad = (k: Problem) => (shown.includes(k) ? true : undefined);
  const legend = (k: Problem) => `mb-2.5 text-[.8125rem] font-medium ${shown.includes(k) ? 'text-[#ff9d9d]' : 'text-[#c9c9cc]'}`;

  const choice = (name: string, v: string, on: boolean, pick: () => void, title: ReactNode, sub?: string, extra = '') => (
    <label key={v} className={`${tile} ${extra}`}>
      <input type="radio" name={name} value={v} checked={on} onChange={pick} className="sr" />
      <span className="text-[.875rem] leading-tight font-semibold">
        {title}
        {sub && <span className={`${tileSub} mt-0.5`}>{sub}</span>}
      </span>
    </label>
  );

  return (
    <form
      ref={form} id="quote-form" className="mt-7 grid gap-8 scheme-dark" noValidate aria-describedby="quote-note"
      onSubmit={e => { e.preventDefault(); send(); }}
      onChange={() => setStatus(null)} /* any edit: the copied message is out of date */
    >
      {/* Travel option, then what it needs */}
      <div className="grid gap-5">
        <fieldset className="m-0 border-0 p-0">
          <legend className={`${heading} mb-3`}>How would you like to travel?</legend>
          <div className="grid grid-cols-3 gap-2.5">
            {SERVICE_OPTIONS.map((o, i) => (
              <label key={o.service} className={`${tile} flex-col items-start gap-2 px-4 py-3.5 max-sm:items-center max-sm:px-2 max-sm:text-center`}>
                <input type="radio" name="service" value={o.service} checked={service === o.service} onChange={() => pickService(o.service)} className="sr" />
                <svg className="size-[22px] shrink-0 fill-none stroke-current stroke-[1.4] [stroke-linecap:round] [stroke-linejoin:round]" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  {SERVICE_ICONS[i]}
                </svg>
                <span className="text-[.875rem] leading-tight font-semibold">{o.title}</span>
              </label>
            ))}
          </div>
          <p className="mt-2.5 text-[.8125rem] text-[#a9a9ad]">{BLURB[service]}</p>
        </fieldset>

        {service === 'All-in' && (
          <fieldset key="trip" className={`m-0 border-0 p-0 ${reveal}`}>
            <legend className={legend('trip')}>Where will your trip be?</legend>
            <div className="grid grid-cols-2 gap-2.5">
              {TRIPS.map(([t, sub]) => choice('trip', t, trip === t, () => pickTrip(t), t, sub || undefined))}
            </div>
          </fieldset>
        )}
        {service === 'All-in' && trip === WITHIN && (
          <fieldset key="within" className={`m-0 border-0 p-0 ${reveal}`}>
            <legend className={legend('hours')}>Choose your service type</legend>
            <div className="grid grid-cols-4 gap-2.5 max-sm:grid-cols-2">
              {CITY_TYPES.map(([v, title, sub]) => choice('hours', v, hours === v, () => pickHours(v), title, sub || undefined))}
            </div>
          </fieldset>
        )}
        {service === 'All-in' && trip === OUTSIDE && (
          <div key="outside" className={`flex items-center gap-3 rounded-[12px] border border-[#333336] px-4 py-3 ${reveal}`}>
            <span className="rounded-full bg-[#f4f4f4] px-3 py-1 text-[.8125rem] font-semibold text-ink">12 hours</span>
            <p className="text-[.8125rem] text-[#a9a9ad]">Fixed for trips outside the city.</p>
          </div>
        )}
        {service === 'Unit and Driver Only' && (
          <fieldset key="driver" className={`m-0 border-0 p-0 ${reveal}`}>
            <legend className={legend('hours')}>How many hours?</legend>
            <div className="grid grid-cols-4 gap-2.5 max-sm:grid-cols-2">
              {DRIVER_HOURS.map(h => choice('hours', h, hours === h, () => pickHours(h), `${h} hours`))}
            </div>
          </fieldset>
        )}
        {self && (
          <div key="self" className={`grid gap-3.5 sm:grid-cols-2 ${reveal}`}>
            <label className={label}>
              <span>Rental duration (days)</span>
              <input type="number" name="days" min={1} inputMode="numeric" placeholder="e.g. 3" className={input} value={f.days} onChange={set('days')} aria-invalid={bad('days')} />
            </label>
            <p className="self-end pb-1 text-[.8125rem] leading-normal text-[#a9a9ad]">
              Valid ID, 2-year license (age 23+) and a refundable deposit.{' '}
              <a className="text-[#d8d8da] underline underline-offset-2" href="/booking-terms/#self-drive">Terms</a>
            </p>
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3.5">
        <h3 className={`${heading} col-span-2`}>Your trip</h3>
        <label className={`${label} col-span-2`}>
          <span>Vehicle</span>
          <select name="vehicle" className={`${input} appearance-auto`} value={vehicle} onChange={e => { setVehicle(e.target.value); clear('vehicle'); }} aria-invalid={bad('vehicle')}>
            <option value="">Not sure yet</option>
            {vehicles.map(v => (
              <option key={v.name} value={v.name}>{v.name}{self && !v.rate ? ' (with driver only)' : ''}</option>
            ))}
          </select>
        </label>
        <label className={label}>
          <span>{self ? 'Rental start date' : 'Travel date'}</span>
          <input type="date" name="date" required min={today} className={input} value={f.date} onChange={set('date')} aria-invalid={bad('date')} />
        </label>
        <label className={label}>
          <span>Pickup time {optional}</span>
          <input type="time" name="time" className={input} value={f.time} onChange={set('time')} />
        </label>
        <label className={label}>
          <span>Passengers</span>
          <input type="number" name="passengers" min={1} max={15} inputMode="numeric" required placeholder="e.g. 4" className={input} value={f.passengers} onChange={set('passengers')} aria-invalid={bad('passengers')} />
        </label>
        <label className={label}>
          <span>Bags {optional}</span>
          <input type="number" name="bags" min={0} max={30} inputMode="numeric" placeholder="e.g. 2" className={input} value={f.bags} onChange={set('bags')} />
        </label>
      </div>

      <div className={section}>
        <h3 className={`${heading} sm:col-span-2`}>Where</h3>
        <label className={label}>
          <span>{self ? 'Pickup or delivery point' : 'Pickup point'}</span>
          <input type="text" name="pickup" required autoComplete="off" placeholder={self ? 'e.g. our office, your hotel' : 'e.g. Mactan airport, hotel'} className={input} value={f.pickup} onChange={set('pickup')} aria-invalid={bad('pickup')} />
        </label>
        <label className={label}>
          <span>{self ? <>Destination {optional}</> : 'Destination and stops'}</span>
          <input type="text" name="destination" required={!self} autoComplete="off" placeholder="e.g. Oslob, then Simala" className={input} value={f.destination} onChange={set('destination')} aria-invalid={bad('destination')} />
        </label>
      </div>

      <div className={section}>
        <h3 className={`${heading} sm:col-span-2`}>Your details</h3>
        <label className={label}>
          <span>Full name</span>
          <input type="text" name="name" required autoComplete="name" placeholder="e.g. Maria Santos" className={input} value={f.name} onChange={set('name')} aria-invalid={bad('name')} />
        </label>
        <label className={label}>
          <span>Mobile number</span>
          <input type="tel" name="mobile" required autoComplete="tel" placeholder="e.g. 0917 123 4567" className={input} value={f.mobile} onChange={set('mobile')} aria-invalid={bad('mobile')} />
        </label>
        <label className={`${label} sm:col-span-2`}>
          <span>Email address {optional}</span>
          <input type="email" name="email" autoComplete="email" placeholder="e.g. maria@email.com" className={input} value={f.email} onChange={set('email')} aria-invalid={bad('email')} />
        </label>
        <fieldset className="m-0 border-0 p-0 sm:col-span-2">
          <legend className="mb-2 text-[.8125rem] font-medium text-[#c9c9cc]">Preferred payment {optional}</legend>
          <div className="flex flex-wrap gap-2">
            {PAYMENTS.map(p => (
              <label key={p} className={`${tile} min-h-10 rounded-full px-4 py-0 text-[.875rem]`}>
                <input
                  type="radio" name="payment" value={p} checked={f.payment === p} className="sr"
                  onChange={set('payment')}
                  onClick={() => { if (f.payment === p) setF(prev => ({ ...prev, payment: '' })); }}
                />
                {p}
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <fieldset className="m-0 border-0 p-0">
        <legend className={`${heading} mb-1`}>Send by</legend>
        <p className="mb-3 text-[.8125rem] text-[#8d8d91]" id="quote-note">
          Opens in your app; nothing is sent from this page. <a className="text-[#c9c9cc] underline underline-offset-2" href="/privacy-policy/">Privacy</a>
        </p>
        <div className="grid grid-cols-4 gap-2 max-sm:grid-cols-2">
          {SEND.map(([v, name]) => choice('via', v, via === v, () => setVia(v), name, undefined, 'min-h-11 justify-center rounded-full py-0'))}
        </div>
      </fieldset>

      <div ref={statusRef} className="grid gap-2.5" hidden={!status}>
        <p className="rounded-[10px] bg-[#1c1c1f] px-3.5 py-2.5 text-[.875rem] text-[#e6e6e6]" role="status">
          {status?.ok && <span aria-hidden="true">✓ </span>}{status?.text}
        </p>
        <textarea
          className={`${input} min-h-0 resize-y py-2.5 text-[.8125rem] leading-normal`}
          readOnly rows={8} aria-label="Your trip details" value={status?.preview ?? ''}
        />
        <button
          type="button"
          className="min-h-11 cursor-pointer justify-self-start rounded-full border border-[#48484c] px-4 text-[.875rem] font-semibold text-paper hover:border-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper"
          onClick={async () => {
            if (!status) return;
            const ok = await copy(status.preview);
            setStatus({ ...status, ok, text: ok ? 'Copied again. Paste it in the chat and send.' : 'Select the message above and copy it.' });
          }}
        >
          Copy again
        </button>
      </div>

      {/* Stays at the bottom of the modal while the form scrolls; in the flow, so it never covers the last fields. */}
      <div className={`sticky bottom-0 z-1 ${bleed} ${pad} grid gap-2 border-t border-[#26262a] bg-[#0f0f10]/95 pt-3.5 pb-[max(16px,env(safe-area-inset-bottom))] backdrop-blur-md`}>
        <p className="text-[.8125rem] text-[#ff9d9d]" role="alert" hidden={!missingText}>{missingText}</p>
        <button
          type="submit"
          className="group flex min-h-[50px] cursor-pointer items-center justify-center gap-2 rounded-full bg-[#f4f4f4] text-[.9375rem] font-semibold text-ink motion-safe:transition-[background-color,scale] motion-safe:duration-150 hover:bg-white active:scale-[.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper"
        >
          Request a Quote <span aria-hidden="true" className="motion-safe:transition-transform group-hover:translate-x-0.5">→</span>
        </button>
        <p className="text-center text-[.78rem] text-[#8d8d91]">We’ll review your trip and send a quote.</p>
      </div>
    </form>
  );
}

async function copy(text: string) {
  try { await navigator.clipboard.writeText(text); return true; } catch { /* fall back below */ }
  const area = document.createElement('textarea');
  area.value = text; area.setAttribute('readonly', ''); area.style.position = 'fixed'; area.style.opacity = '0';
  document.body.append(area); area.select();
  let ok = false;
  try { ok = document.execCommand('copy'); } catch { /* not supported */ }
  area.remove();
  return ok;
}
