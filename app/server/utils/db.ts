import { PrismaClient } from "#server/generated/prisma/client.ts";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

const globalForDb = globalThis as unknown as {
    db: PrismaClient | undefined;
    pool: Pool | undefined;
}

const pool =
    globalForDb.pool ??
    new Pool({
        connectionString: process.env.DATABASE_URL,
    })

const adapter = new PrismaPg(pool)

export const db =
    globalForDb.db ??
    new PrismaClient({ adapter });

if (process.env.NODE_ENV !== "production") {
    globalForDb.pool = pool;
    globalForDb.db = db;
}