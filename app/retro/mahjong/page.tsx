import type { Metadata } from "next";
import GameHeader from "@/components/game/GameHeader";
import MahjongGame from "./MahjongGame";

export const metadata: Metadata = {
  title: "무료 마작 게임 | 혼자 즐기는 마작 솔리테어",
  description:
    "로그인 없이 무료로 즐기는 마작 게임. 같은 그림의 패를 찾아 제거하는 재미있는 1인용 퍼즐 게임입니다.",
  openGraph: {
    title: "무료 마작 게임 | 혼자 즐기는 마작 솔리테어",
    description:
      "로그인 없이 무료로 즐기는 마작 게임. 같은 그림의 패를 찾아 제거하는 재미있는 1인용 퍼즐 게임입니다.",
    url: "/retro/mahjong",
  },
  alternates: { canonical: "/retro/mahjong" },
};

export default function Page() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <GameHeader title="오늘의 마작" description="같은 그림의 패 두 개를 찾아 모두 제거해보세요." />
      <MahjongGame />

      <section className="mt-10 border-t border-sand pt-6 text-ink-700">
        <h2 className="text-xl font-bold text-ink-900">게임 방법</h2>
        <ol className="mt-2 list-decimal space-y-1 pl-5">
          <li>난이도를 선택하고 게임을 시작합니다.</li>
          <li>다른 패에 가려지지 않고, 좌우 중 한쪽이 비어 있는 패만 선택할 수 있습니다.</li>
          <li>같은 그림의 패 두 개를 차례로 누르면 함께 사라집니다.</li>
          <li>모든 패를 제거하면 걸린 시간과 함께 결과가 저장됩니다.</li>
          <li>막막할 때는 힌트, 되돌리기, 패 다시 섞기를 이용해보세요.</li>
        </ol>
      </section>
    </div>
  );
}
