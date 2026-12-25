import { agents } from './properties';

export const site = {
  name: 'Horizon Properties',
  phone: '(555) 246-7890',
  phoneHref: 'tel:+15552467890',
  email: 'hello@horizonproperties.com',
  address: {
    line1: '410 W 2nd Street, Suite 900',
    line2: 'Austin, Texas 78701',
  },
  hours: 'Mon – Fri, 9:00 – 18:00 CT',
};

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Properties', to: '/properties' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Team', to: '/team' },
  { label: 'Contact', to: '/contact' },
];

export const team = agents;

export interface Service {
  id: string;
  title: string;
  description: string;
  image: string;
  points: string[];
}

export const services: Service[] = [
  {
    id: 'luxury-home-sales',
    title: 'Luxury Home Sales',
    description:
      'Representation for architecturally significant homes, from first valuation to closing. We present each property to a qualified private audience.',
    image: '/images/svc-1.webp',
    points: ['Private market previews', 'Curated buyer introductions', 'Negotiation and closing'],
  },
  {
    id: 'property-investment',
    title: 'Property Investment',
    description:
      'Acquisition strategy for residential portfolios. We model yield, hold period and exit before a single offer is written.',
    image: '/images/svc-2.webp',
    points: ['Portfolio modelling', 'Off-market sourcing', 'Due diligence support'],
  },
  {
    id: 'property-marketing',
    title: 'Property Marketing',
    description:
      'Editorial photography, film and print for exceptional houses. Every listing is produced as a story, not a listing sheet.',
    image: '/images/svc-3.webp',
    points: ['Architectural photography', 'Film and print', 'Private launch events'],
  },
  {
    id: 'real-estate-advisory',
    title: 'Real Estate Advisory',
    description:
      'Independent advice on acquisition, disposition and development — including architect selection and planning strategy.',
    image: '/images/svc-4.webp',
    points: ['Acquisition advisory', 'Development feasibility', 'Design team assembly'],
  },
  {
    id: 'property-valuation',
    title: 'Property Valuation',
    description:
      'Detailed, evidence-based valuations for lending, estate planning and pre-market positioning.',
    image: '/images/svc-5.webp',
    points: ['Comparable analysis', 'Condition assessment', 'Written valuation report'],
  },
  {
    id: 'relocation-services',
    title: 'Relocation Services',
    description:
      'A single point of contact for families moving between cities or countries, from schools to staffing.',
    image: '/images/svc-6.webp',
    points: ['Neighbourhood orientation', 'School and staffing introductions', 'Settling-in support'],
  },
];

export const stats = [
  { value: '480+', label: 'Homes placed' },
  { value: '$1.4B', label: 'Property transacted' },
  { value: '18', label: 'Years in practice' },
  { value: '96%', label: 'Client referral rate' },
];

export const values = [
  {
    title: 'Architectural judgement',
    body: 'We are trained to read a building — proportion, material, light. It is the difference between a listing and a recommendation.',
  },
  {
    title: 'Quiet discretion',
    body: 'A significant share of our transactions never reach a public portal. Confidentiality is a service, not a courtesy.',
  },
  {
    title: 'Long horizons',
    body: 'We advise for the decade, not the quarter. Many of our clients have bought and sold with us three times over.',
  },
];
