import type { Metadata } from "next";
import GameHeader from "@/components/game/GameHeader";
import ProverbQuizGame from "./ProverbQuizGame";

export const metadata: Metadata = {
  title: "무료 속담 퀴즈 | 오늘의 언어력 게임",
  description: "익숙한 속담의 빈칸을 채워보는 무료 언어력 게임입니다. 로그인 없이 바로 즐길 수 있습니다.",
  openGraph: {
    title: "무료 속담 퀴즈 | 오늘의 언어력 게임",
    description: "익숙한 속담의 빈칸을 채워보는 무료 언어력 게임입니다. 로그인 없이 바로 즐길 수 있습니다.",
    url: "/language/proverb-quiz",
  },
  alternates: { canonical: "/language/proverb-quiz" },
};

export default function Page() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <GameHeader title="속담 완성하기" description="익숙한 속담의 빈칸을 선택지에서 골라 완성해보세요." />
      <ProverbQuizGame />

      <section className="mt-10 border-t border-sand pt-6 text-ink-700">
        <h2 className="text-xl font-bold text-ink-900">게임 방법</h2>
        <ol className="mt-2 list-decimal space-y-1 pl-5">
          <li>난이도를 선택하고 게임을 시작합니다.</li>
          <li>빈칸에 들어갈 말을 선택지에서 고릅니다.</li>
          <li>정답과 간단한 해설을 확인하고 다음 문제로 넘어갑니다.</li>
        </ol>
      </section>
    </div>
  );
}
