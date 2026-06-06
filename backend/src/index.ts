import { createServer, IncomingMessage, ServerResponse } from "node:http";
import jwt from "jsonwebtoken";
import { ZodError, z } from "zod";
import { env } from "./config/env";
import { db, seedDemoData, toPublicUser } from "./data/store";
import { User, UserRole } from "./models/domain";
import { getAgent } from "./services/agent.service";
import { loginUser, registerUser } from "./services/auth.service";
import { listFavorites, toggleFavorite } from "./services/favorite.service";
import { createInquiry } from "./services/inquiry.service";
import {
  createProperty,
  getProperty,
  listProperties,
  updatePropertyStatus
} from "./services/property.service";
import { listPropertyTypes } from "./services/propertyType.service";
import { HttpError, forbidden } from "./utils/httpError";

const maxBodyBytes = 2 * 1024 * 1024;

interface RequestContext {
  req: IncomingMessage;
  res: ServerResponse;
  params: Record<string, string>;
  query: URLSearchParams;
  body: unknown;
  user?: User;
}

interface RouteResponse {
  __routeResponse: true;
  status: number;
  body: unknown;
}

interface Route {
  method: string;
  path: string;
  pattern: RegExp;
  keys: string[];
  auth?: boolean;
  roles?: UserRole[];
  handler: (context: RequestContext) => Promise<unknown> | unknown;
}

const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(8),
  role: z.enum(["user", "agent", "admin"]).optional(),
  phone: z.string().optional()
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1)
});

const inquirySchema = z.object({
  propertyId: z.string().min(1),
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  message: z.string().min(5)
});

const propertySchema = z.object({
  propertyTypeId: z.string().min(1),
  locationId: z.string().optional(),
  title: z.string().min(4),
  description: z.string().min(12),
  purpose: z.enum(["sale", "rent", "short_term"]).optional(),
  price: z.number().positive(),
  currency: z.string().min(3).max(3).optional(),
  bedrooms: z.number().int().nonnegative(),
  bathrooms: z.number().nonnegative(),
  areaSqm: z.number().positive(),
  furnished: z.boolean().optional(),
  featured: z.boolean().optional()
});

const approvalSchema = z.object({
  status: z.enum(["draft", "pending", "approved", "rejected", "archived"])
});

const escapeRegex = (value: string) =>
  value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const makeRoute = (
  method: string,
  path: string,
  handler: Route["handler"],
  options: Pick<Route, "auth" | "roles"> = {}
): Route => {
  const keys: string[] = [];
  const segments = path.split("/").filter(Boolean);
  const pattern =
    segments.length === 0
      ? /^\/?$/
      : new RegExp(
          `^/${segments
            .map((segment) => {
              if (segment.startsWith(":")) {
                keys.push(segment.slice(1));
                return "([^/]+)";
              }
              return escapeRegex(segment);
            })
            .join("/")}/?$`
        );

  return { method, path, pattern, keys, handler, ...options };
};

const created = (body: unknown): RouteResponse => ({
  __routeResponse: true,
  status: 201,
  body
});

const numberParam = (query: URLSearchParams, key: string) => {
  const value = query.get(key);
  if (!value) {
    return undefined;
  }

  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : undefined;
};

const propertyFiltersFromQuery = (query: URLSearchParams) => ({
  q: query.get("q") ?? undefined,
  location: query.get("location") ?? undefined,
  propertyTypeId: query.get("propertyTypeId") ?? undefined,
  purpose: query.get("purpose") ?? undefined,
  minPrice: numberParam(query, "minPrice"),
  maxPrice: numberParam(query, "maxPrice"),
  bedrooms: numberParam(query, "bedrooms"),
  status: query.get("status") ?? undefined
});

const routes: Route[] = [
  makeRoute("GET", "/health", () => ({
    status: "ok",
    service: "real-estate-rental-listing-backend"
  })),
  makeRoute("POST", "/auth/register", async ({ body }) =>
    created(await registerUser(registerSchema.parse(body)))
  ),
  makeRoute("POST", "/auth/login", async ({ body }) =>
    loginUser(loginSchema.parse(body))
  ),
  makeRoute("GET", "/users/me", ({ user }) => toPublicUser(user!), {
    auth: true,
    roles: ["user", "agent", "admin"]
  }),
  makeRoute("GET", "/property-types", () => listPropertyTypes()),
  makeRoute("GET", "/properties/search", ({ query }) =>
    listProperties(propertyFiltersFromQuery(query))
  ),
  makeRoute("GET", "/properties", ({ query }) =>
    listProperties(propertyFiltersFromQuery(query))
  ),
  makeRoute(
    "POST",
    "/properties",
    ({ body, user }) => created(createProperty(user!, propertySchema.parse(body))),
    { auth: true, roles: ["agent", "admin"] }
  ),
  makeRoute("GET", "/properties/:id", ({ params }) => getProperty(params.id)),
  makeRoute(
    "POST",
    "/properties/:id/favorite",
    ({ params, user }) => created(toggleFavorite(user!, params.id)),
    { auth: true, roles: ["user", "agent", "admin"] }
  ),
  makeRoute("GET", "/favorites", ({ user }) => listFavorites(user!), {
    auth: true,
    roles: ["user", "agent", "admin"]
  }),
  makeRoute("POST", "/inquiries", ({ body, user }) =>
    created(createInquiry(user, inquirySchema.parse(body)))
  ),
  makeRoute("GET", "/agents/:id", ({ params }) => getAgent(params.id)),
  makeRoute(
    "PATCH",
    "/admin/properties/:id/status",
    ({ params, body }) =>
      updatePropertyStatus(params.id, approvalSchema.parse(body).status),
    { auth: true, roles: ["admin"] }
  ),
  makeRoute(
    "GET",
    "/admin/listings",
    () => ({
      users: db.users.size,
      agents: db.agentProfiles.size,
      properties: db.properties.size,
      pending: [...db.properties.values()].filter(
        (property) => property.status === "pending"
      ).length,
      approved: [...db.properties.values()].filter(
        (property) => property.status === "approved"
      ).length,
      inquiries: db.inquiries.size,
      favorites: db.favorites.size
    }),
    { auth: true, roles: ["admin"] }
  )
];

const isRouteResponse = (value: unknown): value is RouteResponse =>
  typeof value === "object" &&
  value !== null &&
  "__routeResponse" in value &&
  value.__routeResponse === true;

const setCorsHeaders = (req: IncomingMessage, res: ServerResponse) => {
  const origin = req.headers.origin;

  if (env.corsOrigin === "*") {
    res.setHeader("Access-Control-Allow-Origin", "*");
  } else if (origin && env.corsOrigin.includes(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
  }

  res.setHeader("Access-Control-Allow-Credentials", "true");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,PATCH,DELETE,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type,Authorization");
};

const sendJson = (res: ServerResponse, status: number, body: unknown) => {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify(body));
};

const readRawBody = async (req: IncomingMessage) =>
  new Promise<Buffer>((resolve, reject) => {
    const chunks: Buffer[] = [];
    let size = 0;

    req.on("data", (chunk: Buffer) => {
      size += chunk.length;
      if (size > maxBodyBytes) {
        reject(new HttpError(413, "Request body is too large"));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });

    req.on("end", () => resolve(Buffer.concat(chunks)));
    req.on("error", reject);
  });

const parseJsonBody = (rawBody: Buffer, contentType: string) => {
  if (rawBody.length === 0 || !contentType.includes("application/json")) {
    return {};
  }

  return JSON.parse(rawBody.toString("utf8"));
};

const authenticate = (req: IncomingMessage) => {
  const header = req.headers.authorization;

  if (!header?.startsWith("Bearer ")) {
    throw new HttpError(401, "Authentication required");
  }

  try {
    const payload = jwt.verify(header.slice("Bearer ".length), env.jwtSecret) as {
      sub: string;
    };
    const user = db.users.get(payload.sub);

    if (!user) {
      throw new HttpError(401, "User no longer exists");
    }

    return user;
  } catch (error) {
    if (error instanceof HttpError) {
      throw error;
    }
    throw new HttpError(401, "Invalid or expired token");
  }
};

const authenticateOptional = (req: IncomingMessage) => {
  const header = req.headers.authorization;

  if (!header?.startsWith("Bearer ")) {
    return undefined;
  }

  return authenticate(req);
};

const resolveRoute = (method: string, pathname: string) => {
  for (const route of routes) {
    if (route.method !== method) {
      continue;
    }

    const match = route.pattern.exec(pathname);
    if (!match) {
      continue;
    }

    const params = route.keys.reduce<Record<string, string>>((acc, key, index) => {
      acc[key] = decodeURIComponent(match[index + 1]);
      return acc;
    }, {});

    return { route, params };
  }

  return undefined;
};

const handleError = (error: unknown, res: ServerResponse) => {
  if (error instanceof ZodError) {
    sendJson(res, 400, {
      message: "Validation failed",
      details: error.flatten()
    });
    return;
  }

  if (error instanceof SyntaxError) {
    sendJson(res, 400, { message: "Invalid JSON body" });
    return;
  }

  if (error instanceof HttpError) {
    sendJson(res, error.statusCode, {
      message: error.message,
      details: error.details
    });
    return;
  }

  console.error(error);
  sendJson(res, 500, { message: "Unexpected server error" });
};

const server = createServer(async (req, res) => {
  setCorsHeaders(req, res);

  if (req.method === "OPTIONS") {
    res.statusCode = 204;
    res.end();
    return;
  }

  try {
    const url = new URL(req.url ?? "/", `http://${req.headers.host ?? "localhost"}`);
    const resolved = resolveRoute(req.method ?? "GET", url.pathname);

    if (!resolved) {
      sendJson(res, 404, { message: "Endpoint not found" });
      return;
    }

    const contentType = req.headers["content-type"] ?? "";
    const shouldReadBody = ["POST", "PUT", "PATCH"].includes(req.method ?? "");
    const rawBody = shouldReadBody ? await readRawBody(req) : Buffer.alloc(0);
    const body = parseJsonBody(rawBody, contentType);
    const user = resolved.route.auth
      ? authenticate(req)
      : authenticateOptional(req);

    if (
      user &&
      resolved.route.roles &&
      !resolved.route.roles.includes(user.role)
    ) {
      throw forbidden("Your role cannot access this endpoint");
    }

    const result = await resolved.route.handler({
      req,
      res,
      params: resolved.params,
      query: url.searchParams,
      body,
      user
    });

    if (res.writableEnded) {
      return;
    }

    if (isRouteResponse(result)) {
      sendJson(res, result.status, result.body);
      return;
    }

    sendJson(res, 200, result);
  } catch (error) {
    handleError(error, res);
  }
});

server.on("error", (error) => {
  console.error("Failed to start API server", error);
  process.exit(1);
});

void seedDemoData().then(() => {
  server.listen(env.port, env.host, () => {
    console.log(`Real Estate Rental Listing API listening on http://${env.host}:${env.port}`);
  });
});
