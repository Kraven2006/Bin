export function getPerformance(cpu, gpu, ram, requirement) {
  const scoreMap = {
    low: 1,
    mid: 2,
    high: 3
  };

  const ramScore = {
    4: 1,
    8: 2,
    16: 3
  };

  const userScore =
    scoreMap[cpu] +
    scoreMap[gpu] +
    ramScore[ram];

  const gameScore = requirement * 3; // 🔥 SCALE IT

  if (userScore >= gameScore + 2) return "🔥 Recommended";
  if (userScore >= gameScore) return "⚡ Playable";

  return "❌ Not Recommended";
}