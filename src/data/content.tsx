// Home page copy that is shaped as lists: FAQ, reviews, destinations, service options.
import type { ReactNode } from 'react';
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

export type Destination = { key: string; title: string; text: string; photo: string; alt: string };

export const DESTINATIONS: Destination[] = [
  { key: 'city', title: 'Cebu City', photo: 'cebu-city-magellans-cross', text: 'Discover Cebu’s rich history, from Magellan’s Cross to its timeless heritage landmarks.', alt: 'Magellan’s Cross in Cebu City: the octagonal stone kiosk with its tiled roof, framed by palm trees' },
  { key: 'highlands', title: 'The Highlands', photo: 'highlands-tops-lookout', text: 'Escape to the highlands for cool mountain views, colorful gardens, and breathtaking hilltop sights.', alt: 'Tops Lookout in Busay at dusk: the circular viewing deck lit up above the mountains of Cebu' },
  { key: 'around', title: 'Around Cebu', photo: 'around-cebu-moalboal', text: 'Go beyond the city and experience Cebu’s beautiful coastlines, waterfalls, and unforgettable destinations.', alt: 'Aerial view of the Moalboal coastline, with outrigger boats on clear turquoise water' },
  { key: 'coast', title: 'Islands & Coast', photo: 'islands-coast-cclex-night', text: 'Find your island escape with crystal-clear waters, scenic coastlines, and relaxing seaside adventures.', alt: 'Cebu City lit up at night, with the CCLEX bridge to Cordova glowing across the water' },
];

export type ServiceOption = { title: string; text: string; cta: string; href: string; trip?: string };

export const SERVICE_OPTIONS: ServiceOption[] = [
  { title: 'All-in package', text: 'Vehicle, driver, and fuel. Get a quote based on your destination and travel hours.', cta: 'Explore all-in options', href: '#fleet' },
  { title: 'Self-drive', text: 'Choose a hybrid sedan or Grandia van. Compare daily rates for your preferred unit.', cta: 'See self-drive rates', href: '#fleet' },
  { title: 'Unit and Driver Only', text: 'Book a vehicle with a driver. Fuel is separate. Send your route and travel date for a quote.', cta: 'Request a quote', href: '#contact', trip: 'Unit and Driver Only' },
];

export const STEPS = [
  { title: 'Tell us about your trip', text: 'Send us your travel date, pickup point, planned stops, and destination. Let us know how many people are traveling and how many bags you’ll bring.' },
  { title: 'Review your quote', text: 'We’ll check availability and send you the vehicle details, rate, and what’s included. Review the itinerary with our team before you book.' },
  { title: 'Reserve your vehicle', text: 'Once you’re happy with the quote, pay the 20% reservation fee to confirm your booking.' },
];
