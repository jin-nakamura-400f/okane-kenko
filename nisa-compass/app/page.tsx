import Header from "@/components/Header";
import TodayMessage from "@/components/TodayMessage";
import HoldingsCheckin from "@/components/HoldingsCheckin";
import DailyQuiz from "@/components/DailyQuiz";
import AIChat from "@/components/AIChat";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="max-w-[480px] mx-auto px-4 py-6 space-y-6 pb-12">
        <TodayMessage />
        <HoldingsCheckin />
        <DailyQuiz />
        <AIChat />
      </main>
    </div>
  );
}
