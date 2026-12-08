import type { Metadata } from "next";
import GameHeader from "@/components/game/GameHeader";
import CardMatchGame from "./CardMatchGame";

export const metadata: Metadata = {
  title: "무료 카드 짝 맞추기 | 오늘의 기억력 게임",
  description:
    "뒤집힌 카드 중 같은 그림 두 장을 찾는 무료 기억력 게임입니다. 로그인 없이 바로 즐길 수 있습니다.",
  openGraph: {
    title: "무료 카드 짝 맞추기 | 오늘의 기억력 게임",
    description: "뒤집힌 카드 중 같은 그림 두 장을 찾는 무료 기억력 게임입니다. 로그인 없이 바로 즐길 수 있습니다.",
    url: "/memory/card-match",
  },
  alternates: { canonical: "/memory/card-match" },
};

export default function Page() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <GameHeader
        title="카드 짝 맞추기"
        description="뒤집힌 카드 중 같은 그림이 그려진 두 장을 찾아보세요."
      />
      <CardMatchGame />

      <section className="mt-10 border-t border-sand pt-6 text-ink-700">
        <h2 className="text-xl font-bold text-ink-900">게임 방법</h2>
        <ol className="mt-2 list-decimal space-y-1 pl-5">
          <li>난이도를 선택하고 게임을 시작합니다.</li>
          <li>카드 두 장을 차례로 눌러 그림을 확인합니다.</li>
          <li>같은 그림이면 카드가 유지되고, 다르면 다시 뒤집힙니다.</li>
          <li>모든 카드를 맞추면 결과가 저장됩니다.</li>
        </ol>
      </section>
    </div>
  );
}
