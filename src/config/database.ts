import { PrismaClient } from "../generated/prisma/client";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";

const adapter = new PrismaMariaDb({
  host: "localhost",
  port: 3306,
  user: "devuser",
  password: "",
  database: "license_management",
  connectionLimit: 10,
});

export default new PrismaClient({
  adapter,
});
