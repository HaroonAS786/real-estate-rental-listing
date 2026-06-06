import {colors} from '../theme/theme';

export type ScreenName =
  | 'splash'
  | 'auth'
  | 'home'
  | 'listings'
  | 'search'
  | 'map'
  | 'details'
  | 'gallery'
  | 'favorites'
  | 'agent'
  | 'inquiry'
  | 'profile';

export interface Property {
  id: string;
  title: string;
  location: string;
  country: string;
  purpose: 'For sale' | 'For rent' | 'Short stay';
  price: string;
  beds: number;
  baths: number;
  area: string;
  type: string;
  agentId: string;
  featured: boolean;
  accent: string;
  description: string;
  features: string[];
}

export interface Agent {
  id: string;
  name: string;
  agency: string;
  markets: string;
  rating: string;
  phone: string;
  bio: string;
}

export const agents: Agent[] = [
  {
    id: 'maya',
    name: 'Maya Kapoor',
    agency: 'Atlas Prime Estates',
    markets: 'Dubai, Kuala Lumpur, Bali, Miami',
    rating: '4.9',
    phone: '+971 55 010 4455',
    bio: 'Luxury residential specialist for global investors, relocation clients, and premium rental operators.',
  },
  {
    id: 'oliver',
    name: 'Oliver Hart',
    agency: 'Northbank Property Group',
    markets: 'London, Amsterdam, Manchester',
    rating: '4.8',
    phone: '+44 20 7946 0821',
    bio: 'Prime city homes, family rentals, and relocation advisory across the U.K. and European markets.',
  },
];

export const properties: Property[] = [
  {
    id: 'dubai-penthouse',
    title: 'Marina Skyline Penthouse',
    location: 'Dubai Marina, Dubai',
    country: 'UAE',
    purpose: 'For sale',
    price: 'AED 6.9M',
    beds: 4,
    baths: 5,
    area: '410 sqm',
    type: 'Penthouse',
    agentId: 'maya',
    featured: true,
    accent: colors.primary,
    description:
      'A full-floor penthouse with panoramic marina views, private lift access, and hotel-grade amenities.',
    features: ['Marina and sea view', 'Private lift', '3 parking spaces', '24/7 concierge'],
  },
  {
    id: 'chelsea-townhouse',
    title: 'Chelsea Garden Townhouse',
    location: 'Chelsea, London',
    country: 'U.K.',
    purpose: 'For rent',
    price: 'GBP 14.5K/mo',
    beds: 3,
    baths: 3,
    area: '220 sqm',
    type: 'Townhouse',
    agentId: 'oliver',
    featured: true,
    accent: colors.emerald,
    description:
      'Elegant furnished townhouse with a private garden, refined interiors, and easy access to Sloane Square.',
    features: ['Private garden', 'Furnished', 'Mews address', '8 min to transport'],
  },
  {
    id: 'klcc-serviced',
    title: 'KLCC Serviced Residence',
    location: 'KLCC, Kuala Lumpur',
    country: 'Malaysia',
    purpose: 'For sale',
    price: 'MYR 2.45M',
    beds: 2,
    baths: 2,
    area: '118 sqm',
    type: 'Apartment',
    agentId: 'maya',
    featured: false,
    accent: colors.gold,
    description:
      'Investor-friendly serviced apartment with skyline views, flexible rental management, and premium facilities.',
    features: ['Skyline view', 'Short-stay ready', 'Infinity pool', 'Biometric security'],
  },
  {
    id: 'jordaan-canal',
    title: 'Jordaan Canal Apartment',
    location: 'Jordaan, Amsterdam',
    country: 'Netherlands',
    purpose: 'For rent',
    price: 'EUR 5.2K/mo',
    beds: 2,
    baths: 2,
    area: '104 sqm',
    type: 'Apartment',
    agentId: 'oliver',
    featured: false,
    accent: colors.violet,
    description:
      'Character-filled canal apartment with restored details, modern kitchen, and bike-friendly city access.',
    features: ['Canal front', 'Energy label A', 'Private storage', 'Restored interiors'],
  },
  {
    id: 'canggu-villa',
    title: 'Canggu Wellness Villa',
    location: 'Canggu, Bali',
    country: 'Indonesia',
    purpose: 'Short stay',
    price: 'USD 380/night',
    beds: 3,
    baths: 3,
    area: '260 sqm',
    type: 'Villa',
    agentId: 'maya',
    featured: true,
    accent: colors.coral,
    description:
      'Short-stay villa with pool, outdoor lounge, work-from-home suite, and proven holiday rental appeal.',
    features: ['Private pool', 'Nightly stays', 'Dedicated workspace', 'Outdoor lounge'],
  },
];

export const propertyTypes = ['Apartment', 'Villa', 'Penthouse', 'Townhouse', 'Short-Term Rental'];

export const featuredProperties = properties.filter(property => property.featured);

export const getAgent = (agentId: string) =>
  agents.find(agent => agent.id === agentId) ?? agents[0];
