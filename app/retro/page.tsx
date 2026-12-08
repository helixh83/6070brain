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

const COMING_SOON = [
  { title: "오목 한판", description: "컴퓨터 또는 가족과 함께 즐기는 오목", emoji: "⚫" },
  { title: "장기 한판", description: "추억의 한국 장기를 웹에서 즐겨보세요", emoji: "🧩" },
];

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
        {COMING_SOON.map((item) => (
          <div
            key={item.title}
            className="flex min-h-[9.5rem] flex-col justify-between rounded-2xl border border-dashed border-ink-300 bg-sand/60 p-5"
          >
            <div className="flex items-start justify-between gap-2">
              <span aria-hidden="true" className="text-3xl opacity-60">
                {item.emoji}
              </span>
              <span className="rounded-full bg-white/70 px-3 py-1 text-sm font-semibold text-ink-500">
                준비중
              </span>
            </div>
            <div>
              <h3 className="mt-3 text-xl font-bold text-ink-500">{item.title}</h3>
              <p className="mt-1 text-base text-ink-500">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
