import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { createDatabaseUrl } from './database-url';

const adapter = new PrismaPg({
  connectionString: createDatabaseUrl()
}, {
  schema: process.env.PGSCHEMA || 'public'
});

export const prisma = new PrismaClient({ adapter });