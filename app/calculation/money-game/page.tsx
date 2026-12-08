import type { Metadata } from "next";
import GameHeader from "@/components/game/GameHeader";
import MoneyGame from "./MoneyGame";

export const metadata: Metadata = {
  title: "무료 돈 계산 게임 | 오늘의 계산력 게임",
  description:
    "물건 가격과 지불 금액으로 거스름돈을 계산하는 무료 계산력 게임입니다. 로그인 없이 바로 즐길 수 있습니다.",
  openGraph: {
    title: "무료 돈 계산 게임 | 오늘의 계산력 게임",
    description: "물건 가격과 지불 금액으로 거스름돈을 계산하는 무료 계산력 게임입니다. 로그인 없이 바로 즐길 수 있습니다.",
    url: "/calculation/money-game",
  },
  alternates: { canonical: "/calculation/money-game" },
};

export default function Page() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <GameHeader
        title="돈 계산 게임"
        description="일상생활에서 사용하는 거스름돈 계산을 연습해보세요."
      />
      <MoneyGame />

      <section className="mt-10 border-t border-sand pt-6 text-ink-700">
        <h2 className="text-xl font-bold text-ink-900">게임 방법</h2>
        <ol className="mt-2 list-decimal space-y-1 pl-5">
          <li>난이도를 선택하고 게임을 시작합니다.</li>
          <li>물건 가격과 지불 금액을 확인합니다.</li>
          <li>거스름돈을 숫자로 입력하고 정답을 확인합니다.</li>
        </ol>
      </section>
    </div>
  );
}
