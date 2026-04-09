const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  await prisma.game.createMany({
    data: [
      { title: "GTA V", genre: "Action", coverUrl: "https://picsum.photos/300/200", requirementScore: 2 },
      { title: "Cyberpunk 2077", genre: "RPG", coverUrl: "https://picsum.photos/300/200", requirementScore: 3 },
      { title: "Minecraft", genre: "Sandbox", coverUrl: "https://picsum.photos/300/200", requirementScore: 1 }
    ]
  });

  console.log("Seeded games ✅");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());