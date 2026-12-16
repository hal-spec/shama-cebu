// Home page copy that is shaped as lists: FAQ, reviews, destinations, service options.
import type { ReactNode } from 'react';
import type { Service } from '../lib/booking';
import { ADDRESS, MAPS } from './contact';

export type FaqCategory = { title: string; items: { q: string; a: ReactNode }[] };

export const FAQ: FaqCategory[] = [
  {
    title: 'Rental Services',
    items: [
      { q: 'What does the All-in package include?', a: 'The vehicle, a driver and fuel. The rate depends on the vehicle, destination, itinerary and how long you need the service, so our team sends you a personalized quotation.' },
      { q: 'What is the Unit and Driver Only option?', a: 'A vehicle with a driver, with fuel paid separately. Send your route and travel date and we’ll send a quote.' },
    ],
  },
  {
    title: 'Rates & Rental Duration',
    items: [
      { q: 'How much does self-drive car rental cost in Cebu?', a: 'Self-drive rates are per day of 24 hours: ₱2,000 for the Vios ATIV Hybrid, ₱3,500 for the Corolla Altis Hybrid and ₱5,000 for the GL Grandia van. A refundable security deposit equal to one day’s rate is also required.' },
      { q: 'How much does car rental with a driver cost?', a: 'With a driver, a Cebu City pier transfer (one pick-up or drop-off) starts at ₱1,000 for the Vios ATIV Hybrid, ₱1,300 for the Corolla Altis Hybrid, ₱1,800 for the GL Grandia, ₱2,300 for the GL Grandia Tourer, ₱2,800 for the Super Grandia and ₱3,500 for the Super Grandia Elite. Trips outside the city are quoted per 12 hours, based on the vehicle, destination and itinerary. The Hilux Tamaraw is quoted on request.' },
      { q: 'Do you offer 12-hour self-drive rentals?', a: 'Yes. A 12-hour self-drive rental is available on request, and the rate is quoted separately. Our standard self-drive rate is per day of 24 hours.' },
    ],
  },
  {
    title: 'Destinations & Transportation',
    items: [
      { q: 'Do you offer airport and port transfers?', a: 'Yes. We do transfers to and from Mactan-Cebu International Airport, the Cebu City piers and ports, Hagnaya Port and Maya Port.' },
      { q: 'Where in Cebu can you take us?', a: 'We provide transportation services throughout Cebu, including Cebu City tours, Busay mountain tours, Cordova, Simala, Moalboal, Badian, Kawasan Falls, Oslob, and many other destinations across Northern and Southern Cebu. Every trip is tailored to your preferred itinerary, giving you the flexibility to explore Cebu at your own pace.' },
      { q: 'Do you provide transportation for weddings, events and companies?', a: 'Yes. We arrange wedding and event transportation as well as corporate and private transfers for teams and guests.' },
    ],
  },
  {
    title: 'Booking & Policies',
    items: [
      { q: 'How do I book, and is there a reservation fee?', a: 'Send us your travel date, pickup point, stops, destination and the number of passengers and bags. We check availability and send a quote. To confirm, pay a reservation fee of 20% of the initial quotation.' },
      { q: 'What happens if I cancel or reschedule?', a: 'Refunds apply to the reservation fee: a full refund if you cancel at least 7 days before the trip, 50% if you cancel 3–6 days before, and no refund 1–2 days before. You may reschedule once at no charge.' },
      { q: 'What do I need for a self-drive rental?', a: 'The driver must be at least 23 years old and have held a physical driver’s license for at least 2 years. Bring a valid government-issued ID, which we keep during the rental and return when it ends. Foreign license holders can drive for up to 90 days after arriving in the Philippines, with an International Driving Permit if the license isn’t in English. A refundable security deposit equal to one day’s rate is required and is returned within 7–15 business days. Self-drive vehicles stay within the Province of Cebu unless we approve otherwise in writing.' },
      { q: 'How can I pay?', a: 'We accept cash, GCash and bank transfer. A reservation fee of 20% of your quotation confirms the booking, and our team sends the balance and payment details.' },
    ],
  },
  {
    title: 'Office & Contact',
    items: [
      { q: 'Where is your office?', a: <>Our office is at <a href={MAPS} target="_blank" rel="noopener">{ADDRESS}</a>.</> },
      { q: 'What are your office hours?', a: 'Monday to Saturday, 8:00 AM to 5:00 PM. We reply to messages outside office hours too.' },
      { q: 'Is SHAMA licensed and insured?', a: 'Yes. SHAMA Travel and Tours is accredited by the Department of Tourism (DOT) and holds a Certificate of Public Convenience (CPC) from the LTFRB. Our vehicles are registered with the LTO and covered by commercial/rental insurance. We are registered with the DTI (Business Name Certificate) and the BIR (Certificate of Registration, Form 2303), with DOLE and employer registrations, and we hold our local government permits and certificates, including the Fire Safety Inspection Certificate (FSIC), sanitary permit and health certificates.' },
    ],
  },
];

export type Review = { name: string; source: string; text: string; rating: number; rot: string; lift: string };

export const REVIEWS: Review[] = [
  { name: 'Michael M.', source: 'Google review', rating: 5, rot: '-2.4deg', lift: '6px', text: 'Excellent service from start to finish. We had a fantastic experience renting their Grandia Tourer, driver was very professional and was very helpful and he drove smoothly. A very luxurious experience indeed. I highly recommend their van rental.' },
  { name: 'Zhac G.', source: 'Google review', rating: 5, rot: '1.6deg', lift: '-4px', text: 'Highly recommended! The unit was clean and in good condition and the whole booking process was smooth and hassle free. The staff were very accommodating and responsive to our inquiries. Thank you for the excellent services.' },
  { name: 'Michael H.', source: 'Google review · Translated from Cebuano', rating: 5, rot: '-1.1deg', lift: '10px', text: 'Good quality of service. Fast reply to inquiries. Our trip was safe and comfortable. Highly recommended Shama Travel and Tours. Thank you so much.' },
];

export const REVIEW_SCORE = { score: '5.0', count: 12 };

/** photo: file name in /public/destinations (plus a -540 version), or '' while the photo is still to come (an empty dark tile shows). */
export type Destination = { key: string; title: string; text: string; photo: string; alt: string };

export const DESTINATIONS: Destination[] = [
  { key: 'city', title: 'Cebu City', photo: 'cebu-city-magellans-cross', text: 'Discover Cebu’s rich history, from Magellan’s Cross to its timeless heritage landmarks.', alt: 'Magellan’s Cross in Cebu City: the octagonal stone kiosk with its tiled roof, framed by palm trees' },
  { key: 'highlands', title: 'The Highlands', photo: 'highlands-tops-lookout', text: 'Escape to the highlands for cool mountain views, colorful gardens, and breathtaking hilltop sights.', alt: 'Tops Lookout in Busay at dusk: the circular viewing deck lit up above the mountains of Cebu' },
  { key: 'around', title: 'Around Cebu', photo: 'around-cebu-waterfall', text: 'Discover Cebu beyond the city, from scenic mountain roads and cool highlands to charming countryside escapes and breathtaking viewpoints.', alt: 'A waterfall pouring over mossy rocks into a turquoise pool, surrounded by jungle' },
  { key: 'coast', title: 'Islands & Coast', photo: 'around-cebu-moalboal', text: 'Find your island escape with crystal-clear waters, scenic coastlines, and relaxing seaside adventures.', alt: 'Aerial view of the Moalboal coastline, with outrigger boats on clear turquoise water' },
];

/** The three rental arrangements, in the order of the tiles under the hero. */
export type ServiceOption = { service: Service; title: string; text: string; cta: string };

export const SERVICE_OPTIONS: ServiceOption[] = [
  { service: 'All-in', title: 'All-in package', text: 'Vehicle, driver, and fuel included.', cta: 'Get an All-in Quote' },
  { service: 'Unit and Driver Only', title: 'Vehicle and Driver Only', text: 'Travel with a professional local driver.', cta: 'Request a Quote' },
  { service: 'Self-drive', title: 'Self-drive', text: 'Explore Cebu at your own pace.', cta: 'Get a Self-Drive Quote' },
];

/** Line icons for the three arrangements, in SERVICE_OPTIONS order (24 × 24 viewBox, round strokes; the <svg> is the caller's). */
export const SERVICE_ICONS = [
  // All-in: fuel included
  <><path d="M3 22h12M4 9h10" /><path d="M14 22V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v18" /><path d="M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0V9.8a2 2 0 0 0-.6-1.4L18 5" /></>,
  // Vehicle and driver: a driver
  <><circle cx="12" cy="8" r="5" /><path d="M20 21a8 8 0 0 0-16 0" /></>,
  // Self-drive: a car
  <><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" /><circle cx="7" cy="17" r="2" /><path d="M9 17h6" /><circle cx="17" cy="17" r="2" /></>,
];

export const STEPS = [
  { title: 'Tell us about your trip', text: 'Send us your travel date, pickup point, planned stops, and destination. Let us know how many people are traveling and how many bags you’ll bring.' },
  { title: 'Review your quote', text: 'We’ll check availability and send you the vehicle details, rate, and what’s included. Review the itinerary with our team before you book.' },
  { title: 'Reserve your vehicle', text: 'Once you’re happy with the quote, pay the 20% reservation fee to confirm your booking.' },
];
