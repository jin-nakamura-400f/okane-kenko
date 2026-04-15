"use client";

import { useState, useEffect, useCallback } from "react";

interface Question {
  q: string;
  choices: string[];
  answer: string;
  explanation: string;
}

const questions: Question[] = [
  {
    q: "「オルカン」の正式名称はどれ？",
    choices: [
      "A. 全米株式インデックス",
      "B. 全世界株式インデックス",
      "C. 新興国株式インデックス",
      "D. 先進国株式インデックス",
    ],
    answer: "B",
    explanation:
      "オルカンは「全世界株式（オール・カントリー）」の愛称です。約50カ国・3000銘柄に分散投資できます🌍",
  },
  {
    q: "NISAの「S」は何の略？",
    choices: [
      "A. Saving",
      "B. Stock",
      "C. Savings（貯蓄）",
      "D. Special（特別）",
    ],
    answer: "A",
    explanation:
      "NISAはNippon Individual Savings Accountの略。日本版の少額投資非課税制度です💡",
  },
  {
    q: "長期投資で「複利」が重要な理由は？",
    choices: [
      "A. 税金が安くなる",
      "B. リターンがリターンを生む雪だるま効果",
      "C. 手数料が0円になる",
      "D. 元本が保証される",
    ],
    answer: "B",
    explanation:
      "複利は「利益が利益を生む」効果です。時間が長いほど雪だるま式に資産が増えます⛄",
  },
];

function ConfettiEffect() {
  const colors = [
    "#5B5BD6",
    "#FFD700",
    "#FF6B6B",
    "#4ECDC4",
    "#45B7D1",
    "#96CEB4",
    "#FFEAA7",
    "#DDA0DD",
  ];
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    color: colors[i % colors.length],
    left: `${Math.random() * 100}%`,
    delay: `${Math.random() * 0.5}s`,
    size: `${6 + Math.random() * 6}px`,
  }));

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {particles.map((p) => (
        <div
          key={p.id}
          className="confetti-particle"
          style={{
            backgroundColor: p.color,
            left: p.left,
            bottom: "0",
            width: p.size,
            height: p.size,
            animationDelay: p.delay,
          }}
        />
      ))}
    </div>
  );
}

export default function DailyQuiz() {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [answered, setAnswered] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  useEffect(() => {
    const today = new Date().toDateString();
    const lastDate = localStorage.getItem("nisa-quiz-date");
    if (lastDate === today) {
      const savedIndex = localStorage.getItem("nisa-quiz-index");
      const savedAnswered = localStorage.getItem("nisa-quiz-answered");
      const savedSelected = localStorage.getItem("nisa-quiz-selected");
      if (savedIndex) setQuestionIndex(parseInt(savedIndex, 10));
      if (savedAnswered === "true") {
        setAnswered(true);
        if (savedSelected) setSelected(savedSelected);
      }
    } else {
      const newIndex =
        Math.floor(Math.random() * questions.length);
      setQuestionIndex(newIndex);
      localStorage.setItem("nisa-quiz-date", today);
      localStorage.setItem("nisa-quiz-index", String(newIndex));
      localStorage.setItem("nisa-quiz-answered", "false");
      localStorage.removeItem("nisa-quiz-selected");
    }
  }, []);

  const currentQ = questions[questionIndex];

  const addPoints = useCallback((pts: number) => {
    const current = parseInt(
      localStorage.getItem("nisa-compass-points") || "0",
      10
    );
    const newTotal = current + pts;
    localStorage.setItem("nisa-compass-points", String(newTotal));
    window.dispatchEvent(new Event("points-updated"));
  }, []);

  const handleAnswer = (choiceLetter: string) => {
    if (answered) return;
    setSelected(choiceLetter);
    setAnswered(true);
    const correct = choiceLetter === currentQ.answer;
    setIsCorrect(correct);

    localStorage.setItem("nisa-quiz-answered", "true");
    localStorage.setItem("nisa-quiz-selected", choiceLetter);

    if (correct) {
      addPoints(10);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 2500);
    }
  };

  const getChoiceLetter = (choice: string): string => choice.charAt(0);

  return (
    <section className="opacity-0 animate-fade-in-up-2 relative">
      <h2 className="text-sm font-bold text-neutral mb-3 flex items-center gap-1.5">
        <span className="text-base">🧠</span>
        今日の一問
      </h2>

      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 relative overflow-hidden">
        {answered && isCorrect && <ConfettiEffect />}

        <p className="font-bold text-base mb-4 leading-relaxed">
          {currentQ.q}
        </p>

        <div className="space-y-2.5">
          {currentQ.choices.map((choice) => {
            const letter = getChoiceLetter(choice);
            const isSelected = selected === letter;
            const isAnswer = letter === currentQ.answer;
            let btnClass =
              "w-full text-left px-4 py-3 rounded-xl border text-sm transition-all duration-200 ";

            if (!answered) {
              btnClass +=
                "border-gray-200 hover:border-primary hover:bg-indigo-50 active:scale-[0.98]";
            } else if (isAnswer) {
              btnClass +=
                "border-green-400 bg-green-50 text-green-800 font-medium";
            } else if (isSelected && !isAnswer) {
              btnClass += "border-red-400 bg-red-50 text-red-800";
            } else {
              btnClass += "border-gray-100 text-gray-400";
            }

            return (
              <button
                key={letter}
                onClick={() => handleAnswer(letter)}
                disabled={answered}
                className={btnClass}
              >
                {choice}
              </button>
            );
          })}
        </div>

        {answered && (
          <div className="mt-4 p-4 bg-indigo-50 rounded-xl border border-indigo-100">
            <p className="text-sm font-bold mb-1">
              {isCorrect ? "🎉 正解！" : "😮 惜しい！"}
            </p>
            <p className="text-sm text-gray-700 leading-relaxed">
              {currentQ.explanation}
            </p>
            <p className="text-xs text-primary mt-3 font-medium">
              明日もまた来てね🌟
            </p>
          </div>
        )}
      </div>

      {/* Toast */}
      {showToast && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 toast-enter">
          <div className="bg-primary text-white px-5 py-3 rounded-full shadow-lg text-sm font-medium flex items-center gap-2">
            <span>🎊</span>
            <span>+10ポイント獲得！</span>
          </div>
        </div>
      )}
    </section>
  );
}
