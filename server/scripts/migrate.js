/**
 * migrate.js – Custom migration script using the Neon HTTP driver.
 *
 * Bypasses Prisma's Rust migration engine (which fails on proxied TLS
 * and Neon's channel-binding requirement). Runs idempotent CREATE TABLE
 * statements directly via the @neondatabase/serverless HTTP API.
 *
 * Run with:  node scripts/migrate.js
 */

import 'dotenv/config';
import { neon } from '@neondatabase/serverless';

// Disable TLS verification in dev if behind a corporate SSL proxy
if (process.env.NODE_ENV !== 'production') {
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';
}

const sql = neon(process.env.DATABASE_URL);

async function migrate() {
  console.log('🔄 Running migrations against Neon...\n');

  await sql`DO $$ BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'RoomStatus') THEN
      CREATE TYPE "RoomStatus" AS ENUM ('WAITING','AUCTION','MATCH','FINISHED');
    END IF;
  END $$`;

  await sql`DO $$ BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'MatchStatus') THEN
      CREATE TYPE "MatchStatus" AS ENUM ('PENDING','LIVE','COMPLETED');
    END IF;
  END $$`;

  await sql`DO $$ BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'PlayerRole') THEN
      CREATE TYPE "PlayerRole" AS ENUM ('BATSMAN','BOWLER','ALLROUNDER');
    END IF;
  END $$`;

  await sql`
    CREATE TABLE IF NOT EXISTS users (
      id          UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
      name        TEXT        NOT NULL,
      email       TEXT        NOT NULL UNIQUE,
      "googleId"  TEXT        UNIQUE,
      avatar      TEXT,
      "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS rooms (
      id          UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
      code        TEXT         NOT NULL UNIQUE,
      "hostId"    UUID         NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      status      "RoomStatus" NOT NULL DEFAULT 'WAITING',
      "createdAt" TIMESTAMPTZ  NOT NULL DEFAULT NOW()
    )
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS room_players (
      id        UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
      "userId"  UUID        NOT NULL REFERENCES users(id)  ON DELETE CASCADE,
      "roomId"  UUID        NOT NULL REFERENCES rooms(id)  ON DELETE CASCADE,
      "isReady" BOOLEAN     NOT NULL DEFAULT FALSE,
      "joinedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      UNIQUE ("userId", "roomId")
    )
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS teams (
      id                UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
      "userId"          UUID        NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      "roomId"          UUID        NOT NULL REFERENCES rooms(id) ON DELETE CASCADE,
      name              TEXT        NOT NULL DEFAULT 'My Team',
      "purseRemaining"  INT         NOT NULL DEFAULT 100,
      "createdAt"       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      UNIQUE ("userId", "roomId")
    )
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS players (
      id             UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
      name           TEXT         NOT NULL,
      country        TEXT         NOT NULL,
      role           "PlayerRole" NOT NULL,
      "battingOrder" INT          NOT NULL DEFAULT 0,
      "bowlingStyle" TEXT,
      "basePrice"    INT          NOT NULL DEFAULT 10,
      "createdAt"    TIMESTAMPTZ  NOT NULL DEFAULT NOW()
    )
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS matches (
      id          UUID          PRIMARY KEY DEFAULT gen_random_uuid(),
      "roomId"    UUID          NOT NULL REFERENCES rooms(id)  ON DELETE CASCADE,
      "teamAId"   UUID          NOT NULL REFERENCES teams(id),
      "teamBId"   UUID          NOT NULL REFERENCES teams(id),
      status      "MatchStatus" NOT NULL DEFAULT 'PENDING',
      "createdAt" TIMESTAMPTZ   NOT NULL DEFAULT NOW()
    )
  `;

  console.log('✅ All tables created / already exist.\n');

  // Verify
  const tables = await sql`
    SELECT tablename FROM pg_tables
    WHERE schemaname = 'public'
    ORDER BY tablename
  `;
  console.log('Tables in DB:', tables.map(r => r.tablename).join(', '));
}

migrate().catch((err) => {
  console.error('Migration failed:', err);
  process.exit(1);
});
