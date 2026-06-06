import { db, enrichProperty, id, now } from "../data/store";
import { User } from "../models/domain";
import { notFound } from "../utils/httpError";

export const toggleFavorite = (user: User, propertyId: string) => {
  const property = db.properties.get(propertyId);

  if (!property || property.status !== "approved") {
    throw notFound("Property not found");
  }

  const existing = [...db.favorites.values()].find(
    (favorite) => favorite.userId === user.id && favorite.propertyId === propertyId
  );

  if (existing) {
    return {
      favorited: true,
      ...existing
    };
  }

  const favorite = {
    id: id(),
    userId: user.id,
    propertyId,
    createdAt: now()
  };

  db.favorites.set(favorite.id, favorite);
  return {
    favorited: true,
    ...favorite
  };
};

export const listFavorites = (user: User) =>
  [...db.favorites.values()]
    .filter((favorite) => favorite.userId === user.id)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .map((favorite) => ({
      ...favorite,
      property: enrichProperty(db.properties.get(favorite.propertyId)!)
    }));
