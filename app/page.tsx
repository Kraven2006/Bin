"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Home() {
  const [games, setGames] = useState<any[]>([]);
  const [page, setPage] = useState(0);
  const [search, setSearch] = useState("");

  // 🔥 FILTERS
  const [genre, setGenre] = useState("All");
  const [priority, setPriority] = useState("All");

  // 🔥 PC SPEC
  const [useSpec, setUseSpec] = useState(false);
  const [predictions, setPredictions] = useState<any>({});

  // 🔥 TAG LOGIC
  const getTag = (fps: number) => {
    if (fps >= 60) return "Recommended";
    if (fps >= 30) return "Playable";
    return "Not Recommended";
  };

  useEffect(() => {
    const fetchGames = async () => {
      try {
        const res = await fetch(
          `/api/games?limit=20&offset=${page * 20}&search=${search}`
        );

        if (!res.ok) {
          setGames([]);
          return;
        }

        const text = await res.text();
        if (!text) {
          setGames([]);
          return;
        }

        const data = JSON.parse(text);

        let filtered = data;

        // 🎮 GENRE FILTER
        if (genre !== "All") {
          filtered = filtered.filter(
            (g: any) => g.genre === genre
          );
        }

        // ⭐ PRIORITY FILTER
        if (priority === "Top Rated") {
          filtered = filtered.filter((g: any) => g.rating >= 85);
        } else if (priority === "Good") {
          filtered = filtered.filter((g: any) => g.rating >= 70);
        }

        setGames(filtered);

        // 🔥 FETCH FPS IF ENABLED
        if (useSpec) {
          filtered.forEach(async (game: any) => {
            try {
              const res = await fetch("/api/predict", {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify({
                  gameId: game.id,
                  cpu: "mid",
                  gpu: "mid",
                  ram: 8,
                }),
              });

              const result = await res.json();

              setPredictions((prev: any) => ({
                ...prev,
                [game.id]: result.fps,
              }));
            } catch {
              // ignore errors
            }
          });
        }
      } catch {
        setGames([]);
      }
    };

    fetchGames();
  }, [page, search, genre, priority, useSpec]);

  return (
    <div className="p-6 bg-black text-white min-h-screen">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-3xl text-[#F28C28] font-semibold">
          Pro_Space
        </h1>

        <Link href="/profile" className="text-sm text-gray-300">
          Profile
        </Link>
      </div>

      {/* SEARCH */}
      <input
        placeholder="Search games..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full p-2 mb-4 bg-black border border-[#F28C28] outline-none"
      />

      {/* 🔥 USE PC SPEC */}
      <div className="mb-4">
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={useSpec}
            onChange={(e) => setUseSpec(e.target.checked)}
          />
          Use PC Spec
        </label>
      </div>

      {/* FILTERS */}
      <div className="flex gap-3 mb-6 flex-wrap">
        <select
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
          className="bg-black border border-[#F28C28] px-3 py-1"
        >
          <option>All</option>
          <option>Indie</option>
          <option>Shooter</option>
          <option>Adventure</option>
          <option>RPG</option>
          <option>Puzzle</option>
        </select>

        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          className="bg-black border border-[#F28C28] px-3 py-1"
        >
          <option>All</option>
          <option>Top Rated</option>
          <option>Good</option>
        </select>

        <select className="bg-black border border-[#F28C28] px-3 py-1">
          <option>All CPU</option>
          <option>Low CPU</option>
          <option>Mid CPU</option>
          <option>High CPU</option>
        </select>

        <select className="bg-black border border-[#F28C28] px-3 py-1">
          <option>All GPU</option>
          <option>Low GPU</option>
          <option>Mid GPU</option>
          <option>High GPU</option>
        </select>

        <select className="bg-black border border-[#F28C28] px-3 py-1">
          <option>All RAM</option>
          <option>4GB</option>
          <option>8GB</option>
          <option>16GB</option>
        </select>
      </div>

      {/* GAME GRID */}
      {games.length === 0 ? (
        <p className="text-gray-400">No games found</p>
      ) : (
        <div className="grid grid-cols-[repeat(auto-fill,minmax(12vw,1fr))] gap-4">
          {games.map((g) => (
            <Link key={g.id} href={`/game/${g.id}`}>
              <div className="border border-gray-800 rounded-lg overflow-hidden hover:shadow-[0_0_15px_#F28C28] transition cursor-pointer">
                <div className="w-full aspect-[2/3] overflow-hidden">
  <img
    src={g.coverUrl}
    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
  />
</div>

                <div className="p-2">
                  <p className="text-sm font-medium truncate">
                    {g.title}
                  </p>

                  <p className="text-xs text-gray-400">
                    {g.genre}
                  </p>

                  <p className="text-xs text-yellow-400">
                    ⭐ {g.rating}
                  </p>

                  {/* 🔥 FPS + TAG */}
                  {useSpec && predictions[g.id] && (
                    <div className="mt-1">
                      <p className="text-xs text-blue-400">
                        {predictions[g.id]} FPS
                      </p>

                      <p
                        className={`text-xs font-semibold ${
                          predictions[g.id] >= 60
                            ? "text-green-400"
                            : predictions[g.id] >= 30
                            ? "text-yellow-400"
                            : "text-red-400"
                        }`}
                      >
                        {getTag(predictions[g.id])}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* PAGINATION */}
      <div className="flex justify-between mt-6">
        <button
          onClick={() => setPage((p) => Math.max(p - 1, 0))}
          className="border border-[#F28C28] px-4 py-1"
        >
          Prev
        </button>

        <button
          onClick={() => setPage((p) => p + 1)}
          className="border border-[#F28C28] px-4 py-1"
        >
          Next
        </button>
      </div>
    </div>
  );
}