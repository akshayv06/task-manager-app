import { PrismaClient } from "./generated/prisma";

const prisma = new PrismaClient();

async function main() {
  const user = await prisma.user.create({
    data: {
      email: "test@example.com",
      password: "123456",
      tasks: {
        create: [
          { title: "Learn Prisma" },
          { title: "Build Backend" }
        ]
      }
    },
  });

  console.log(user);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
