import type { Metadata } from "next";
import GameHeader from "@/components/game/GameHeader";
import InitialQuizGame from "./InitialQuizGame";

export const metadata: Metadata = {
  title: "무료 초성 퀴즈 | 오늘의 언어력 게임",
  description: "초성과 힌트를 보고 정답 단어를 맞혀보는 무료 언어력 게임입니다. 로그인 없이 바로 즐길 수 있습니다.",
  openGraph: {
    title: "무료 초성 퀴즈 | 오늘의 언어력 게임",
    description: "초성과 힌트를 보고 정답 단어를 맞혀보는 무료 언어력 게임입니다. 로그인 없이 바로 즐길 수 있습니다.",
    url: "/language/initial-quiz",
  },
  alternates: { canonical: "/language/initial-quiz" },
};

export default function Page() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <GameHeader title="초성 퀴즈" description="초성과 힌트를 보고 알맞은 단어를 맞혀보세요." />
      <InitialQuizGame />

      <section className="mt-10 border-t border-sand pt-6 text-ink-700">
        <h2 className="text-xl font-bold text-ink-900">게임 방법</h2>
        <ol className="mt-2 list-decimal space-y-1 pl-5">
          <li>난이도를 선택하고 게임을 시작합니다.</li>
          <li>초성과 힌트를 보고 정답 단어를 입력합니다.</li>
          <li>띄어쓰기 차이는 허용되니 편하게 입력하세요.</li>
        </ol>
      </section>
    </div>
  );
}
