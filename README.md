# Salon Management System

A salon appointment booking project with a React frontend and an Express API backed by MongoDB.

## Repository layout

- [`frontend/`](./frontend): React frontend and Vite development server.
- [`back/`](./back): Express API for authentication, salon information, and visit bookings.

## Run locally

You need Node.js, npm, and a MongoDB database. Copy `back/.env.example` to `back/.env`. The example targets a local MongoDB server. If you use a hosted database for development, set your own `MONGO_URI` in `back/.env`. Do not commit that file or use production data for local testing.

Start the API:

```sh
cd back
npm ci
npm run server
```

From the repository root in a second terminal, start the frontend:

```sh
cd frontend
npm ci
npm run dev
```

Open the address printed by Vite. The API listens on port 7000. To check whether the HTTP server is responding, open http://localhost:7000/ after starting it and check separately that the backend logs say MongoDB connected.

## API entry points

- `/api/auth`: authentication routes
- `/api/parlour`: salon routes
- `/api/book`: booking routes

## Development checks

From `frontend/`, run `npm run lint` and `npm run build`. The backend does not currently ship an automated test suite. If you report a problem, include the steps to reproduce and whether it occurred in the frontend or API. Remove connection strings and other private details before sharing logs.
