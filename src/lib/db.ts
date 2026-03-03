import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

function createPrisma() {
  // Allow `next build` to succeed without a DATABASE_URL in environments
  // where we don't actually execute DB queries.
  if (!process.env.DATABASE_URL) {
    const msg = "DATABASE_URL is not set (Prisma not initialized)";
    return new Proxy(
      {},
      {
        get() {
          throw new Error(msg);
        },
      }
    ) as unknown as PrismaClient;
  }

  return new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });
}

export const prisma = globalForPrisma.prisma ?? createPrisma();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
