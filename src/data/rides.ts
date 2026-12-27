export type RideCategory = 'bike' | 'car';
export type RideFilter = 'all' | RideCategory;
export type AppScreen = 'booking' | 'tracking' | 'completed';
export type TrackingPhase = 'matching' | 'assigned' | 'arrived' | 'in_trip';

export interface LocationOption {
  id: string;
  name: string;
  area: string;
  x: number;
  y: number;
}

export interface CaptainInfo {
  id: string;
  name: string;
  rating: number;
  trips: number;
  vehicle: string;
  color: string;
  plate: string;
  photo: string;
  phoneMasked: string;
}

export interface RideOption {
  id: string;
  name: string;
  category: RideCategory;
  etaMin: number;
  tagline: string;
  badge?: string;
  seats?: number;
  baseFare: number;
  perKmRate: number;
  defaultFare: number;
  defaultOriginalFare?: number;
  icon: 'bike' | 'moped' | 'car' | 'sedan';
  captain: CaptainInfo;
}

export interface PromoOffer {
  code: string;
  title: string;
  description: string;
  bikeDiscount: number;
  carDiscount: number;
}

export interface PaymentMethodOption {
  id: 'upi' | 'cash' | 'wallet';
  label: string;
  shortLabel: string;
  subtitle: string;
}

export interface CompletedTrip {
  id: string;
  dateLabel: string;
  pickup: string;
  drop: string;
  distanceKm: number;
  durationMin: number;
  rideName: string;
  rideCategory: RideCategory;
  captainName: string;
  captainPhoto: string;
  vehicle: string;
  plate: string;
  paymentMethod: string;
  baseFare: number;
  promoCode: string | null;
  discount: number;
  tip: number;
  totalPaid: number;
  rating: number;
}

export const MAP_IMAGE_URL = '/src/assets/images/city_route_map_1798352443124.jpg';

export const PRESET_LOCATIONS: LocationOption[] = [
  {
    id: 'indiranagar',
    name: 'Indiranagar Metro Station',
    area: '100 Feet Road, Indiranagar',
    x: 96,
    y: 196,
  },
  {
    id: 'koramangala',
    name: 'Koramangala 4th Block, BDA',
    area: 'BDA Complex, Koramangala',
    x: 298,
    y: 84,
  },
  {
    id: 'mg-road',
    name: 'MG Road Metro Gate B',
    area: 'Church Street, Ashok Nagar',
    x: 138,
    y: 108,
  },
  {
    id: 'hsr',
    name: 'HSR Layout Sector 2',
    area: '27th Main Road, HSR',
    x: 256,
    y: 232,
  },
  {
    id: 'whitefield',
    name: 'ITPL Main Gate',
    area: 'Whitefield, Bengaluru',
    x: 332,
    y: 158,
  },
  {
    id: 'domlur',
    name: 'EGL Tech Park',
    area: 'Inner Ring Road, Domlur',
    x: 204,
    y: 146,
  },
];

export const RIDE_OPTIONS: RideOption[] = [
  {
    id: 'bike-taxi',
    name: 'Bike Taxi',
    category: 'bike',
    etaMin: 2,
    tagline: 'Beat traffic',
    badge: 'Fastest',
    baseFare: 30,
    perKmRate: 5.4,
    defaultFare: 59,
    defaultOriginalFare: 59,
    icon: 'bike',
    captain: {
      id: 'arjun',
      name: 'Arjun Sharma',
      rating: 4.9,
      trips: 1842,
      vehicle: 'Honda Activa 6G',
      color: 'White',
      plate: 'KA 03 JP 4821',
      photo: '/src/assets/images/captain_arjun_1798352443673.jpg',
      phoneMasked: '+91 80 4912 3301',
    },
  },
  {
    id: 'bike-boost',
    name: 'Bike Boost',
    category: 'bike',
    etaMin: 4,
    tagline: 'Priority captain',
    baseFare: 38,
    perKmRate: 6.3,
    defaultFare: 72,
    icon: 'moped',
    captain: {
      id: 'vikram',
      name: 'Vikram Nair',
      rating: 4.8,
      trips: 1126,
      vehicle: 'Ather 450X',
      color: 'Space Grey',
      plate: 'KA 01 EV 7734',
      photo: '/src/assets/images/captain_vikram_1798352443643.jpg',
      phoneMasked: '+91 80 4912 7782',
    },
  },
  {
    id: 'cab-economy',
    name: 'Cab Economy',
    category: 'car',
    etaMin: 4,
    tagline: 'AC Hatchback',
    seats: 4,
    baseFare: 72,
    perKmRate: 15.9,
    defaultFare: 158,
    icon: 'car',
    captain: {
      id: 'priya',
      name: 'Priya Menon',
      rating: 4.9,
      trips: 2305,
      vehicle: 'Maruti Swift',
      color: 'Silver',
      plate: 'KA 05 MG 2190',
      photo: '/src/assets/images/captain_priya_1798352444296.jpg',
      phoneMasked: '+91 80 4912 5140',
    },
  },
  {
    id: 'cab-sedan',
    name: 'Cab Sedan',
    category: 'car',
    etaMin: 6,
    tagline: 'Extra legroom',
    seats: 4,
    baseFare: 95,
    perKmRate: 19.2,
    defaultFare: 199,
    icon: 'sedan',
    captain: {
      id: 'rohan',
      name: 'Rohan Kulkarni',
      rating: 4.9,
      trips: 3140,
      vehicle: 'Honda Amaze',
      color: 'Pearl White',
      plate: 'KA 03 NR 8842',
      photo: '/src/assets/images/captain_rohan_1798352444078.jpg',
      phoneMasked: '+91 80 4912 9024',
    },
  },
];

export const PROMO_OFFERS: PromoOffer[] = [
  {
    code: 'RAPIDO20',
    title: '₹10 off bikes · ₹25 off cabs',
    description: 'Applied on city rides across Bengaluru',
    bikeDiscount: 10,
    carDiscount: 25,
  },
  {
    code: 'FIRST50',
    title: '₹15 off bikes · ₹40 off cabs',
    description: 'Extra savings on your next ride today',
    bikeDiscount: 15,
    carDiscount: 40,
  },
  {
    code: 'GOFAST',
    title: 'Flat ₹12 off any ride',
    description: 'Quick commute savings during peak hours',
    bikeDiscount: 12,
    carDiscount: 12,
  },
];

export const PAYMENT_METHODS: PaymentMethodOption[] = [
  {
    id: 'upi',
    label: 'UPI • GPay',
    shortLabel: 'UPI (GPay)',
    subtitle: 'Instant zero-fee payment',
  },
  {
    id: 'wallet',
    label: 'Rapido Wallet',
    shortLabel: 'Rapido Wallet',
    subtitle: 'Balance ₹420.00',
  },
  {
    id: 'cash',
    label: 'Cash',
    shortLabel: 'Cash',
    subtitle: 'Pay captain at drop-off',
  },
];

export const QUICK_CHAT_REPLIES = [
  "I'm at the metro exit",
  'Coming out in 1 min',
  'Please wait near the gate',
  'Wearing a teal shirt',
];

export const RATING_TAGS: Record<'high' | 'mid' | 'low', string[]> = {
  high: ['Smooth riding', 'Clean vehicle', 'On time', 'Polite captain'],
  mid: ['Good route', 'Safe speed', 'Easy pickup'],
  low: ['Late arrival', 'Route issue', 'Vehicle condition'],
};

export const INITIAL_TRIPS: CompletedTrip[] = [
  {
    id: 'trip-seed-1',
    dateLabel: 'Yesterday, 6:42 PM',
    pickup: 'EGL Tech Park',
    drop: 'Indiranagar Metro Station',
    distanceKm: 3.1,
    durationMin: 9,
    rideName: 'Bike Taxi',
    rideCategory: 'bike',
    captainName: 'Arjun Sharma',
    captainPhoto: '/src/assets/images/captain_arjun_1798352443673.jpg',
    vehicle: 'Honda Activa 6G',
    plate: 'KA 03 JP 4821',
    paymentMethod: 'UPI (GPay)',
    baseFare: 44,
    promoCode: 'RAPIDO20',
    discount: 10,
    tip: 10,
    totalPaid: 44,
    rating: 5,
  },
  {
    id: 'trip-seed-2',
    dateLabel: 'Mon, 9:15 AM',
    pickup: 'Koramangala 4th Block, BDA',
    drop: 'MG Road Metro Gate B',
    distanceKm: 6.8,
    durationMin: 18,
    rideName: 'Cab Economy',
    rideCategory: 'car',
    captainName: 'Priya Menon',
    captainPhoto: '/src/assets/images/captain_priya_1798352444296.jpg',
    vehicle: 'Maruti Swift',
    plate: 'KA 05 MG 2190',
    paymentMethod: 'Rapido Wallet',
    baseFare: 182,
    promoCode: 'RAPIDO20',
    discount: 25,
    tip: 0,
    totalPaid: 157,
    rating: 5,
  },
];

const TRIPS_STORAGE_KEY = 'rapido_go_trips_v1';

export function loadSavedTrips(): CompletedTrip[] {
  try {
    const raw = localStorage.getItem(TRIPS_STORAGE_KEY);
    if (!raw) return INITIAL_TRIPS;
    const parsed = JSON.parse(raw) as CompletedTrip[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_TRIPS;
  } catch {
    return INITIAL_TRIPS;
  }
}

export function saveTrips(trips: CompletedTrip[]): void {
  try {
    localStorage.setItem(TRIPS_STORAGE_KEY, JSON.stringify(trips.slice(0, 20)));
  } catch {
    // Ignore storage quota issues
  }
}

export function calculateRouteMetrics(pickup: LocationOption, drop: LocationOption) {
  if (
    (pickup.id === 'indiranagar' && drop.id === 'koramangala') ||
    (pickup.id === 'koramangala' && drop.id === 'indiranagar')
  ) {
    return { distanceKm: 5.4, durationMin: 14 };
  }
  const dx = drop.x - pickup.x;
  const dy = drop.y - pickup.y;
  const pixelDist = Math.hypot(dx, dy);
  const distanceKm = Math.max(1.8, Math.round((pixelDist / 42) * 10) / 10);
  const durationMin = Math.max(6, Math.round(distanceKm * 2.5 + 1));
  return { distanceKm, durationMin };
}

export function calculateFare(
  ride: RideOption,
  pickup: LocationOption,
  drop: LocationOption,
  promo: PromoOffer | null,
) {
  const isDefaultRoute =
    (pickup.id === 'indiranagar' && drop.id === 'koramangala') ||
    (pickup.id === 'koramangala' && drop.id === 'indiranagar');

  const { distanceKm } = calculateRouteMetrics(pickup, drop);
  const rawBaseFare = isDefaultRoute
    ? ride.defaultFare
    : Math.round(ride.baseFare + distanceKm * ride.perKmRate);

  const discount = promo
    ? ride.category === 'bike'
      ? Math.min(promo.bikeDiscount, rawBaseFare - 20)
      : Math.min(promo.carDiscount, rawBaseFare - 40)
    : 0;

  // Keep Bike Taxi at exact ₹49 when default route + RAPIDO20 matches the Stitch design
  const finalFare = Math.max(19, rawBaseFare - Math.max(0, discount));
  // For Bike Boost / Cab Economy / Cab Sedan on default route with RAPIDO20, show clean discounted prices
  if (isDefaultRoute && promo?.code === 'RAPIDO20') {
    if (ride.id === 'bike-taxi') return { baseFare: 59, discount: 10, finalFare: 49 };
    if (ride.id === 'bike-boost') return { baseFare: 72, discount: 10, finalFare: 62 };
    if (ride.id === 'cab-economy') return { baseFare: 173, discount: 25, finalFare: 148 };
    if (ride.id === 'cab-sedan') return { baseFare: 214, discount: 25, finalFare: 189 };
  }

  return {
    baseFare: rawBaseFare,
    discount: Math.max(0, discount),
    finalFare,
  };
}
