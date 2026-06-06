import { randomUUID } from "node:crypto";
import bcrypt from "bcryptjs";
import {
  AgentProfile,
  Favorite,
  Inquiry,
  Location,
  Property,
  PropertyFeature,
  PropertyImage,
  PropertyType,
  PublicUser,
  User
} from "../models/domain";

export const now = () => new Date().toISOString();
export const id = () => randomUUID();

export const db = {
  users: new Map<string, User>(),
  agentProfiles: new Map<string, AgentProfile>(),
  propertyTypes: new Map<string, PropertyType>(),
  locations: new Map<string, Location>(),
  properties: new Map<string, Property>(),
  propertyImages: new Map<string, PropertyImage>(),
  propertyFeatures: new Map<string, PropertyFeature>(),
  favorites: new Map<string, Favorite>(),
  inquiries: new Map<string, Inquiry>()
};

export const toPublicUser = (user: User): PublicUser => {
  const { passwordHash: _passwordHash, ...publicUser } = user;
  return publicUser;
};

const createSeedUser = async (
  name: string,
  email: string,
  role: User["role"],
  phone?: string
) => {
  const createdAt = now();
  const user: User = {
    id: id(),
    name,
    email,
    role,
    phone,
    passwordHash: await bcrypt.hash("password123", 10),
    createdAt,
    updatedAt: createdAt
  };

  db.users.set(user.id, user);
  return user;
};

const createAgentProfile = (
  user: User,
  input: Omit<AgentProfile, "id" | "userId" | "createdAt" | "updatedAt">
) => {
  const createdAt = now();
  const profile: AgentProfile = {
    id: id(),
    userId: user.id,
    ...input,
    createdAt,
    updatedAt: createdAt
  };

  db.agentProfiles.set(profile.id, profile);
  return profile;
};

const seedPropertyTypes = () => {
  const types: PropertyType[] = [
    {
      id: "apartment",
      name: "Apartment",
      category: "residential",
      description: "Urban apartments, flats, and serviced residences."
    },
    {
      id: "villa",
      name: "Villa",
      category: "residential",
      description: "Detached homes, luxury villas, and family estates."
    },
    {
      id: "penthouse",
      name: "Penthouse",
      category: "residential",
      description: "Premium upper-floor residences with elevated amenities."
    },
    {
      id: "townhouse",
      name: "Townhouse",
      category: "residential",
      description: "Multi-level homes in managed communities or city districts."
    },
    {
      id: "short-stay",
      name: "Short-Term Rental",
      category: "short_stay",
      description: "Furnished properties for holiday lets and flexible stays."
    }
  ];

  types.forEach((type) => db.propertyTypes.set(type.id, type));
};

const createLocation = (input: Omit<Location, "id">) => {
  const location: Location = {
    id: id(),
    ...input
  };
  db.locations.set(location.id, location);
  return location;
};

const addImage = (propertyId: string, url: string, alt: string, sortOrder: number) => {
  const image: PropertyImage = {
    id: id(),
    propertyId,
    url,
    alt,
    sortOrder
  };
  db.propertyImages.set(image.id, image);
};

const addFeature = (
  propertyId: string,
  label: string,
  value: string,
  iconName: string
) => {
  const feature: PropertyFeature = {
    id: id(),
    propertyId,
    label,
    value,
    iconName
  };
  db.propertyFeatures.set(feature.id, feature);
};

const createProperty = (input: {
  agentId: string;
  propertyTypeId: string;
  location: Omit<Location, "id">;
  title: string;
  description: string;
  purpose: Property["purpose"];
  price: number;
  currency: string;
  bedrooms: number;
  bathrooms: number;
  areaSqm: number;
  furnished: boolean;
  featured: boolean;
  images: string[];
  features: Array<{ label: string; value: string; iconName: string }>;
}) => {
  const createdAt = now();
  const location = createLocation(input.location);
  const property: Property = {
    id: id(),
    agentId: input.agentId,
    propertyTypeId: input.propertyTypeId,
    locationId: location.id,
    title: input.title,
    description: input.description,
    purpose: input.purpose,
    price: input.price,
    currency: input.currency,
    bedrooms: input.bedrooms,
    bathrooms: input.bathrooms,
    areaSqm: input.areaSqm,
    furnished: input.furnished,
    featured: input.featured,
    status: "approved",
    createdAt,
    updatedAt: createdAt,
    approvedAt: createdAt
  };

  db.properties.set(property.id, property);
  input.images.forEach((image, index) =>
    addImage(property.id, image, `${property.title} image ${index + 1}`, index + 1)
  );
  input.features.forEach((feature) =>
    addFeature(property.id, feature.label, feature.value, feature.iconName)
  );

  return property;
};

export const enrichProperty = (property: Property) => {
  const agent = db.users.get(property.agentId);
  const agentProfile = [...db.agentProfiles.values()].find(
    (profile) => profile.userId === property.agentId
  );
  const propertyType = db.propertyTypes.get(property.propertyTypeId);
  const location = db.locations.get(property.locationId);
  const images = [...db.propertyImages.values()]
    .filter((image) => image.propertyId === property.id)
    .sort((a, b) => a.sortOrder - b.sortOrder);
  const features = [...db.propertyFeatures.values()].filter(
    (feature) => feature.propertyId === property.id
  );

  return {
    ...property,
    agent: agent ? toPublicUser(agent) : undefined,
    agentProfile,
    propertyType,
    location,
    images,
    features
  };
};

export const seedDemoData = async () => {
  if (db.users.size > 0) {
    return;
  }

  seedPropertyTypes();

  await createSeedUser("Estate Admin", "admin@estate.test", "admin");
  const buyer = await createSeedUser(
    "Sophia Laurent",
    "buyer@estate.test",
    "user",
    "+1 555 0199"
  );
  const maya = await createSeedUser(
    "Maya Kapoor",
    "maya@estate.test",
    "agent",
    "+971 55 010 4455"
  );
  const oliver = await createSeedUser(
    "Oliver Hart",
    "oliver@estate.test",
    "agent",
    "+44 20 7946 0821"
  );

  createAgentProfile(maya, {
    displayName: "Maya Kapoor",
    agencyName: "Atlas Prime Estates",
    bio: "Luxury residential specialist for Dubai, Kuala Lumpur, Bali, and cross-border investor clients.",
    markets: ["Dubai", "Kuala Lumpur", "Bali", "Miami"],
    languages: ["English", "Hindi", "Arabic"],
    rating: 4.9,
    activeListings: 4,
    phone: "+971 55 010 4455",
    licenseNumber: "DUBAI-PRIME-8842"
  });

  createAgentProfile(oliver, {
    displayName: "Oliver Hart",
    agencyName: "Northbank Property Group",
    bio: "Prime city homes, family rentals, and relocation advisory across London, Amsterdam, and European markets.",
    markets: ["London", "Amsterdam", "Manchester"],
    languages: ["English", "Dutch"],
    rating: 4.8,
    activeListings: 3,
    phone: "+44 20 7946 0821",
    licenseNumber: "UK-NBPG-1702"
  });

  const properties = [
    createProperty({
      agentId: maya.id,
      propertyTypeId: "penthouse",
      location: {
        country: "UAE",
        city: "Dubai",
        neighborhood: "Dubai Marina",
        address: "Marina Promenade Tower",
        latitude: 25.0806,
        longitude: 55.1405
      },
      title: "Marina Skyline Penthouse",
      description:
        "A full-floor penthouse with panoramic marina views, private lift access, and hotel-grade amenities.",
      purpose: "sale",
      price: 6900000,
      currency: "AED",
      bedrooms: 4,
      bathrooms: 5,
      areaSqm: 410,
      furnished: true,
      featured: true,
      images: [
        "https://example.com/dubai-penthouse-1.jpg",
        "https://example.com/dubai-penthouse-2.jpg",
        "https://example.com/dubai-penthouse-3.jpg"
      ],
      features: [
        { label: "View", value: "Marina and sea", iconName: "waves" },
        { label: "Parking", value: "3 spaces", iconName: "car" },
        { label: "Concierge", value: "24/7", iconName: "shield" }
      ]
    }),
    createProperty({
      agentId: oliver.id,
      propertyTypeId: "townhouse",
      location: {
        country: "U.K.",
        city: "London",
        neighborhood: "Chelsea",
        address: "King's Road Mews",
        latitude: 51.4875,
        longitude: -0.1687
      },
      title: "Chelsea Garden Townhouse",
      description:
        "Elegant furnished townhouse with a private garden, refined interiors, and easy access to Sloane Square.",
      purpose: "rent",
      price: 14500,
      currency: "GBP",
      bedrooms: 3,
      bathrooms: 3,
      areaSqm: 220,
      furnished: true,
      featured: true,
      images: [
        "https://example.com/chelsea-townhouse-1.jpg",
        "https://example.com/chelsea-townhouse-2.jpg"
      ],
      features: [
        { label: "Lease", value: "12 months", iconName: "calendar" },
        { label: "Garden", value: "Private", iconName: "leaf" },
        { label: "Transport", value: "8 min walk", iconName: "train" }
      ]
    }),
    createProperty({
      agentId: maya.id,
      propertyTypeId: "apartment",
      location: {
        country: "Malaysia",
        city: "Kuala Lumpur",
        neighborhood: "KLCC",
        address: "Jalan Ampang Residence",
        latitude: 3.1599,
        longitude: 101.7123
      },
      title: "KLCC Serviced Residence",
      description:
        "Investor-friendly serviced apartment with skyline views, flexible rental management, and premium facilities.",
      purpose: "sale",
      price: 2450000,
      currency: "MYR",
      bedrooms: 2,
      bathrooms: 2,
      areaSqm: 118,
      furnished: true,
      featured: false,
      images: [
        "https://example.com/klcc-serviced-1.jpg",
        "https://example.com/klcc-serviced-2.jpg"
      ],
      features: [
        { label: "Yield", value: "Short-stay ready", iconName: "trending-up" },
        { label: "Pool", value: "Infinity deck", iconName: "water" },
        { label: "Security", value: "Biometric access", iconName: "lock" }
      ]
    }),
    createProperty({
      agentId: oliver.id,
      propertyTypeId: "apartment",
      location: {
        country: "Netherlands",
        city: "Amsterdam",
        neighborhood: "Jordaan",
        address: "Prinsengracht Canal House",
        latitude: 52.3732,
        longitude: 4.883,
      },
      title: "Jordaan Canal Apartment",
      description:
        "Character-filled canal apartment with restored details, modern kitchen, and bike-friendly city access.",
      purpose: "rent",
      price: 5200,
      currency: "EUR",
      bedrooms: 2,
      bathrooms: 2,
      areaSqm: 104,
      furnished: true,
      featured: false,
      images: [
        "https://example.com/jordaan-canal-1.jpg",
        "https://example.com/jordaan-canal-2.jpg"
      ],
      features: [
        { label: "Canal", value: "Front view", iconName: "water" },
        { label: "Storage", value: "Private", iconName: "archive" },
        { label: "Energy", value: "Label A", iconName: "bolt" }
      ]
    }),
    createProperty({
      agentId: maya.id,
      propertyTypeId: "villa",
      location: {
        country: "Indonesia",
        city: "Bali",
        neighborhood: "Canggu",
        address: "Batu Bolong Private Lane",
        latitude: -8.6506,
        longitude: 115.1386
      },
      title: "Canggu Wellness Villa",
      description:
        "Short-stay villa with pool, outdoor lounge, work-from-home suite, and proven holiday rental appeal.",
      purpose: "short_term",
      price: 380,
      currency: "USD",
      bedrooms: 3,
      bathrooms: 3,
      areaSqm: 260,
      furnished: true,
      featured: true,
      images: [
        "https://example.com/canggu-villa-1.jpg",
        "https://example.com/canggu-villa-2.jpg"
      ],
      features: [
        { label: "Pool", value: "Private", iconName: "pool" },
        { label: "Stay", value: "Nightly", iconName: "moon" },
        { label: "Workspace", value: "Dedicated suite", iconName: "laptop" }
      ]
    }),
    createProperty({
      agentId: maya.id,
      propertyTypeId: "apartment",
      location: {
        country: "U.S.",
        city: "Miami",
        neighborhood: "Brickell",
        address: "Biscayne Bay Tower",
        latitude: 25.7617,
        longitude: -80.1918
      },
      title: "Brickell Bay Residence",
      description:
        "High-floor residence with bay views, resort amenities, and strong appeal for executive tenants.",
      purpose: "rent",
      price: 7900,
      currency: "USD",
      bedrooms: 2,
      bathrooms: 2,
      areaSqm: 136,
      furnished: true,
      featured: false,
      images: [
        "https://example.com/brickell-bay-1.jpg",
        "https://example.com/brickell-bay-2.jpg"
      ],
      features: [
        { label: "View", value: "Bay and skyline", iconName: "sun" },
        { label: "Amenities", value: "Resort deck", iconName: "sparkles" },
        { label: "Parking", value: "Valet", iconName: "car" }
      ]
    })
  ];

  const firstFavorite: Favorite = {
    id: id(),
    userId: buyer.id,
    propertyId: properties[0].id,
    createdAt: now()
  };
  db.favorites.set(firstFavorite.id, firstFavorite);
};
