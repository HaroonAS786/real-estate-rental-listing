import { db, id, now } from "../data/store";
import { Inquiry, User } from "../models/domain";
import { notFound } from "../utils/httpError";

export const createInquiry = (
  user: User | undefined,
  input: {
    propertyId: string;
    name: string;
    email: string;
    phone?: string;
    message: string;
  }
) => {
  const property = db.properties.get(input.propertyId);

  if (!property || property.status !== "approved") {
    throw notFound("Property not found");
  }

  const createdAt = now();
  const inquiry: Inquiry = {
    id: id(),
    userId: user?.id,
    propertyId: property.id,
    agentId: property.agentId,
    name: input.name.trim(),
    email: input.email.toLowerCase().trim(),
    phone: input.phone?.trim(),
    message: input.message.trim(),
    status: "new",
    createdAt,
    updatedAt: createdAt
  };

  db.inquiries.set(inquiry.id, inquiry);
  return inquiry;
};
