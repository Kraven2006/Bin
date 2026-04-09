"use client";

import { useEffect, useState } from "react";

export default function Profile() {
  const [reviews, setReviews] = useState<any[]>([]);
  const [gamesMap, setGamesMap] = useState<any>({});
  const userId = "demo-user";

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const res = await fetch(`/api/review?userId=${userId}`);
        const data = await res.json();

        if (!Array.isArray(data)) return;

        setReviews(data);

        // 🔥 fetch game details for each review
        data.forEach(async (r: any) => {
          const gameRes = await fetch(`/api/games?search=${r.gameId}`);
          const gameData = await gameRes.json();

          if (gameData && gameData.length > 0) {
            setGamesMap((prev: any) => ({
              ...prev,
              [r.gameId]: gameData[0],
            }));
          }
        });
      } catch (err) {
        console.error(err);
      }
    };

    fetchReviews();
  }, []);

  return (
    <div className="p-6 bg-black text-white min-h-screen">
      <h1 className="text-2xl mb-6 text-[#F28C28] font-semibold">
        My Reviews
      </h1>

      {reviews.length === 0 ? (
        <p className="text-gray-400">No reviews yet</p>
      ) : (
        reviews.map((r) => {
          const game = gamesMap[r.gameId];

          return (
            <div
              key={r.id}
              className="border border-gray-700 rounded-lg p-4 mb-6 flex gap-4"
            >
              {/* 🎮 GAME IMAGE */}
              <img
                src={game?.coverUrl || "https://picsum.photos/100"}
                className="w-24 h-32 object-cover rounded"
              />

              <div className="flex-1">
                {/* 🎮 TITLE + YEAR */}
                <h2 className="text-lg font-semibold text-[#F28C28]">
                  {game?.title || "Loading..."}
                  {game?.year && (
                    <span className="text-gray-400 ml-2">
                      ({game.year})
                    </span>
                  )}
                </h2>

                {/* ⭐ RATING */}
                <p className="text-sm text-yellow-400 mt-1">
                  ⭐ {r.overall}/100
                </p>

                {/* ✍️ REVIEW */}
                <p className="mt-2 text-gray-300">{r.content}</p>

                {/* 📅 DATE */}
                <p className="text-xs text-gray-500 mt-2">
                  {new Date(r.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}