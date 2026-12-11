import { useEffect, useRef, useState } from 'react';
import { EMAIL, MESSENGER, QUOTE_PHONE } from '../data/contact';
import { VEHICLE_NAMES } from '../data/fleet';
import { track } from '../lib/analytics';
import { useBooking } from '../lib/booking';

/*
 * Trip quote form. Nothing is sent from the website: the form only writes a message on the
 * visitor's device. Text and Email open with the message filled in. Messenger and Viber can't
 * receive pre-filled text from a link, so the message is copied first and pasted in the chat.
 */
type Fields = { service: string; vehicle: string; date: string; time: string; pickup: string; destination: string; passengers: string; bags: string; name: string };
type Required = 'date' | 'pickup' | 'destination' | 'passengers';
const REQUIRED: Required[] = ['date', 'pickup', 'destination', 'passengers'];
const LABELS: Record<Required, string> = { date: 'travel date', pickup: 'pickup point', destination: 'destination', passengers: 'number of passengers' };
type Via = 'messenger' | 'viber' | 'sms' | 'email';
const SEND: [Via, string][] = [['messenger', 'Messenger'], ['viber', 'Viber'], ['sms', 'Text'], ['email', 'Email']];

const input =
  'min-h-11 w-full rounded-[10px] border border-[#47474a] bg-[#18181b] px-3 text-base text-[#fafafa] placeholder:text-[#77777b] ' +
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fafafa] aria-invalid:border-[#ff8f8f]';
const label = 'grid gap-1.5 text-[.8125rem] text-[#c9c9cc]';
const optional = <small className="text-[length:inherit] text-[#8d8d91]">(optional)</small>;

export default function QuoteForm() {
  const { vehicle, setVehicle } = useBooking();
  const form = useRef<HTMLFormElement>(null);
  const [f, setF] = useState<Omit<Fields, 'vehicle'>>({ service: 'With driver', date: '', time: '', pickup: '', destination: '', passengers: '', bags: '', name: '' });
  const [invalid, setInvalid] = useState<Required[]>([]);
  const [status, setStatus] = useState<{ text: string; preview: string | null } | null>(null);
  const [today, setToday] = useState<string>();

  // Today or later for the travel date (set after hydration: the server doesn't know the visitor's date).
  useEffect(() => setToday(new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10)), []);

  const set = (key: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const value = e.target.value;
    if (key === 'vehicle') setVehicle(value);
    else setF(prev => ({ ...prev, [key]: value }));
    if (value.trim()) setInvalid(list => list.filter(k => k !== key));
  };
  const value = (key: keyof Fields) => (key === 'vehicle' ? vehicle : f[key]).trim();

  function check() {
    const missing = REQUIRED.filter(k => !value(k));
    setInvalid(missing);
    if (missing.length) form.current?.querySelector<HTMLElement>(`[name="${missing[0]}"]`)?.focus();
    return !missing.length;
  }

  function message() {
    const date = value('date');
    const when = date ? new Date(date + 'T00:00').toLocaleDateString('en-PH', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }) : '';
    const lines = [
      'Hi SHAMA! I would like a quote.',
      'Service: ' + (f.service || 'With driver'),
      'Vehicle: ' + (value('vehicle') || 'Not sure yet'),
      'Travel date: ' + when + (value('time') ? ', ' + value('time') : ''),
      'Pickup: ' + value('pickup'),
      'Destination and stops: ' + value('destination'),
      'Passengers: ' + value('passengers') + (value('bags') ? ' · Bags: ' + value('bags') : ''),
    ];
    if (value('name')) lines.push('Name: ' + value('name'));
    return lines.join('\n');
  }

  async function send(via: Via) {
    if (!check()) return;
    const text = message();
    track('quote_request', { contact_method: via });
    if (via === 'sms') { location.href = `sms:${QUOTE_PHONE}?&body=${encodeURIComponent(text)}`; return; }
    if (via === 'email') { location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Trip quote request')}&body=${encodeURIComponent(text)}`; return; }
    // Copy while this page still has focus, then open the chat to paste into.
    const copied = await copy(text);
    setStatus(copied
      ? { text: `Your trip details are copied. Paste them in the ${via === 'viber' ? 'Viber' : 'Messenger'} chat that just opened.`, preview: null }
      : { text: 'Copy your trip details below, then paste them in the chat.', preview: text });
    if (via === 'viber') location.href = 'viber://chat?number=' + encodeURIComponent(QUOTE_PHONE);
    else window.open(MESSENGER, '_blank', 'noopener');
  }

  const missingText = invalid.length
    ? 'Please add your ' + (invalid.length > 1
      ? invalid.slice(0, -1).map(k => LABELS[k]).join(', ') + ' and ' + LABELS[invalid.at(-1)!]
      : LABELS[invalid[0]]) + '.'
    : '';
  const bad = (k: Required) => (invalid.includes(k) ? true : undefined);

  return (
    <form ref={form} id="quote-form" className="mt-[18px] grid gap-3.5 scheme-dark" noValidate aria-describedby="quote-note" onSubmit={e => e.preventDefault()}>
      <fieldset className="m-0 flex flex-wrap gap-2 border-0 p-0">
        <legend className="mb-2 w-full text-[.8125rem] text-[#b2b2b5]">Service</legend>
        {['With driver', 'Self-drive'].map(s => (
          <label
            key={s}
            className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-[10px] border border-[#47474a] px-3.5 text-[.92rem] has-checked:border-[#f4f4f4] has-checked:bg-[#f4f4f4] has-checked:text-[#111] has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-[#fafafa]"
          >
            <input type="radio" name="service" value={s} checked={f.service === s} onChange={() => setF(p => ({ ...p, service: s }))} className="m-0 accent-[#111]" /> {s}
          </label>
        ))}
      </fieldset>

      <div className="grid grid-cols-2 gap-3">
        <label className={`${label} col-span-full`}>
          <span>Vehicle</span>
          <select name="vehicle" className={`${input} appearance-auto`} value={vehicle} onChange={set('vehicle')}>
            <option value="">Not sure yet</option>
            {VEHICLE_NAMES.map(name => <option key={name}>{name}</option>)}
          </select>
        </label>
        <label className={label}>
          <span>Travel date</span>
          <input type="date" name="date" required min={today} className={input} value={f.date} onChange={set('date')} aria-invalid={bad('date')} />
        </label>
        <label className={label}>
          <span>Pickup time {optional}</span>
          <input type="time" name="time" className={input} value={f.time} onChange={set('time')} />
        </label>
        <label className={`${label} col-span-full`}>
          <span>Pickup point</span>
          <input type="text" name="pickup" required autoComplete="off" placeholder="e.g. Mactan airport, hotel, pier" className={input} value={f.pickup} onChange={set('pickup')} aria-invalid={bad('pickup')} />
        </label>
        <label className={`${label} col-span-full`}>
          <span>Destination and stops</span>
          <input type="text" name="destination" required autoComplete="off" placeholder="e.g. Oslob, then Simala" className={input} value={f.destination} onChange={set('destination')} aria-invalid={bad('destination')} />
        </label>
        <label className={label}>
          <span>Passengers</span>
          <input type="number" name="passengers" min={1} max={15} inputMode="numeric" required className={input} value={f.passengers} onChange={set('passengers')} aria-invalid={bad('passengers')} />
        </label>
        <label className={label}>
          <span>Bags {optional}</span>
          <input type="number" name="bags" min={0} max={30} inputMode="numeric" className={input} value={f.bags} onChange={set('bags')} />
        </label>
        <label className={`${label} col-span-full`}>
          <span>Your name {optional}</span>
          <input type="text" name="name" autoComplete="name" className={input} value={f.name} onChange={set('name')} />
        </label>
      </div>

      <p className="text-[.85rem] text-[#ff9d9d]" role="alert" hidden={!missingText}>{missingText}</p>

      <p className="-mb-1 mt-1 text-[.8125rem] text-[#b2b2b5]">Send your request by</p>
      <div className="grid grid-cols-4 gap-2 max-[420px]:grid-cols-2">
        {SEND.map(([via, name]) => (
          <button
            key={via}
            type="button"
            className="min-h-[46px] cursor-pointer rounded-[10px] border border-[#f4f4f4] bg-[#f4f4f4] text-[.9rem] font-semibold text-[#111] hover:bg-[#dcdcdc] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fafafa]"
            onClick={() => send(via)}
          >
            {name}
          </button>
        ))}
      </div>

      <p className="rounded-[10px] bg-[#1f1f22] px-3 py-2.5 text-[.875rem] text-[#e6e6e6]" role="status" hidden={!status}>{status?.text}</p>
      <textarea
        className={`${input} min-h-0 resize-y py-2.5 leading-normal`}
        readOnly rows={7} aria-label="Your trip details" hidden={!status?.preview} value={status?.preview ?? ''}
      />
      <p className="text-[.78rem] text-[#8d8d91]" id="quote-note">
        Nothing is sent from this page. Your message opens in the app you choose. See our <a className="text-[#c9c9cc]" href="/privacy-policy/">Privacy Policy</a>.
      </p>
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
