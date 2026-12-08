import type { Metadata } from "next";
import DailyContent from "./DailyContent";

export const metadata: Metadata = {
  title: "오늘의 두뇌활동",
  description: "매일 바뀌는 오늘의 추천 게임 3가지로 두뇌청춘을 시작해보세요.",
  openGraph: {
    title: "오늘의 두뇌활동",
    description: "매일 바뀌는 오늘의 추천 게임 3가지로 두뇌청춘을 시작해보세요.",
    url: "/daily",
  },
  alternates: { canonical: "/daily" },
};

export default function DailyPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <DailyContent />
    </div>
  );
}
