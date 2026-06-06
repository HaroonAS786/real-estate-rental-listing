# Real Estate and Rental Listing MVP

A demo-ready real estate and rental listing product with a React Native mobile app and a Node.js TypeScript backend. It is designed for realtors, property managers, rental agencies, housing startups, brokers, and short-term rental businesses.

## Project Structure

- `mobile/` - React Native app with splash, auth, featured home, property listings, search and filters, map-ready view, details, gallery, favorites, agent profile, inquiry form, and user profile.
- `backend/` - Node.js TypeScript API with JWT auth, user/agent/admin roles, property listings, images, features, locations, property types, favorites, inquiries, agent profiles, search filters, and listing approval metrics.
- `docs/api.http` - REST client examples for the required endpoints and demo credentials.

## Backend Quick Start

```bash
cd backend
npm install
npm run build
npm start
```

The API listens on `http://127.0.0.1:4900` by default.

Demo users all use password `password123`:

- Buyer/renter: `buyer@estate.test`
- Agent: `maya@estate.test`
- Agent: `oliver@estate.test`
- Admin: `admin@estate.test`

Environment variables:

```bash
PORT=4900
HOST=127.0.0.1
JWT_SECRET=change-me
CORS_ORIGIN=*
```

## Mobile Quick Start

```bash
cd mobile
npm install
npm start
```

Then run the app with the normal React Native iOS or Android command for your machine.

## Implemented Mobile Screens

- Splash screen
- Login and signup
- Home screen with featured properties
- Property listing screen
- Search and filter screen
- Map view-ready screen
- Property details screen
- Image gallery screen
- Favorite properties screen
- Agent profile screen
- Inquiry form screen
- User profile screen

## Implemented Backend Endpoints

- `POST /auth/register`
- `POST /auth/login`
- `GET /users/me`
- `GET /properties`
- `GET /properties/:id`
- `GET /properties/search`
- `POST /properties/:id/favorite`
- `GET /favorites`
- `POST /inquiries`
- `GET /agents/:id`
- `GET /property-types`
- `POST /properties`
- `PATCH /admin/properties/:id/status`
- `GET /admin/listings`

## Notes

This MVP uses in-memory storage so it can run quickly without database setup. The domain models mirror the requested database entities and can be moved to PostgreSQL, MySQL, MongoDB, Prisma, or TypeORM in the next iteration.
