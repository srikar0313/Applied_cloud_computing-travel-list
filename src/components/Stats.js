// src/Stats.js
import { useState, useEffect } from "react";
import { getStats } from "./api";

export default function Stats({ refreshKey }) {
  // <-- ACCEPT REFRESH KEY
  const [stats, setStats] = useState(null);

  useEffect(() => {
    async function fetchStats() {
      try {
        const fetchedStats = await getStats();
        setStats(fetchedStats);
      } catch (error) {
        console.error("Failed to fetch stats:", error);
        setStats({ totalItems: 0, packedItems: 0, unpackedItems: 0 }); // Fallback
      }
    }
    fetchStats();
  }, [refreshKey]); // <-- REFRESH WHEN THE KEY CHANGES

  if (!stats) return <footer className="stats">Loading stats...</footer>;

  const { totalItems, packedItems } = stats;
  const percentage =
    totalItems > 0 ? Math.round((packedItems / totalItems) * 100) : 0;

  return (
    <footer className="stats">
      <p>
        {totalItems === 0
          ? "Start adding some items to your packing list 🚀"
          : `🎒 You have ${totalItems} items on your list, you have already packed ${packedItems} (${percentage}%)`}
      </p>
    </footer>
  );
}
