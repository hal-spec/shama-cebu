// Contact details used across the site (header, footer, booking panel, quote form).
export const PHONES = [
  { display: '0917-177-8044', e164: '+639171778044' },
  { display: '0995-762-9196', e164: '+639957629196' },
] as const;

/** Number the quote form sends Text and Viber messages to. */
export const QUOTE_PHONE = '+639957629196';
export const EMAIL = 'shamacebutours@gmail.com';
export const MESSENGER = 'https://m.me/shamatravelandtoursofficial';
export const FACEBOOK = 'https://www.facebook.com/shamatravelandtoursofficial';
export const INSTAGRAM = 'https://www.instagram.com/shamarentacar/';
export const MAPS = 'https://maps.app.goo.gl/fLKvt3Wxi697aTTw6';
export const ADDRESS = 'Baseline Compound, R. Aboitiz St., Capitol Site, Cebu City 6000';

export const GOOGLE_REVIEWS =
  'https://www.google.com/maps/search/?api=1&query=Shama%20Travel%20%26%20Tours&query_place_id=ChIJecdL1QGZqTMR5EgBEhiNXOA';
export const GOOGLE_WRITE_REVIEW = 'https://g.page/r/CeRIARIYjVzgEBM/review';

export const SMS_BODY =
  'Hi SHAMA, I would like a quote.%0ATravel date: %0APickup: %0ADestination: %0APassengers: ';

export function defaultMailto() {
  return `mailto:${EMAIL}?subject=Trip%20quote%20request&body=Hello%20SHAMA!%0ATravel%20date%3A%20%0APickup%3A%20%0ADestination%3A%20%0APassengers%3A%20`;
}

/** Email link for a specific inquiry (set by service links such as "Corporate transportation"). */
export function inquiryMailto(subject: string) {
  return `mailto:${EMAIL}?subject=${encodeURIComponent(subject + ' inquiry')}&body=${encodeURIComponent(
    `Hello SHAMA! I would like to inquire about ${subject}.\nTravel date: \nPickup: \nDestination: \nPassengers or cargo: `,
  )}`;
}
