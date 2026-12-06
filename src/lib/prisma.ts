import { PrismaClient } from "@prisma/client";

const kuresel = globalThis as unknown as { prisma?: PrismaClient };

export const prisma = kuresel.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") kuresel.prisma = prisma;
