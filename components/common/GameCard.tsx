import Link from "next/link";
import type { GameMeta } from "@/lib/types";
import { CATEGORY_COLORS } from "@/data/games";

export default function GameCard({ game }: { game: GameMeta }) {
  const colors = CATEGORY_COLORS[game.category];
  return (
    <Link
      href={game.href}
      className={`group flex min-h-[9.5rem] flex-col justify-between rounded-2xl border border-black/5 ${colors.bg} p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md`}
    >
      <div className="flex items-start justify-between gap-2">
        <span aria-hidden="true" className="text-3xl">
          {game.emoji}
        </span>
        <span className={`rounded-full bg-white/70 px-3 py-1 text-sm font-semibold ${colors.text}`}>
          {game.categoryLabel}
        </span>
      </div>
      <div>
        <h3 className="mt-3 text-xl font-bold text-ink-900">{game.title}</h3>
        <p className="mt-1 text-base text-ink-700">{game.shortDescription}</p>
      </div>
    </Link>
  );
}
