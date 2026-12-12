import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

// Only the optional daily tap totals need PostgreSQL. The site builds without it.
const databaseUrl = process.env.DATABASE_URL;
const globalForDb = globalThis as typeof globalThis & { callPool?: Pool };

const pool = databaseUrl
  ? globalForDb.callPool ?? new Pool({ connectionString: databaseUrl })
  : null;

if (pool && process.env.NODE_ENV !== "production") globalForDb.callPool = pool;

export const db = pool ? drizzle(pool) : null;
