import type { Metadata } from "next";
import GameHeader from "@/components/game/GameHeader";
import NumberMemoryGame from "./NumberMemoryGame";

export const metadata: Metadata = {
  title: "무료 숫자 기억하기 | 오늘의 기억력 게임",
  description:
    "화면에 나타난 숫자를 순서대로 기억했다가 입력하는 무료 기억력 게임입니다. 로그인 없이 바로 즐길 수 있습니다.",
  openGraph: {
    title: "무료 숫자 기억하기 | 오늘의 기억력 게임",
    description: "화면에 나타난 숫자를 순서대로 기억했다가 입력하는 무료 기억력 게임입니다. 로그인 없이 바로 즐길 수 있습니다.",
    url: "/memory/number-memory",
  },
  alternates: { canonical: "/memory/number-memory" },
};

export default function Page() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <GameHeader
        title="숫자 순서 기억하기"
        description="화면에 나타난 숫자를 기억한 후 순서대로 입력해보세요."
      />
      <NumberMemoryGame />

      <section className="mt-10 border-t border-sand pt-6 text-ink-700">
        <h2 className="text-xl font-bold text-ink-900">게임 방법</h2>
        <ol className="mt-2 list-decimal space-y-1 pl-5">
          <li>난이도를 선택하고 게임 시작 버튼을 누릅니다.</li>
          <li>화면에 나타나는 숫자들을 순서대로 기억합니다.</li>
          <li>숫자가 사라지면 본 순서대로 숫자 버튼을 눌러 입력합니다.</li>
          <li>총 3라운드를 진행하고 결과를 확인합니다.</li>
        </ol>
      </section>
    </div>
  );
}
