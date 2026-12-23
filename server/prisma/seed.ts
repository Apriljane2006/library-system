import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main(): Promise<void> {
  await prisma.book.createMany({ skipDuplicates: true, data: [
    { title: 'Noli Me Tangere', author: 'Jose Rizal', isbn: '9780000000001', copies: 3 },
    { title: 'El Filibusterismo', author: 'Jose Rizal', isbn: '9780000000002', copies: 2 },
  ] });
  await prisma.member.createMany({ skipDuplicates: true, data: [
    { name: 'Juan Dela Cruz', email: 'juan@example.com', course: 'BSIT' },
  ] });
}

main().finally(() => prisma.$disconnect());
