export type UserRole = "user" | "agent" | "admin";
export type PropertyStatus = "draft" | "pending" | "approved" | "rejected" | "archived";
export type ListingPurpose = "sale" | "rent" | "short_term";
export type InquiryStatus = "new" | "contacted" | "qualified" | "closed";

export interface User {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: UserRole;
  phone?: string;
  createdAt: string;
  updatedAt: string;
}

export type PublicUser = Omit<User, "passwordHash">;

export interface AgentProfile {
  id: string;
  userId: string;
  displayName: string;
  agencyName: string;
  bio: string;
  markets: string[];
  languages: string[];
  rating: number;
  activeListings: number;
  phone: string;
  licenseNumber?: string;
  createdAt: string;
  updatedAt: string;
}

export interface PropertyType {
  id: string;
  name: string;
  category: "residential" | "commercial" | "land" | "short_stay";
  description: string;
}

export interface Location {
  id: string;
  country: string;
  city: string;
  neighborhood: string;
  address: string;
  latitude: number;
  longitude: number;
}

export interface Property {
  id: string;
  agentId: string;
  propertyTypeId: string;
  locationId: string;
  title: string;
  description: string;
  purpose: ListingPurpose;
  price: number;
  currency: string;
  bedrooms: number;
  bathrooms: number;
  areaSqm: number;
  furnished: boolean;
  featured: boolean;
  status: PropertyStatus;
  createdAt: string;
  updatedAt: string;
  approvedAt?: string;
}

export interface PropertyImage {
  id: string;
  propertyId: string;
  url: string;
  alt: string;
  sortOrder: number;
}

export interface PropertyFeature {
  id: string;
  propertyId: string;
  label: string;
  value?: string;
  iconName: string;
}

export interface Favorite {
  id: string;
  userId: string;
  propertyId: string;
  createdAt: string;
}

export interface Inquiry {
  id: string;
  userId?: string;
  propertyId: string;
  agentId: string;
  name: string;
  email: string;
  phone?: string;
  message: string;
  status: InquiryStatus;
  createdAt: string;
  updatedAt: string;
}
