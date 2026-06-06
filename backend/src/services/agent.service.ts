import { db, toPublicUser } from "../data/store";
import { notFound } from "../utils/httpError";

export const getAgent = (agentId: string) => {
  const agent = db.users.get(agentId);

  if (!agent || (agent.role !== "agent" && agent.role !== "admin")) {
    throw notFound("Agent not found");
  }

  const profile = [...db.agentProfiles.values()].find(
    (item) => item.userId === agent.id
  );
  const listings = [...db.properties.values()]
    .filter((property) => property.agentId === agent.id && property.status === "approved")
    .map((property) => ({
      ...property,
      location: db.locations.get(property.locationId),
      images: [...db.propertyImages.values()]
        .filter((image) => image.propertyId === property.id)
        .sort((a, b) => a.sortOrder - b.sortOrder)
    }));

  return {
    user: toPublicUser(agent),
    profile,
    listings
  };
};
