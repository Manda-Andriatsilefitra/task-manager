import pg from 'pg';
import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";

const connectionString = process.env.DATABASE_URL;

// console.log("------------------------------------------");
// console.log("URL :");
// console.log(connectionString);
// console.log("------------------------------------------");

import { PrismaClient } from '@prisma/client'

const pool = new pg.Pool({ connectionString });
const adapter = new PrismaPg(pool);

// Instanciation du client avec l'adaptateur
const prisma = new PrismaClient({ adapter });

export default prisma;