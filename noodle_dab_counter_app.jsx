import React, { useEffect, useState } from "react";

const API_BASE = "https://api.counterapi.dev/v1/noodle/dab-counter";

export default function NoodleDabCounter() {
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState("");
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    fetchCount();

    const interval = setInterval(() => {
      fetchCount();
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const fetchCount = async () => {
    try {
      const response = await fetch(API_BASE);
      const data = await response.json();

      if (data.count !== undefined) {
        setCount(data.count);
        setLastUpdated(new Date().toLocaleTimeString());
      }
    } catch (error) {
      console.error("Failed to load dab count", error);
    } finally {
      setLoading(false);
    }
  };

  const addDab = async () => {
    if (isUpdating) return;

    setIsUpdating(true);

    try {
      const response = await fetch(`${API_BASE}/up`, {
        method: "POST",
      });

      const data = await response.json();

      if (data.count !== undefined) {
        setCount(data.count);
        setLastUpdated(new Date().toLocaleTimeString());
      }
    } catch (error) {
      console.error("Failed to update dab count", error);
    } finally {
      setIsUpdating(false);
    }
  };

  const resetCounter = async () => {
    try {
      await fetch(`${API_BASE}/reset`, {
        method: "POST",
      });

      setCount(0);
      setLastUpdated(new Date().toLocaleTimeString());
    } catch (error) {
      console.error("Failed to reset counter", error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-100 via-yellow-100 to-orange-200 p-6">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-8 text-center border-4 border-orange-300 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-orange-400 to-yellow-400" />

        <h1 className="text-5xl font-black text-orange-600 mb-3">
          🍜 Noodle Dab Counter
        </h1>

        <p className="text-lg text-gray-600 mb-8">
          Global Noodle Dab Debt Tracker
        </p>

        <div className="bg-orange-50 rounded-3xl py-8 mb-8 border-2 border-orange-200">
          <div className="text-sm uppercase tracking-widest text-gray-500 mb-2 font-bold">
            Current Dab Debt
          </div>

          <div className="text-8xl font-extrabold text-gray-900">
            {loading ? "..." : count}
          </div>
        </div>

        <button
          onClick={addDab}
          disabled={isUpdating}
          className="w-full bg-orange-500 hover:bg-orange-600 disabled:opacity-50 active:scale-95 transition-all text-white text-2xl font-bold py-5 rounded-2xl shadow-lg mb-4"
        >
          {isUpdating ? "Adding Dab..." : "+1 Dab Owed"}
        </button>

        <button
          onClick={resetCounter}
          className="text-sm text-gray-500 hover:text-red-500 transition-colors mb-6"
        >
          Reset Counter
        </button>

        <div className="bg-gray-100 rounded-2xl p-4 text-sm text-gray-600">
          <div className="font-semibold mb-1">Live Shared Counter</div>
          <div>Updates every 3 seconds</div>
          <div className="mt-2 text-xs text-gray-400">
            Last synced: {lastUpdated || "Waiting..."}
          </div>
        </div>

        <p className="mt-6 text-xs text-gray-400 italic">
          "The dab debt always comes due."
        </p>
      </div>
    </div>
  );
}
