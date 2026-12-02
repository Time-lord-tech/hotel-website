export type SuiteItem = {
  id: string;
  name: string;
  category: string;
  ratePerNight: number;
  size: string;
  occupancy: string;
  bedding: string;
  summary: string;
  image: string;
  amenities: string[];
};

export type ExperienceItem = {
  title: string;
  subtitle: string;
  desc: string;
  image: string;
};

export type ReviewItem = {
  quote: string;
  author: string;
  role: string;
};

export type ConciergeSpot = {
  id: string;
  name: string;
  category: 'Dining' | 'Wellness' | 'Culture';
  distance: string;
  description: string;
  mapUrl: string;
};

export const suitesData: SuiteItem[] = [
  {
    id: 'courtyard-king',
    name: 'Courtyard Sanctuary King',
    category: 'Signature Room',
    ratePerNight: 340,
    size: '48 sqm',
    occupancy: 'Up to 2 Guests',
    bedding: '1 Bespoke King Bed',
    summary:
      'Sunlit travertine interiors opening onto our private botanical courtyard with rain shower and artisan espresso bar.',
    image:
      'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?q=80&w=1000&auto=format&fit=crop',
    amenities: [
      'Private garden terrace',
      'Belgian linen bedding & blackout drapery',
      'Soaking stone tub & rain shower',
      'In-suite specialty pour-over coffee bar',
      'Complimentary breakfast for two',
      '24/7 private butler messaging',
    ],
  },
  {
    id: 'deluxe-ocean',
    name: 'Horizon Panorama Suite',
    category: 'Corner Suite',
    ratePerNight: 520,
    size: '74 sqm',
    occupancy: 'Up to 3 Guests',
    bedding: '1 King + Lounge Daybed',
    summary:
      'Floor-to-ceiling wraparound glazing framing uninterrupted skyline and sunset horizons with a separate dining salon.',
    image:
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1000&auto=format&fit=crop',
    amenities: [
      '270-degree corner skyline terrace',
      'Dedicated living & dining salon',
      'Curated wine chiller & welcome pairing',
      'Freestanding sculptural bath',
      'Priority chef’s table dining access',
      'Complimentary airport chauffeur one-way',
    ],
  },
  {
    id: 'terrace-villa',
    name: 'Architectural Garden Suite',
    category: 'Private Terrace',
    ratePerNight: 680,
    size: '96 sqm',
    occupancy: 'Up to 4 Guests',
    bedding: '1 King + Optional Twin Studio',
    summary:
      'Warm oak joinery, private heated plunge deck, and acoustic serenity designed for extended restorative retreats.',
    image:
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1000&auto=format&fit=crop',
    amenities: [
      'Heated private plunge terrace',
      'Custom oak library & work atelier',
      'Complimentary 60-minute thermal spa ritual',
      'Daily pressed garment service',
      'Evening turndown aromatherapy',
      'Late 2:00 PM direct-booking checkout',
    ],
  },
  {
    id: 'presidential-penthouse',
    name: 'The Luxe Penthouse',
    category: 'Top-Floor Residence',
    ratePerNight: 1250,
    size: '185 sqm',
    occupancy: 'Up to 6 Guests',
    bedding: '2 King Suites + Private Lounge',
    summary:
      'Our crown residence spanning the top floor with panoramic limestone decks, private kitchen, and dedicated host.',
    image:
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1000&auto=format&fit=crop',
    amenities: [
      'Direct private elevator foyer',
      'Outdoor sunset lounge & fire pit',
      'Private chef in-suite dinner setup',
      'Round-trip luxury sedan transfers',
      'Unlimited thermal spa & sauna access',
      'Dedicated 24-hour residence curator',
    ],
  },
];

export const experiencesData: ExperienceItem[] = [
  {
    title: 'Architectural Suites',
    subtitle: 'Natural Stone & Timber',
    desc: 'Every room is sculpted with travertine, brushed bronze, and acoustic calm for restorative rest.',
    image:
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=800&auto=format&fit=crop',
  },
  {
    title: 'Private Dining Salon',
    subtitle: 'Seasonal Tasting Menus',
    desc: 'Eight-course wood-fired gastronomy paired with biodynamic wines curated by our executive chef.',
    image:
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=800&auto=format&fit=crop',
  },
  {
    title: 'Thermal Spa Sanctuary',
    subtitle: 'Hydrotherapy & Sound',
    desc: 'Mineral plunge pools, cedar dry saunas, and slow-rhythm botanical bodywork tailored to your stay.',
    image:
      'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=800&auto=format&fit=crop',
  },
  {
    title: 'Dedicated Concierge',
    subtitle: '24/7 Bespoke Access',
    desc: 'Private gallery viewings, airport transfers, and tailored itineraries handled effortlessly.',
    image:
      'https://images.unsplash.com/photo-1556745753-b2904692b3cd?q=80&w=800&auto=format&fit=crop',
  },
];

export const reviewsData: ReviewItem[] = [
  {
    quote:
      'Every detail feels quiet, intentional, and deeply restorative. Direct booking included early check-in and the finest breakfast terrace of our trip.',
    author: 'Elena M.',
    role: 'Horizon Panorama Suite · Verified Stay',
  },
  {
    quote:
      'Rarely does architectural minimalism feel this warm. From the travertine soaking tub to the concierge dinner recommendations, it exceeded five-star standards.',
    author: 'Marcus & Claire T.',
    role: 'Architectural Garden Suite · Verified Stay',
  },
  {
    quote:
      'Seamless arrival, zero friction during booking, and genuinely thoughtful hospitality. The thermal spa sanctuary alone is worth returning for.',
    author: 'Kenji H.',
    role: 'Courtyard Sanctuary King · Verified Stay',
  },
];

export const conciergeSpots: ConciergeSpot[] = [
  {
    id: 'atelier-table',
    name: 'Atelier Hearth & Wine Bar',
    category: 'Dining',
    distance: '3 min walk',
    description: 'Open-fire seasonal tasting menu and artisanal sourdough cellar prized by local chefs.',
    mapUrl: 'https://maps.google.com/?q=Fine+Dining+Restaurant+Makati',
  },
  {
    id: 'roastery-lab',
    name: 'Solstice Specialty Coffee Pavilion',
    category: 'Dining',
    distance: '5 min walk',
    description: 'Single-origin pour-overs, ceremonial matcha, and courtyard pastries bathed in morning light.',
    mapUrl: 'https://maps.google.com/?q=Specialty+Coffee+Makati',
  },
  {
    id: 'botanical-bath',
    name: 'Luxe Thermal Hydrotherapy House',
    category: 'Wellness',
    distance: 'On-property · Level 3',
    description: 'Heated mineral circuit, cold plunge, and eucalyptus steam suites exclusive to guests.',
    mapUrl: 'https://maps.google.com/?q=Luxury+Spa+Makati',
  },
  {
    id: 'sculpture-park',
    name: 'Ayala Triangle & Contemporary Gallery',
    category: 'Culture',
    distance: '6 min walk',
    description: 'Tree-lined architectural walkways, rotating modern art exhibitions, and quiet morning trails.',
    mapUrl: 'https://maps.google.com/?q=Ayala+Museum+Makati',
  },
  {
    id: 'design-district',
    name: 'Artisan Design & Ceramics District',
    category: 'Culture',
    distance: '10 min drive',
    description: 'Independent studios showcasing hand-thrown stoneware, woven textiles, and bespoke furniture.',
    mapUrl: 'https://maps.google.com/?q=Art+Gallery+Makati',
  },
  {
    id: 'rooftop-pilates',
    name: 'Skyline Reformer & Mobility Studio',
    category: 'Wellness',
    distance: '4 min walk',
    description: 'Private sunrise reformer pilates and breathwork sessions with complimentary guest passes.',
    mapUrl: 'https://maps.google.com/?q=Pilates+Studio+Makati',
  },
];
