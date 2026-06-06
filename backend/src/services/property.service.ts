import { db, enrichProperty, id, now } from "../data/store";
import { ListingPurpose, Property, PropertyStatus, User } from "../models/domain";
import { forbidden, notFound } from "../utils/httpError";

export interface PropertyFilters {
  q?: string;
  location?: string;
  propertyTypeId?: string;
  purpose?: string;
  minPrice?: number;
  maxPrice?: number;
  bedrooms?: number;
  status?: string;
}

const canSeeProperty = (property: Property, user?: User) =>
  property.status === "approved" ||
  user?.role === "admin" ||
  property.agentId === user?.id;

export const listProperties = (filters: PropertyFilters, user?: User) => {
  const query = filters.q?.trim().toLowerCase();
  const locationQuery = filters.location?.trim().toLowerCase();

  return [...db.properties.values()]
    .filter((property) => canSeeProperty(property, user))
    .filter((property) => !filters.status || property.status === filters.status)
    .filter(
      (property) =>
        !filters.propertyTypeId || property.propertyTypeId === filters.propertyTypeId
    )
    .filter(
      (property) =>
        !filters.purpose || property.purpose === (filters.purpose as ListingPurpose)
    )
    .filter((property) => filters.minPrice === undefined || property.price >= filters.minPrice!)
    .filter((property) => filters.maxPrice === undefined || property.price <= filters.maxPrice!)
    .filter((property) => filters.bedrooms === undefined || property.bedrooms >= filters.bedrooms!)
    .filter((property) => {
      const location = db.locations.get(property.locationId);
      if (!locationQuery) {
        return true;
      }
      return [
        location?.country,
        location?.city,
        location?.neighborhood,
        location?.address
      ]
        .filter(Boolean)
        .some((value) => value!.toLowerCase().includes(locationQuery));
    })
    .filter((property) => {
      if (!query) {
        return true;
      }

      const location = db.locations.get(property.locationId);
      const propertyType = db.propertyTypes.get(property.propertyTypeId);
      const agent = db.users.get(property.agentId);
      const features = [...db.propertyFeatures.values()]
        .filter((feature) => feature.propertyId === property.id)
        .map((feature) => `${feature.label} ${feature.value ?? ""}`)
        .join(" ");

      return [
        property.title,
        property.description,
        property.purpose,
        property.currency,
        propertyType?.name,
        agent?.name,
        location?.country,
        location?.city,
        location?.neighborhood,
        location?.address,
        features
      ]
        .filter(Boolean)
        .some((value) => value!.toLowerCase().includes(query));
    })
    .sort((a, b) => Number(b.featured) - Number(a.featured) || b.createdAt.localeCompare(a.createdAt))
    .map(enrichProperty);
};

export const getProperty = (propertyId: string, user?: User) => {
  const property = db.properties.get(propertyId);

  if (!property || !canSeeProperty(property, user)) {
    throw notFound("Property not found");
  }

  return enrichProperty(property);
};

export const createProperty = (
  user: User,
  input: {
    propertyTypeId: string;
    locationId?: string;
    title: string;
    description: string;
    purpose?: ListingPurpose;
    price: number;
    currency?: string;
    bedrooms: number;
    bathrooms: number;
    areaSqm: number;
    furnished?: boolean;
    featured?: boolean;
  }
) => {
  if (user.role !== "agent" && user.role !== "admin") {
    throw forbidden("Only agents can create properties");
  }

  if (!db.propertyTypes.has(input.propertyTypeId)) {
    throw notFound("Property type not found");
  }

  const createdAt = now();
  const fallbackLocationId =
    input.locationId ??
    [...db.locations.values()].find((location) => location.city === "Dubai")?.id ??
    [...db.locations.keys()][0];

  if (!fallbackLocationId || !db.locations.has(fallbackLocationId)) {
    throw notFound("Location not found");
  }

  const property: Property = {
    id: id(),
    agentId: user.id,
    propertyTypeId: input.propertyTypeId,
    locationId: fallbackLocationId,
    title: input.title.trim(),
    description: input.description.trim(),
    purpose: input.purpose ?? "sale",
    price: input.price,
    currency: input.currency ?? "USD",
    bedrooms: input.bedrooms,
    bathrooms: input.bathrooms,
    areaSqm: input.areaSqm,
    furnished: input.furnished ?? true,
    featured: input.featured ?? false,
    status: user.role === "admin" ? "approved" : "pending",
    createdAt,
    updatedAt: createdAt,
    approvedAt: user.role === "admin" ? createdAt : undefined
  };

  db.properties.set(property.id, property);
  return property;
};

export const updatePropertyStatus = (
  propertyId: string,
  status: PropertyStatus
) => {
  const property = db.properties.get(propertyId);

  if (!property) {
    throw notFound("Property not found");
  }

  property.status = status;
  property.updatedAt = now();
  property.approvedAt = status === "approved" ? property.updatedAt : property.approvedAt;
  db.properties.set(property.id, property);

  return enrichProperty(property);
};
