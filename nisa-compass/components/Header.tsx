"use client";

import { useEffect, useState } from "react";

function formatDate(): string {
  const days = ["日", "月", "火", "水", "木", "金", "土"];
  const now = new Date();
  const month = now.getMonth() + 1;
  const date = now.getDate();
  const day = days[now.getDay()];
  return `${month}月${date}日 ${day}曜日`;
}

export default function Header() {
  const [points, setPoints] = useState(0);

  useEffect(() => {
    const stored = localStorage.getItem("nisa-compass-points");
    if (stored) setPoints(parseInt(stored, 10));

    const handleStorage = () => {
      const val = localStorage.getItem("nisa-compass-points");
      if (val) setPoints(parseInt(val, 10));
    };
    window.addEventListener("points-updated", handleStorage);
    return () => window.removeEventListener("points-updated", handleStorage);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-indigo-100">
      <div className="max-w-[480px] mx-auto px-4 py-3 flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold text-primary flex items-center gap-1.5">
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              className="text-primary"
            >
              <path
                d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
                fill="currentColor"
              />
            </svg>
            NISA Compass
          </h1>
          <p className="text-xs text-neutral mt-0.5">{formatDate()}</p>
        </div>
        <div className="flex items-center gap-1 bg-amber-50 text-amber-700 px-3 py-1.5 rounded-full text-sm font-medium font-number">
          <span>&#11088;</span>
          <span>{points}pt</span>
        </div>
      </div>
    </header>
  );
}
