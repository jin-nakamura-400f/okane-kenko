"use client";

import { useState } from "react";

interface Holding {
  name: string;
  ticker: string;
  change: number;
}

const initialHoldings: Holding[] = [
  { name: "オルカン", ticker: "eMAXIS Slim 全世界株式", change: -0.8 },
  { name: "S&P500", ticker: "eMAXIS Slim 米国株式", change: -1.2 },
  { name: "日経平均", ticker: "TOPIX連動型", change: +0.3 },
];

function getEmoji(change: number): string {
  if (change >= 1) return "😊";
  if (change <= -1) return "😟";
  return "😐";
}

function getChangeColor(change: number): string {
  if (change > 0) return "text-positive";
  if (change < 0) return "text-negative";
  return "text-neutral";
}

function getChangeBg(change: number): string {
  if (change > 0) return "bg-green-50";
  if (change < 0) return "bg-red-50";
  return "bg-gray-50";
}

export default function HoldingsCheckin() {
  const [holdings, setHoldings] = useState<Holding[]>(initialHoldings);
  const [showModal, setShowModal] = useState(false);
  const [newName, setNewName] = useState("");
  const [newTicker, setNewTicker] = useState("");

  const addHolding = () => {
    if (!newName.trim()) return;
    const randomChange = parseFloat((Math.random() * 4 - 2).toFixed(1));
    setHoldings([
      ...holdings,
      {
        name: newName.trim(),
        ticker: newTicker.trim() || newName.trim(),
        change: randomChange,
      },
    ]);
    setNewName("");
    setNewTicker("");
    setShowModal(false);
  };

  return (
    <section className="opacity-0 animate-fade-in-up-1">
      <h2 className="text-sm font-bold text-neutral mb-3 flex items-center gap-1.5">
        <span className="text-base">📊</span>
        マイ銘柄チェックイン
      </h2>

      <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-2">
        {holdings.map((h, i) => (
          <div
            key={i}
            className={`flex-shrink-0 w-[160px] rounded-2xl p-4 ${getChangeBg(h.change)} border border-gray-100 shadow-sm`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-2xl">{getEmoji(h.change)}</span>
              <span className="text-[10px] bg-indigo-100 text-indigo-600 px-2 py-0.5 rounded-full font-medium">
                長期保有中
              </span>
            </div>
            <p className="font-bold text-sm text-foreground">{h.name}</p>
            <p className="text-[10px] text-neutral mt-0.5 truncate">
              {h.ticker}
            </p>
            <p
              className={`font-number text-xl font-bold mt-2 ${getChangeColor(h.change)}`}
            >
              {h.change > 0 ? "+" : ""}
              {h.change.toFixed(1)}%
            </p>
          </div>
        ))}

        <button
          onClick={() => setShowModal(true)}
          className="flex-shrink-0 w-[160px] rounded-2xl p-4 border-2 border-dashed border-indigo-200 flex flex-col items-center justify-center gap-2 text-primary hover:bg-indigo-50 transition-colors"
        >
          <span className="text-2xl">+</span>
          <span className="text-xs font-medium">銘柄を追加</span>
        </button>
      </div>

      {/* Add Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm">
          <div className="bg-white rounded-2xl p-6 w-[90%] max-w-[360px] shadow-xl">
            <h3 className="font-bold text-base mb-4">銘柄を追加</h3>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-neutral block mb-1">
                  銘柄名
                </label>
                <input
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="例: iFreeNEXT NASDAQ100"
                  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                />
              </div>
              <div>
                <label className="text-xs text-neutral block mb-1">
                  ファンド名（任意）
                </label>
                <input
                  type="text"
                  value={newTicker}
                  onChange={(e) => setNewTicker(e.target.value)}
                  placeholder="例: iFreeNEXT NASDAQ100連動"
                  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                />
              </div>
            </div>
            <div className="flex gap-2 mt-5">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm text-neutral hover:bg-gray-50 transition-colors"
              >
                キャンセル
              </button>
              <button
                onClick={addHolding}
                className="flex-1 py-2.5 rounded-xl bg-primary text-white text-sm font-medium hover:bg-indigo-600 transition-colors"
              >
                追加する
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
