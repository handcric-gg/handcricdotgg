# HandCric.gg — Architecture Docs

## Overview

IPL-style Auction + Hand Cricket multiplayer web application.

## Tech Stack

| Layer    | Technology                            |
| -------- | ------------------------------------- |
| Frontend | React 18, Vite, Tailwind CSS, Zustand |
| Backend  | Node.js, Express, Socket.IO           |
| Database | PostgreSQL via Prisma ORM             |
| Auth     | Google OAuth 2.0 + JWT (HTTP-only cookie) |
| Realtime | Socket.IO (bidirectional WebSockets)  |

---

## Project Structure

```
handcricdotgg/
├── client/                   # React Vite frontend
│   └── src/
│       ├── components/       # Shared UI components
│       ├── hooks/            # Custom React hooks
│       ├── layouts/          # Page shells (Navbar, etc.)
│       ├── pages/            # Route-level components
│       ├── services/         # Axios API layer
│       ├── sockets/          # Socket.IO client singleton
│       └── store/            # Zustand state stores
│
├── server/                   # Express backend
│   ├── prisma/
│   │   └── schema.prisma     # Database schema
│   └── src/
│       ├── config/           # DB, Passport, JWT helpers
│       ├── controllers/      # Request handlers
│       ├── middlewares/      # Auth, error, validation
│       ├── routes/           # Express routers
│       ├── services/         # Business logic
│       ├── sockets/          # Socket.IO setup
│       └── utils/            # Generic helpers
│
├── docs/                     # This directory
└── package.json              # Root dev scripts (concurrently)
```

---

## Authentication Flow

```
User clicks "Continue with Google"
    → GET /auth/google
    → Passport redirects to Google consent screen
    → Google calls back at GET /auth/google/callback
    → Passport validates & calls findOrCreateGoogleUser()
    → JWT signed → stored in HTTP-only cookie
    → Redirect to /dashboard
```

**Token storage:** HTTP-only cookie (not localStorage) to prevent XSS.

---

## Database Schema (Phase 1)

| Model       | Purpose                               |
| ----------- | ------------------------------------- |
| User        | Authenticated players                 |
| Room        | Game lobby (host, code, status)       |
| RoomPlayer  | Many-to-many: users ↔ rooms           |
| Team        | Each player's auction team            |
| Player      | Auction pool (IPL player pool)        |
| Match       | Basic match structure (Phase 2+)      |

---

## REST API (Phase 1)

| Method | Path                  | Auth | Description             |
| ------ | --------------------- | ---- | ----------------------- |
| GET    | /auth/google          | No   | Initiate Google OAuth   |
| GET    | /auth/google/callback | No   | OAuth callback          |
| GET    | /auth/me              | Yes  | Current user info       |
| POST   | /auth/logout          | Yes  | Clear JWT cookie        |
| POST   | /rooms/create         | Yes  | Create new room         |
| POST   | /rooms/join           | Yes  | Join room by code       |
| GET    | /health               | No   | Server health check     |

---

## Socket.IO (Phase 1 — connection only)

Events to be added in Phase 2:

- `room:join` / `room:leave`
- `player:ready`
- `auction:start` / `auction:bid` / `auction:sold`
- `match:start` / `match:move` / `match:result`

---

## Environment Variables

See `server/.env.example` for all required variables.

---

## Getting Started

```bash
# 1. Install dependencies
npm run install:all

# 2. Copy and fill env
cp server/.env.example server/.env

# 3. Set up the database
npm run db:migrate

# 4. Start dev servers (both frontend + backend)
npm run dev
```
