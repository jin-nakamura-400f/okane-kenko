"use client";

import { useState, useCallback } from "react";

export default function TodayMessage() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [hasLoaded, setHasLoaded] = useState(false);

  const fetchMessage = useCallback(async () => {
    setLoading(true);
    setMessage("");
    try {
      const res = await fetch("/api/ai-message", { method: "POST" });
      if (!res.ok) throw new Error("API error");
      const reader = res.body?.getReader();
      if (!reader) throw new Error("No reader");
      const decoder = new TextDecoder();
      let text = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        text += chunk;
        setMessage(text);
      }
      setHasLoaded(true);
    } catch {
      setMessage(
        "今日も落ち着いた相場です。長期投資は時間を味方にすることが大切ですね🌱"
      );
      setHasLoaded(true);
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    <section className="opacity-0 animate-fade-in-up">
      <div className="relative rounded-2xl p-5 bg-gradient-to-br from-indigo-500 via-violet-500 to-purple-500 text-white shadow-lg overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-20 h-20 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />

        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-3">
            <span className="flex items-center justify-center w-7 h-7 bg-white/20 rounded-full">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
              >
                <path
                  d="M12 2L14.09 8.26L20 9.27L15.5 13.97L16.18 20.02L12 17.77L7.82 20.02L8.5 13.97L4 9.27L9.91 8.26L12 2Z"
                  fill="white"
                />
              </svg>
            </span>
            <span className="text-xs font-medium text-white/80">
              今日のあなたへ
            </span>
          </div>

          {!hasLoaded && !loading && (
            <div className="min-h-[48px] flex items-center">
              <button
                onClick={fetchMessage}
                className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white text-sm px-4 py-2 rounded-xl transition-colors"
              >
                ✨ AIメッセージを受け取る
              </button>
            </div>
          )}

          {loading && !message && (
            <div className="min-h-[48px] flex items-center">
              <div className="flex items-center gap-2 text-sm text-white/80">
                <div className="flex gap-1">
                  <span className="w-1.5 h-1.5 bg-white/60 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                  <span className="w-1.5 h-1.5 bg-white/60 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                  <span className="w-1.5 h-1.5 bg-white/60 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
                <span>考え中...</span>
              </div>
            </div>
          )}

          {message && (
            <p className={`text-sm leading-relaxed min-h-[48px] ${loading ? "streaming-cursor" : ""}`}>
              {message}
            </p>
          )}

          {hasLoaded && !loading && (
            <button
              onClick={fetchMessage}
              className="mt-3 text-xs text-white/70 hover:text-white/90 transition-colors flex items-center gap-1"
            >
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M1 4v6h6M23 20v-6h-6" />
                <path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15" />
              </svg>
              更新する
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
