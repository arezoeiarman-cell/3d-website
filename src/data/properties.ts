export type PropertyType =
  | 'Villa'
  | 'Modern'
  | 'Estate'
  | 'Residence'
  | 'Retreat'
  | 'Lake House'
  | 'Penthouse'
  | 'House'
  | 'Chalet';

export interface Agent {
  id: string;
  name: string;
  role: string;
  phone: string;
  email: string;
  photo: string;
  bio: string;
}

export interface Property {
  id: string;
  slug: string;
  name: string;
  city: string;
  state: string;
  country: string;
  price: number;
  type: PropertyType;
  beds: number;
  baths: number;
  sqft: number;
  lot: string;
  year: number;
  featured: boolean;
  summary: string;
  description: string;
  architectNote: string;
  features: string[];
  amenities: string[];
  images: string[];
  agentId: string;
}

export const agents: Agent[] = [
  {
    id: 'daniel-morgan',
    name: 'Daniel Morgan',
    role: 'Managing Director',
    phone: '(555) 246-7890',
    email: 'daniel@horizonproperties.com',
    photo: '/images/team-1.webp',
    bio:
      "Daniel founded Horizon Properties in 2008 after a decade in architecture and development. He leads the firm's private client work and has transacted more than $600M in residential property.",
  },
  {
    id: 'olivia-carter',
    name: 'Olivia Carter',
    role: 'Luxury Property Advisor',
    phone: '(555) 246-7812',
    email: 'olivia@horizonproperties.com',
    photo: '/images/team-2.webp',
    bio:
      "Olivia advises buyers and sellers of architecturally significant homes across California and Texas, with a particular focus on glass-and-timber residences.",
  },
  {
    id: 'james-wilson',
    name: 'James Wilson',
    role: 'Investment Consultant',
    phone: '(555) 246-7834',
    email: 'james@horizonproperties.com',
    photo: '/images/team-3.webp',
    bio:
      "James builds and manages residential portfolios for private investors, modelling yield, hold period and exit before a single offer is written.",
  },
  {
    id: 'sophia-bennett',
    name: 'Sophia Bennett',
    role: 'Senior Property Specialist',
    phone: '(555) 246-7856',
    email: 'sophia@horizonproperties.com',
    photo: '/images/team-4.webp',
    bio:
      "Sophia leads the firm's waterfront and penthouse practice, and is the first call for many of our long-standing clients.",
  },
];

export const properties: Property[] = [
  {
    id: 'lakeside-modern-villa',
    slug: 'lakeside-modern-villa',
    name: 'Lakeside Modern Villa',
    city: 'Austin',
    state: 'Texas',
    country: 'USA',
    price: 2350000,
    type: 'Villa',
    beds: 5,
    baths: 4,
    sqft: 4200,
    lot: '0.6 acres',
    year: 2021,
    featured: true,
    summary:
      'A glass-walled lakeside villa where the living room opens directly onto a mirrored infinity edge.',
    description:
      'Set on a quiet stretch of Lake Austin, this residence was conceived as a single continuous space between water and sky. Floor-to-ceiling glazing wraps the main pavilion, dissolving the boundary between the great room and the terrace, while a cantilevered roof shades the outdoor lounge through the heat of the afternoon. Interiors pair honed limestone with warm oak and brushed brass — restrained, tactile, and built to age gracefully.',
    architectNote:
      'The house is organised around a single sightline: entry gallery, living pavilion, water. Every other room turns toward it.',
    features: [
      'Cantilevered roof over outdoor lounge',
      'Floor-to-ceiling glazing throughout',
      'Honed limestone and oak interiors',
      'Private boat dock with lift',
    ],
    amenities: [
      'Infinity edge pool',
      'Wine room',
      'Home cinema',
      'Outdoor kitchen',
      'Smart climate control',
      'Three-car garage',
      'Guest pavilion',
      'Landscaped gardens',
    ],
    images: ['/images/p1-a.webp', '/images/p1-b.webp', '/images/p1-c.webp', '/images/p1-d.webp'],
    agentId: 'olivia-carter',
  },
  {
    id: 'pacific-glass-house',
    slug: 'pacific-glass-house',
    name: 'Pacific Glass House',
    city: 'Malibu',
    state: 'California',
    country: 'USA',
    price: 4800000,
    type: 'Modern',
    beds: 4,
    baths: 3,
    sqft: 3850,
    lot: '0.9 acres',
    year: 2019,
    featured: true,
    summary:
      'A cliffside glass pavilion with uninterrupted Pacific views from every principal room.',
    description:
      'Perched above the Pacific, Pacific Glass House is an exercise in transparency. Structural steel is kept deliberately thin so the ocean reads as the only wall. A floating stair connects the gallery level to the principal suite below, where a private terrace steps down to a sheltered pool deck. The material palette — pale concrete, blackened steel, bleached oak — is quiet enough to let the horizon do the talking.',
    architectNote:
      'We spent a year on the window mullions alone. At this proximity to the ocean, the frame is the architecture.',
    features: [
      'Full-height ocean-facing glazing',
      'Floating steel and oak staircase',
      'Sheltered south-facing pool deck',
      'Direct beach access path',
    ],
    amenities: [
      'Heated lap pool',
      'Outdoor fireplace',
      'Primary suite terrace',
      'Gym and sauna',
      'Two-car garage',
      'Solar and battery storage',
      'Gated motor court',
      'Guest suite',
    ],
    images: ['/images/p2-a.webp', '/images/p2-b.webp', '/images/p2-c.webp', '/images/p2-d.webp'],
    agentId: 'daniel-morgan',
  },
  {
    id: 'desert-horizon-estate',
    slug: 'desert-horizon-estate',
    name: 'Desert Horizon Estate',
    city: 'Scottsdale',
    state: 'Arizona',
    country: 'USA',
    price: 3150000,
    type: 'Estate',
    beds: 5,
    baths: 4,
    sqft: 4800,
    lot: '1.4 acres',
    year: 2020,
    featured: true,
    summary:
      'Low-slung desert modernism with deep overhangs, shaded courtyards and a mountain-facing pool.',
    description:
      'Desert Horizon Estate borrows its logic from the landscape: thick walls to the west, open courtyards to the north, and a roofline that lifts toward the McDowell Mountains. Rammed earth and warm plaster give the interiors a soft, chalky calm, while clerestory glazing pulls desert light deep into the plan. Evenings are spent in the courtyard, where a fire channel runs the length of the terrace.',
    architectNote:
      'The house turns its back on the road and opens entirely to the mountain. Orientation is the whole design.',
    features: [
      'Rammed earth feature walls',
      'Deep shaded overhangs',
      'Clerestory daylighting',
      'Two enclosed courtyards',
    ],
    amenities: [
      'Mountain-view pool',
      'Fire terrace',
      'Casita guest house',
      'Outdoor kitchen',
      'Desert botanical garden',
      'Four-car garage',
      'Solar array',
      'Evaporative cooling',
    ],
    images: ['/images/p3-a.webp', '/images/p3-b.webp', '/images/p3-c.webp', '/images/p3-d.webp'],
    agentId: 'james-wilson',
  },
  {
    id: 'oceanfront-residence',
    slug: 'oceanfront-residence',
    name: 'Oceanfront Residence',
    city: 'Miami',
    state: 'Florida',
    country: 'USA',
    price: 5200000,
    type: 'Residence',
    beds: 4,
    baths: 5,
    sqft: 3600,
    lot: '0.4 acres',
    year: 2018,
    featured: true,
    summary:
      'A waterfront residence with a double-height living hall and a terrace that meets the bay.',
    description:
      'On a protected bay-front lot, Oceanfront Residence frames water on two sides. A double-height living hall anchors the plan, wrapped in bronze-toned glazing that filters the glare of the Florida sun. The kitchen opens to a loggia for year-round dining, and the primary suite occupies the entire upper floor with a private sunrise terrace.',
    architectNote:
      'Two walls of glass, one roof plane, and a pool that reads as an extension of the bay.',
    features: [
      'Double-height living hall',
      'Bronze-toned solar glazing',
      'Loggia dining terrace',
      'Full-floor primary suite',
    ],
    amenities: [
      'Bay-front pool',
      'Private dock',
      'Summer kitchen',
      'Elevator',
      'Staff suite',
      'Two-car garage',
      'Generator backup',
      'Hurricane glazing',
    ],
    images: ['/images/p4-a.webp', '/images/p4-b.webp', '/images/p4-c.webp', '/images/p4-d.webp'],
    agentId: 'sophia-bennett',
  },
  {
    id: 'modern-hillside-retreat',
    slug: 'modern-hillside-retreat',
    name: 'Modern Hillside Retreat',
    city: 'Los Angeles',
    state: 'California',
    country: 'USA',
    price: 3750000,
    type: 'Retreat',
    beds: 4,
    baths: 4,
    sqft: 3400,
    lot: '0.7 acres',
    year: 2022,
    featured: true,
    summary:
      'A stepped hillside retreat that opens to canyon views from three separate terraces.',
    description:
      'Built into a steep canyon lot, this retreat steps down the hill in three quiet volumes, each with its own terrace. The main level is a single open room — kitchen, dining, living — that opens on both sides for cross-ventilation. Below, a media room and guest suite open to a deck tucked beneath the tree canopy.',
    architectNote:
      'Instead of flattening the site, we let the house follow it. Every level earns its own view.',
    features: [
      'Three stepped terrace levels',
      'Cross-ventilated open plan',
      'Canopy-level lower deck',
      'Concealed solar array',
    ],
    amenities: [
      'Canyon-view pool',
      'Media room',
      'Outdoor shower',
      'Wine wall',
      'Two-car garage',
      'Guest suite',
      'Drought-tolerant planting',
      'Smart lighting',
    ],
    images: ['/images/p5-a.webp', '/images/p5-b.webp', '/images/p5-c.webp', '/images/p5-d.webp'],
    agentId: 'olivia-carter',
  },
  {
    id: 'palm-garden-residence',
    slug: 'palm-garden-residence',
    name: 'Palm Garden Residence',
    city: 'Beverly Hills',
    state: 'California',
    country: 'USA',
    price: 6400000,
    type: 'Estate',
    beds: 6,
    baths: 6,
    sqft: 5900,
    lot: '1.1 acres',
    year: 2017,
    featured: true,
    summary:
      'A gated estate wrapped around a mature palm garden, with a guest house and resort pool.',
    description:
      'Palm Garden Residence is arranged around a central garden court, so every principal room looks onto greenery rather than the street. The plan is generous but calm: a formal living room, a family kitchen that opens to a shaded loggia, and six suites across two wings. A detached guest house and a resort-scale pool complete the grounds.',
    architectNote:
      'The palms were here first. The house was drawn around them, not the other way around.',
    features: [
      'Central garden court',
      'Two symmetric bedroom wings',
      'Detached guest house',
      'Shaded loggia dining',
    ],
    amenities: [
      'Resort pool and spa',
      'Guest house',
      'Tennis court',
      'Wine cellar',
      'Home gym',
      'Four-car garage',
      'Gated entry',
      'Staff quarters',
    ],
    images: ['/images/p6-a.webp', '/images/p6-b.webp', '/images/p6-c.webp', '/images/p6-d.webp'],
    agentId: 'daniel-morgan',
  },
  {
    id: 'contemporary-lake-house',
    slug: 'contemporary-lake-house',
    name: 'Contemporary Lake House',
    city: 'Lake Tahoe',
    state: 'Nevada',
    country: 'USA',
    price: 2950000,
    type: 'Lake House',
    beds: 4,
    baths: 3,
    sqft: 3100,
    lot: '0.5 acres',
    year: 2021,
    featured: true,
    summary:
      'A timber-and-glass lake house with a double-height hearth and a private pier.',
    description:
      'Designed for long winters and short summers, this lake house pairs a heavy stone hearth with a light glass envelope. The great room rises two storeys, framing the water through a wall of sliding panels. A covered deck runs the full width of the house, stepping down to a private pier and a sheltered fire pit.',
    architectNote:
      'The hearth is the centre of gravity. Everything else is glass looking out at the lake.',
    features: [
      'Double-height stone hearth',
      'Full-width sliding glass wall',
      'Covered lake deck',
      'Private pier and mooring',
    ],
    amenities: [
      'Lakefront deck',
      'Fire pit terrace',
      'Boot room and ski storage',
      'Sauna',
      'Two-car garage',
      'Radiant floors',
      'Guest bunk room',
      'Boat mooring',
    ],
    images: ['/images/p7-a.webp', '/images/p7-b.webp', '/images/p7-c.webp', '/images/p7-d.webp'],
    agentId: 'james-wilson',
  },
  {
    id: 'architectural-downtown-penthouse',
    slug: 'architectural-downtown-penthouse',
    name: 'Architectural Downtown Penthouse',
    city: 'Austin',
    state: 'Texas',
    country: 'USA',
    price: 1850000,
    type: 'Penthouse',
    beds: 3,
    baths: 3,
    sqft: 2450,
    lot: 'Full floor',
    year: 2023,
    featured: true,
    summary:
      'A full-floor penthouse with a wraparound terrace above the downtown skyline.',
    description:
      'Occupying the entire top floor of a boutique tower, this penthouse opens onto a wraparound terrace on three sides. Interiors are deliberately spare — pale plaster, dark oak floors, a single monolithic kitchen island — so the skyline remains the dominant material. A private lift lobby and dedicated concierge complete the residence.',
    architectNote:
      'At this height, the city is the view and the terrace is the garden. The interior stays quiet.',
    features: [
      'Full-floor private lift lobby',
      'Wraparound terrace on three sides',
      'Monolithic stone kitchen island',
      'Dark oak flooring throughout',
    ],
    amenities: [
      'Concierge service',
      'Residents gym and pool',
      'Two parking bays',
      'Climate-controlled storage',
      'Terrace irrigation',
      'Smart home system',
      'Guest suite',
      'Secure bike room',
    ],
    images: ['/images/p8-a.webp', '/images/p8-b.webp', '/images/p8-c.webp', '/images/p8-d.webp'],
    agentId: 'sophia-bennett',
  },
  {
    id: 'the-courtyard-house',
    slug: 'the-courtyard-house',
    name: 'The Courtyard House',
    city: 'Santa Fe',
    state: 'New Mexico',
    country: 'USA',
    price: 2150000,
    type: 'House',
    beds: 3,
    baths: 3,
    sqft: 2900,
    lot: '0.8 acres',
    year: 2016,
    featured: false,
    summary:
      'An adobe-inspired house built around a shaded courtyard and a single old cottonwood.',
    description:
      'The Courtyard House takes the regional vernacular and strips it back. Thick plastered walls, deep window reveals and a portal that runs the length of the courtyard create shade without ornament. Inside, rooms are small and cool; outside, the courtyard is the largest room in the house.',
    architectNote:
      'In this climate, shade is the most valuable material you can build with.',
    features: [
      'Hand-troweled plaster walls',
      'Deep-set window reveals',
      'Covered portal',
      'Courtyard with mature cottonwood',
    ],
    amenities: [
      'Courtyard fountain',
      'Outdoor kiva fireplace',
      'Guest casita',
      'Studio',
      'Two-car garage',
      'Radiant heating',
      'Rainwater capture',
      'Native planting',
    ],
    images: ['/images/svc-1.webp', '/images/svc-4.webp', '/images/p1-c.webp', '/images/about-1.webp'],
    agentId: 'olivia-carter',
  },
  {
    id: 'cedar-ridge-residence',
    slug: 'cedar-ridge-residence',
    name: 'Cedar Ridge Residence',
    city: 'Aspen',
    state: 'Colorado',
    country: 'USA',
    price: 7200000,
    type: 'Chalet',
    beds: 5,
    baths: 5,
    sqft: 5100,
    lot: '2.3 acres',
    year: 2019,
    featured: false,
    summary:
      'A contemporary mountain chalet in cedar and glass, ski-in and ski-out.',
    description:
      'Cedar Ridge sits just below the tree line, close enough to ski home and far enough for silence. A cedar-clad upper volume floats above a stone base, with a double-height living room opening to the valley. A spa level with pool and sauna sits beneath the snow line, connected by a sculptural stair.',
    architectNote:
      'The stone base holds the mountain; the cedar volume floats above it. That contrast is the house.',
    features: [
      'Ski-in, ski-out access',
      'Floating cedar upper volume',
      'Stone base with spa level',
      'Sculptural central stair',
    ],
    amenities: [
      'Indoor pool and sauna',
      'Ski room and tuning bench',
      'Wine cellar',
      'Home theatre',
      'Heated motor court',
      'Four-car garage',
      'Guest wing',
      'Snow melt terraces',
    ],
    images: ['/images/p6-a.webp', '/images/p7-b.webp', '/images/p3-d.webp', '/images/p4-a.webp'],
    agentId: 'daniel-morgan',
  },
  {
    id: 'marina-sky-penthouse',
    slug: 'marina-sky-penthouse',
    name: 'Marina Sky Penthouse',
    city: 'Seattle',
    state: 'Washington',
    country: 'USA',
    price: 2650000,
    type: 'Penthouse',
    beds: 3,
    baths: 2,
    sqft: 2100,
    lot: 'Full floor',
    year: 2022,
    featured: false,
    summary:
      'A waterfront penthouse with harbour views, a glass-walled study and a private roof deck.',
    description:
      'Marina Sky looks west across the harbour toward the sound. A glass-walled study sits at the corner of the plan, doubling as a guest room behind a sliding oak screen. The roof deck — reached by a private stair — holds a kitchen, a fire table and a protected seating alcove for the shoulder seasons.',
    architectNote:
      'We kept the plan open to the west and put everything else behind it: storage, services, bedrooms.',
    features: [
      'Private roof deck with kitchen',
      'Glass-walled corner study',
      'Sliding oak privacy screen',
      'West-facing harbour glazing',
    ],
    amenities: [
      'Roof deck fire table',
      'Concierge and doorman',
      'Residents lounge',
      'Two parking bays',
      'Bike and kayak storage',
      'EV charging',
      'Smart blinds',
      'Secure package room',
    ],
    images: ['/images/p8-a.webp', '/images/svc-2.webp', '/images/p8-c.webp', '/images/p4-c.webp'],
    agentId: 'james-wilson',
  },
  {
    id: 'olive-grove-villa',
    slug: 'olive-grove-villa',
    name: 'Olive Grove Villa',
    city: 'Santa Barbara',
    state: 'California',
    country: 'USA',
    price: 4350000,
    type: 'Villa',
    beds: 4,
    baths: 4,
    sqft: 3800,
    lot: '1.6 acres',
    year: 2015,
    featured: false,
    summary:
      'A single-storey villa set within a working olive grove, with a loggia for long evenings.',
    description:
      'Olive Grove Villa is a low, single-storey house arranged along a covered loggia. The grove wraps three sides, so the view from the living room is silver-green in every season. Materials are local and unpretentious: lime plaster, terracotta, reclaimed oak. The pool sits at the far end of the loggia, oriented for sunset.',
    architectNote:
      'One storey, one long loggia, one grove. The plan is almost primitive, and that is the point.',
    features: [
      'Covered loggia along the full facade',
      'Working olive grove',
      'Lime plaster and terracotta',
      'Single-storey plan',
    ],
    amenities: [
      'Sunset pool',
      'Outdoor dining loggia',
      'Guest cottage',
      'Vegetable garden',
      'Two-car garage',
      'Well and irrigation',
      'Fireplace',
      'Orchard',
    ],
    images: ['/images/about-2.webp', '/images/p2-c.webp', '/images/svc-3.webp', '/images/p1-b.webp'],
    agentId: 'sophia-bennett',
  },
];

export const propertyTypes: PropertyType[] = Array.from(
  new Set(properties.map((p) => p.type)),
).sort();

export const locations: string[] = Array.from(
  new Set(properties.map((p) => `${p.city}, ${p.state}`)),
).sort();

export function formatPrice(value: number): string {
  const millions = value / 1_000_000;
  const formatted = millions >= 1 ? millions.toFixed(2) : (value / 1000).toFixed(0);
  return millions >= 1
    ? `$${formatted.replace(/\.00$/, '')} Million`
    : `$${formatted}K`;
}

export function formatPriceShort(value: number): string {
  return `$${(value / 1_000_000).toFixed(2).replace(/\.00$/, '')}M`;
}

export function getProperty(slug: string): Property | undefined {
  return properties.find((p) => p.slug === slug);
}

export function getAgent(id: string): Agent {
  return agents.find((a) => a.id === id) ?? agents[0];
}

export function getSimilarProperties(property: Property, count = 3): Property[] {
  return properties
    .filter((p) => p.id !== property.id)
    .sort((a, b) => {
      const score = (x: Property) =>
        (x.type === property.type ? 2 : 0) +
        (x.state === property.state ? 1 : 0) +
        (x.price >= property.price * 0.6 && x.price <= property.price * 1.4 ? 1 : 0);
      return score(b) - score(a);
    })
    .slice(0, count);
}
