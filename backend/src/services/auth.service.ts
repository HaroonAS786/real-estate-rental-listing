import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { env } from "../config/env";
import { db, id, now, toPublicUser } from "../data/store";
import { AgentProfile, PublicUser, User, UserRole } from "../models/domain";
import { badRequest, unauthorized } from "../utils/httpError";

interface AuthResult {
  token: string;
  user: PublicUser;
}

const signToken = (user: User) =>
  jwt.sign(
    {
      sub: user.id,
      email: user.email,
      role: user.role
    },
    env.jwtSecret,
    { expiresIn: "7d" }
  );

const createDefaultAgentProfile = (user: User) => {
  const createdAt = now();
  const profile: AgentProfile = {
    id: id(),
    userId: user.id,
    displayName: user.name,
    agencyName: `${user.name} Realty`,
    bio: "New agent profile ready for listings, inquiries, and market coverage.",
    markets: ["Local market"],
    languages: ["English"],
    rating: 0,
    activeListings: 0,
    phone: user.phone ?? "Not provided",
    createdAt,
    updatedAt: createdAt
  };

  db.agentProfiles.set(profile.id, profile);
};

export const registerUser = async (input: {
  name: string;
  email: string;
  password: string;
  role?: UserRole;
  phone?: string;
}): Promise<AuthResult> => {
  const email = input.email.toLowerCase().trim();
  const existingUser = [...db.users.values()].find((user) => user.email === email);

  if (existingUser) {
    throw badRequest("An account with this email already exists");
  }

  const requestedRole = input.role ?? "user";
  const role: UserRole =
    requestedRole === "admin" && [...db.users.values()].some((user) => user.role === "admin")
      ? "user"
      : requestedRole;
  const createdAt = now();
  const user: User = {
    id: id(),
    name: input.name.trim(),
    email,
    phone: input.phone?.trim(),
    passwordHash: await bcrypt.hash(input.password, 12),
    role,
    createdAt,
    updatedAt: createdAt
  };

  db.users.set(user.id, user);

  if (role === "agent") {
    createDefaultAgentProfile(user);
  }

  return {
    token: signToken(user),
    user: toPublicUser(user)
  };
};

export const loginUser = async (input: {
  email: string;
  password: string;
}): Promise<AuthResult> => {
  const email = input.email.toLowerCase().trim();
  const user = [...db.users.values()].find((item) => item.email === email);

  if (!user) {
    throw unauthorized("Invalid email or password");
  }

  const passwordMatches = await bcrypt.compare(input.password, user.passwordHash);

  if (!passwordMatches) {
    throw unauthorized("Invalid email or password");
  }

  return {
    token: signToken(user),
    user: toPublicUser(user)
  };
};
