import type { Metadata } from "next";
import GameCard from "@/components/common/GameCard";
import { getGamesByCategory } from "@/data/games";

export const metadata: Metadata = {
  title: "추억의 놀이터 | 두뇌청춘",
  description: "마작, 오목, 장기 등 추억의 보드게임을 로그인 없이 즐겨보세요.",
  openGraph: {
    title: "추억의 놀이터 | 두뇌청춘",
    description: "마작, 오목, 장기 등 추억의 보드게임을 로그인 없이 즐겨보세요.",
    url: "/retro",
  },
  alternates: { canonical: "/retro" },
};

export default function RetroHubPage() {
  const games = getGamesByCategory("retro");

  return (
    <div className="mx-auto max-w-5xl px-4 pb-16 pt-8 sm:px-6">
      <div className="mb-6">
        <h1 className="text-3xl font-extrabold text-ink-900 sm:text-4xl">추억의 놀이터</h1>
        <p className="mt-2 text-lg text-ink-700">
          익숙하고 정겨운 추억의 보드게임을 로그인 없이 바로 즐겨보세요.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {games.map((game) => (
          <GameCard key={game.id} game={game} />
        ))}
      </div>
    </div>
  );
}
