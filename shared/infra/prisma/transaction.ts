import { prisma } from "./prismaClient";
import type { PrismaClient } from "@prisma/client";

export async function withTransaction<T>(fn: (tx: Omit<PrismaClient, '$connect' | '$disconnect' | '$on' | '$transaction' | '$use' | '$extends'>) => Promise<T>): Promise<T> {
  return prisma.$transaction(async (tx) => {
    return fn(tx);
  });
}
