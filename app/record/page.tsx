import type { Metadata } from "next";
import RecordSummary from "@/components/cards/RecordSummary";

export const metadata: Metadata = {
  title: "나의 두뇌활동 기록",
  description: "오늘의 활동, 최근 7일 기록, 연속 참여일과 게임별 최고 점수를 확인해보세요.",
  alternates: { canonical: "/record" },
  robots: { index: false, follow: true },
};

export default function RecordPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <h1 className="text-3xl font-extrabold text-ink-900 sm:text-4xl">나의 두뇌활동 기록</h1>
      <p className="mt-2 text-lg text-ink-700">
        지금 사용 중인 브라우저에 저장된 나의 활동 기록입니다.
      </p>
      <p className="mt-2 rounded-xl bg-sky-100 p-4 text-base text-ink-700">
        게임 점수는 이용 기록을 보여주는 수치이며, 인지능력이나 치매 위험도를 판단하는 지표가
        아닙니다.
      </p>
      <div className="mt-6">
        <RecordSummary />
      </div>
    </div>
  );
}
