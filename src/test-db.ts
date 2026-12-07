import { prisma } from "./config/database";

async function testDatabase() {
  try {
    await prisma.$connect();

    console.log("MySQL connected successfully!");

    const licenses = await prisma.license.findMany();

    console.log("Licenses:", licenses);
  } catch (error) {
    console.error("Database connection failed:", error);
  } finally {
    await prisma.$disconnect();
  }
}

testDatabase();
