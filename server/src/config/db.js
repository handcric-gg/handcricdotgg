import ws from 'ws';
import { Pool, neon, neonConfig } from '@neondatabase/serverless';
import { PrismaNeon } from '@prisma/adapter-neon';
import { PrismaClient } from '@prisma/client';

// Required for Node.js < 22 (native WebSocket not available)
neonConfig.webSocketConstructor = ws;

// Pool-based adapter for Prisma (required by @prisma/adapter-neon v5)
const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaNeon(pool);

const prisma = new PrismaClient({
  adapter,
  log:
    process.env.NODE_ENV === 'development'
      ? ['query', 'info', 'warn', 'error']
      : ['warn', 'error'],
});

// Standalone neon() HTTP client for raw SQL (migration script etc.)
export const sql = neon(process.env.DATABASE_URL);

process.on('beforeExit', async () => {
  await prisma.$disconnect();
  await pool.end();
});

export default prisma;
