export async function POST(req) {
  try {
    const body = await req.json();

    const { cpu, gpu, ram } = body;

    // 🔥 SIMPLE LOGIC (WORKING DEMO)
    let baseFps = 30;

    if (cpu === "high") baseFps += 20;
    else if (cpu === "mid") baseFps += 10;

    if (gpu === "high") baseFps += 30;
    else if (gpu === "mid") baseFps += 15;

    if (ram >= 16) baseFps += 15;
    else if (ram >= 8) baseFps += 5;

    // 🔥 ADD VARIATION (IMPORTANT)
    const randomFactor = Math.floor(Math.random() * 20) - 10;

    const fps = Math.max(10, baseFps + randomFactor);

    return Response.json({ fps });
  } catch (err) {
    console.error(err);
    return Response.json({ fps: 0 });
  }
}