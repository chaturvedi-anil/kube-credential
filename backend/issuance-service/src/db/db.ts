import { PrismaClient } from "@prisma/client";

export const prismaClient = new PrismaClient({
  log: ["query", "info", "error"],
});

export async function checkDatabaseConnection() {
  try {
    await prismaClient;
  } catch (error) {}
}
