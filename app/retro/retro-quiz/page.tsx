import type { Metadata } from "next";
import GameHeader from "@/components/game/GameHeader";
import RetroQuizGame from "./RetroQuizGame";

export const metadata: Metadata = {
  title: "무료 추억의 퀴즈 | 옛날 생활 상식 퀴즈",
  description: "옛날 생활용품과 추억 속 이야기를 맞혀보는 무료 퀴즈입니다. 로그인 없이 바로 즐길 수 있습니다.",
  openGraph: {
    title: "무료 추억의 퀴즈 | 옛날 생활 상식 퀴즈",
    description: "옛날 생활용품과 추억 속 이야기를 맞혀보는 무료 퀴즈입니다. 로그인 없이 바로 즐길 수 있습니다.",
    url: "/retro/retro-quiz",
  },
  alternates: { canonical: "/retro/retro-quiz" },
};

export default function Page() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <GameHeader title="옛날 상식 퀴즈" description="추억과 생활 상식을 퀴즈로 즐겨보세요." />
      <RetroQuizGame />

      <section className="mt-10 border-t border-sand pt-6 text-ink-700">
        <h2 className="text-xl font-bold text-ink-900">게임 방법</h2>
        <ol className="mt-2 list-decimal space-y-1 pl-5">
          <li>난이도를 선택하고 게임을 시작합니다.</li>
          <li>문제를 읽고 알맞은 답을 고릅니다.</li>
          <li>정답과 해설을 확인하고 다음 문제로 넘어갑니다.</li>
        </ol>
      </section>
    </div>
  );
}
