import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// 🔥 POST → Save review
export async function POST(req) {
  try {
    const body = await req.json();

    const review = await prisma.review.create({
      data: {
        userId: "demo-user", // fixed demo user
        gameId: body.gameId,

        story: body.story,
        design: body.design,
        visuals: body.visuals,
        music: body.music,
        gameplay: body.gameplay,
        overall: body.overall,

        content: body.review || "",
        tags: "",
      },
    });

    return Response.json(review);
  } catch (err) {
    console.error("POST ERROR:", err);
    return Response.json({ error: "Failed" }, { status: 500 });
  }
}

// 🔥 GET → Fetch reviews safely
export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);

    const gameId = searchParams.get("gameId");
    const userId = searchParams.get("userId");

    const reviews = await prisma.review.findMany({
      where: {
        ...(gameId ? { gameId } : {}),
        ...(userId ? { userId } : {}),
      },
      orderBy: { createdAt: "desc" },
    });

    return Response.json(reviews || []);
  } catch (err) {
    console.error("GET ERROR:", err);
    return Response.json([]); // ALWAYS return array
  }
}