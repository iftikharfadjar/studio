import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Start seeding ...');

  // Clear existing data
  await prisma.testResult.deleteMany();

  const names = ["Alpha Test", "Beta Test", "Gamma Test", "Delta Test", "Epsilon Test", "Zeta Test", "Eta Test", "Theta Test", "Iota Test", "Kappa Test"];
  const statuses = ["Pass", "Fail", "Pending"];

  for (let i = 0; i < 50; i++) {
    await prisma.testResult.create({
      data: {
        name: `${names[Math.floor(Math.random() * names.length)]} #${i + 1}`,
        date: new Date(new Date().setDate(new Date().getDate() - Math.floor(Math.random() * 365))),
        result: Math.floor(Math.random() * 101),
        status: statuses[Math.floor(Math.random() * statuses.length)],
      },
    });
  }
  console.log('Seeding finished.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
