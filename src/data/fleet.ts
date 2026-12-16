// The SHAMA fleet. Rates are in pesos, as text, exactly as the site states them.
// `hidden` keeps a vehicle's data and photos without showing it (the Hilux Tamaraw, for now).
export type Photo = { src: string; alt: string; width: number; height: number };

export type Vehicle = {
  name: string;
  kind: 'Sedan' | 'Van' | 'Cargo';
  /** Short type, e.g. "Hybrid sedan" */
  type: string;
  /** Long type for the specs list, e.g. "Toyota hybrid sedan" */
  fullType: string;
  about: string;
  /** "Up to 9 passengers · 4 captain’s seats": the part after " · " is shown as a feature */
  seats: string;
  load: string;
  /** "Cargo service" instead of "Luggage" in the specs list */
  loadLabel?: string;
  /** Starting rate with a driver (Cebu City pier transfer), or '' when quoted on request */
  driverRate: string;
  /** Self-drive rate per 24 hours, or '' when not offered self-drive */
  rate: string;
  photos: Photo[];
  /** Fleet card: vertical position of a tall first photo in the 4:3 frame, so the whole vehicle shows (default 50%) */
  cardY?: string;
  hidden?: boolean;
};

const p = (src: string, alt: string, width: number, height: number): Photo => ({ src: `/fleet/${src}.webp`, alt, width, height });

export const FLEET: Vehicle[] = [
  {
    name: 'Vios ATIV Hybrid', kind: 'Sedan', type: 'Hybrid sedan', fullType: 'Toyota hybrid sedan',
    about: 'A compact automatic for city errands and small groups.',
    seats: 'Up to 4 passengers', load: '2 large bags + 2 carry-ons', driverRate: '1,000', rate: '2,000',
    cardY: '68%',
    photos: [
      p('vios-1', 'Toyota Vios ATIV Hybrid — Front three-quarter view', 840, 1120),
      p('vios-2', 'Toyota Vios ATIV Hybrid — Front exterior', 840, 1120),
      p('vios-3', 'Toyota Vios ATIV Hybrid — Driver’s cabin', 1120, 840),
      p('vios-4', 'Toyota Vios ATIV Hybrid — Rear seats', 1120, 840),
    ],
  },
  {
    name: 'Corolla Altis Hybrid', kind: 'Sedan', type: 'Hybrid sedan', fullType: 'Toyota hybrid sedan',
    about: 'A premium sedan for business visits and private travel.',
    seats: 'Up to 4 passengers', load: '2 large bags + 2 carry-ons', driverRate: '1,300', rate: '3,500',
    photos: [
      p('altis-1', 'Toyota Corolla Altis Hybrid — Front three-quarter view', 1120, 840),
      p('altis-2', 'Toyota Corolla Altis Hybrid — Front exterior', 840, 1120),
      p('altis-3', 'Toyota Corolla Altis Hybrid — Driver’s cabin', 837, 1120),
      p('altis-4', 'Toyota Corolla Altis Hybrid — Rear seats', 1120, 840),
    ],
  },
  {
    name: 'GL Grandia', kind: 'Van', type: 'Passenger van', fullType: 'Toyota passenger van',
    about: 'Bring the family or team together for a day around Cebu.',
    seats: 'Up to 11 passengers', load: 'Up to 7 standard suitcases with the rear seats up', driverRate: '1,800', rate: '5,000',
    photos: [
      p('gl-grandia-1', 'Toyota GL Grandia — Front three-quarter view', 1120, 840),
      p('gl-grandia-2', 'Toyota GL Grandia — Side exterior', 1120, 840),
      p('gl-grandia-3', 'Toyota GL Grandia — Passenger rows', 1120, 840),
      p('gl-grandia-4', 'Toyota GL Grandia — Dashboard', 1120, 840),
      p('gl-grandia-5', 'Toyota GL Grandia — Passenger seats from the sliding door', 838, 1120),
    ],
  },
  {
    name: 'GL Grandia Tourer', kind: 'Van', type: 'Touring van', fullType: 'Toyota touring van',
    about: 'A spacious choice for multi-stop tours across the island.',
    seats: 'Up to 13 passengers', load: 'Up to 7 standard suitcases with the rear seats up', driverRate: '2,300', rate: '',
    photos: [
      p('gl-tourer-1', 'Toyota GL Grandia Tourer — Front three-quarter view', 1120, 840),
      p('gl-tourer-2', 'Toyota GL Grandia Tourer — Opposite exterior angle', 1120, 840),
      p('gl-tourer-3', 'Toyota GL Grandia Tourer — Passenger rows', 1120, 840),
      p('gl-tourer-4', 'Toyota GL Grandia Tourer — Driver’s cabin', 1120, 840),
      p('gl-tourer-5', 'Toyota GL Grandia Tourer — Rear cargo area', 896, 1120),
      p('gl-tourer-6', 'Toyota GL Grandia Tourer — Cargo floor', 896, 1120),
      p('gl-tourer-7', 'Toyota GL Grandia Tourer — Folded rear seating', 840, 1120),
      p('gl-tourer-8', 'Toyota GL Grandia Tourer — View through the rear doors', 840, 1120),
    ],
  },
  {
    name: 'Super Grandia', kind: 'Van', type: 'Executive van', fullType: 'Toyota executive van',
    about: 'Private transfers for business guests, weddings, and events.',
    seats: 'Up to 9 passengers · 4 captain’s seats', load: '6–8 bags', driverRate: '2,800', rate: '',
    photos: [
      p('super-grandia-1', 'Toyota Super Grandia — Front three-quarter view', 724, 543),
      p('super-grandia-2', 'Toyota Super Grandia — Rear exterior', 724, 543),
      p('super-grandia-3', 'Toyota Super Grandia — Captain’s seats', 724, 543),
      p('super-grandia-4', 'Toyota Super Grandia — Driver’s cabin', 724, 543),
    ],
  },
  {
    name: 'Super Grandia Elite', kind: 'Van', type: 'Luxury van', fullType: 'Toyota luxury van',
    about: 'Our executive option for VIP arrivals and special occasions.',
    seats: 'Up to 9 passengers · 4 captain’s seats', load: '6–8 bags', driverRate: '3,500', rate: '',
    cardY: '86%',
    photos: [
      p('super-grandia-elite-1', 'Toyota Super Grandia Elite — Front three-quarter view', 840, 1120),
      p('super-grandia-elite-2', 'Toyota Super Grandia Elite — Front exterior', 840, 1120),
      p('super-grandia-elite-3', 'Toyota Super Grandia Elite — Passenger seating', 840, 1120),
      p('super-grandia-elite-4', 'Toyota Super Grandia Elite — Driver’s cabin', 1120, 840),
    ],
  },
  {
    // Hidden from the public fleet for now (data and photos kept). Remove `hidden` to show it again.
    name: 'Hilux Tamaraw', kind: 'Cargo', type: 'Utility vehicle', fullType: 'Toyota utility vehicle',
    about: 'Arrange a cargo delivery or transport your group in one vehicle.',
    seats: 'Up to 15 passengers', load: 'Cargo transport available on request', loadLabel: 'Cargo service',
    driverRate: '', rate: '', hidden: true,
    photos: [
      p('tamaraw-1', 'Toyota Hilux Tamaraw — Front three-quarter view', 840, 1120),
      p('tamaraw-2', 'Toyota Hilux Tamaraw — Side exterior', 840, 1120),
      p('tamaraw-3', 'Toyota Hilux Tamaraw — Driver’s cabin', 840, 1120),
      p('tamaraw-4', 'Toyota Hilux Tamaraw — Rear bench seating', 840, 1120),
    ],
  },
];

/** Every vehicle name, for the quote form (the hidden Tamaraw included, as before). */
export const modeLabel = (v: Vehicle) => (v.rate ? 'Self-drive · With driver' : 'With driver');
