"use client";

import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";

const categories = ["story", "design", "visuals", "music", "gameplay"];


export default function GamePage({ params }: any) {
  const router = useRouter();
 const { id: gameId } = use(params) as { id: string };

  const [game, setGame] = useState<any>(null);

  const [ratings, setRatings] = useState({
    story: 0,
    design: 0,
    visuals: 0,
    music: 0,
    gameplay: 0,
    overall: 0,
  });

  const [review, setReview] = useState("");

  // 🔥 FETCH GAME BY ID
  useEffect(() => {
    const fetchGame = async () => {
      const res = await fetch(`/api/games?search=${gameId}`);
      const data = await res.json();

      if (data && data.length > 0) {
        setGame(data[0]); // ✅ no .find()
      }
    };

    fetchGame();
  }, [gameId]);

  const setRating = (key: string, value: number) => {
    setRatings((prev) => ({ ...prev, [key]: value }));
  };

  const StarRow = ({ type }: { type: string }) => {
    const value = ratings[type as keyof typeof ratings];

    return (
      <div className="mb-5">
        <div className="flex justify-between">
          <p className="capitalize text-sm">{type}</p>
          <span className="text-[#F28C28] text-sm">
            {value > 0 ? `${value}/10` : "—"}
          </span>
        </div>

        <div className="flex gap-1 mt-2">
          {[1,2,3,4,5,6,7,8,9,10].map((num) => (
            <span
              key={num}
              onClick={() => setRating(type, num)}
              className={`cursor-pointer text-xl ${
                value >= num
                  ? "text-[#F28C28]"
                  : "text-gray-600 hover:text-[#F28C28]"
              }`}
            >
              ★
            </span>
          ))}
        </div>
      </div>
    );
  };

  const handleSubmit = async () => {
    try {
      const res = await fetch("/api/review", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          gameId: gameId, // ✅ FIX
          ...ratings,
          review,
        }),
      });

      if (!res.ok) throw new Error();

      alert("✅ Review submitted!");
      router.push("/");
    } catch {
      alert("❌ Failed to submit review");
    }
  };

  return (
    <div className="p-6 bg-black text-white min-h-screen">

      {/* 🎮 GAME HEADER */}
      {game && (
        <div className="flex gap-4 mb-6 items-center border-b border-gray-800 pb-4">
          <img
            src={game.coverUrl}
            className="w-32 h-44 object-cover rounded"
          />

          <div>
            <h1 className="text-2xl font-bold text-[#F28C28]">
              {game.title}
            </h1>

            <p className="text-gray-400 text-sm">
              {game.year || "Year Unknown"}
            </p>

            <p className="text-gray-500 text-sm">
              {game.genre}
            </p>
          </div>
        </div>
      )}

      <h1 className="text-2xl mb-6 text-[#F28C28] font-semibold">
        Rate Game
      </h1>

      {categories.map((cat) => (
        <StarRow key={cat} type={cat} />
      ))}

      <div className="mb-6">
        <div className="flex justify-between">
          <p>Overall Rating</p>
          <span className="text-[#F28C28] text-sm">
            {ratings.overall}/100
          </span>
        </div>

        <input
          type="range"
          min="0"
          max="100"
          value={ratings.overall}
          onChange={(e) =>
            setRating("overall", Number(e.target.value))
          }
          className="w-full mt-3 accent-[#F28C28]"
        />
      </div>

      <div className="mb-6">
        <div className="flex justify-between">
          <p>Review</p>
          <span className="text-gray-500 text-sm">
            {review.length}/100000
          </span>
        </div>

        <textarea
          value={review}
          onChange={(e) => {
            if (e.target.value.length <= 100000) {
              setReview(e.target.value);
            }
          }}
          placeholder="How was the Game?"
          className="mt-2 w-full h-40 p-3 bg-black border border-[#F28C28] rounded outline-none resize-none"
        />
      </div>

      <button
        onClick={handleSubmit}
        className="bg-[#F28C28] px-5 py-2 rounded text-black font-medium"
      >
        Submit Review
      </button>

    </div>
  );
}