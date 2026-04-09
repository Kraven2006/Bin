let accessToken = null;
let tokenExpiry = null;

// 🔐 TOKEN
async function getAccessToken() {
  if (accessToken && tokenExpiry && Date.now() < tokenExpiry) {
    return accessToken;
  }

  const res = await fetch("https://id.twitch.tv/oauth2/token", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: `client_id=${process.env.CLIENT_ID}&client_secret=${process.env.CLIENT_SECRET}&grant_type=client_credentials`,
  });

  const data = await res.json();

  accessToken = data.access_token;
  tokenExpiry = Date.now() + data.expires_in * 1000 - 60000;

  return accessToken;
}

// 🎮 FETCH
async function fetchGames({ search, limit, offset }) {
  const token = await getAccessToken();

  let query = `
    fields name, rating, genres.name, cover.url, first_release_date;
    where rating > 70 & cover != null & first_release_date != null;
    sort first_release_date desc;
    limit ${limit};
    offset ${offset};
  `;

  // 🔍 Search by ID
  if (search && !isNaN(search)) {
    query = `
      fields name, rating, genres.name, cover.url, first_release_date;
      where id = ${search};
    `;
  }
  // 🔍 Search by name
  else if (search) {
    query = `
      search "${search}";
      fields name, rating, genres.name, cover.url, first_release_date;
      limit ${limit};
      offset ${offset};
    `;
  }

  const res = await fetch("https://api.igdb.com/v4/games", {
    method: "POST",
    headers: {
      "Client-ID": process.env.CLIENT_ID,
      Authorization: `Bearer ${token}`,
      "Content-Type": "text/plain",
    },
    body: query,
  });

  const data = await res.json();

  if (!Array.isArray(data)) {
    console.error("IGDB ERROR:", data);
    return [];
  }

  return data.map((game) => ({
    id: game.id,
    title: game.name,
    genre: game.genres?.[0]?.name || "Unknown",
    coverUrl: game.cover
      ? "https:" + game.cover.url.replace("t_thumb", "t_cover_big")
      : "https://picsum.photos/300/400",
    rating: Math.round(game.rating) || 0,
    requirementScore: 5,
    year: game.first_release_date
      ? new Date(game.first_release_date * 1000).getFullYear()
      : null,
  }));
}

// 🚀 API
export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);

    const search = searchParams.get("search") || "";
    const limit = Number(searchParams.get("limit")) || 20;
    const offset = Number(searchParams.get("offset")) || 0;

    const games = await fetchGames({ search, limit, offset });

    return Response.json(games);
  } catch (err) {
    console.error("API ERROR:", err);
    return Response.json([]);
  }
}