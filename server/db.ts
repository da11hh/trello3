import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "../shared/schema.js";

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL environment variable is required");
}

// Configure postgres client for local PostgreSQL
const sql = postgres(process.env.DATABASE_URL, {
  // For development, disable SSL verification to avoid certificate issues
  ssl: false,
  max: 10,
});

// Create the database instance
export const db = drizzle(sql, { schema });

// Export schema for convenience
export { schema };