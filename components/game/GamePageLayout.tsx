import type { ReactNode } from "react";
import GameHeader from "@/components/game/GameHeader";

export default function GamePageLayout({
  title,
  description,
  instructions,
  children,
  maxWidth = "max-w-3xl",
}: {
  title: string;
  description: string;
  instructions: string[];
  children: ReactNode;
  maxWidth?: string;
}) {
  return (
    <div className={`mx-auto ${maxWidth} px-4 py-8 sm:px-6`}>
      <GameHeader title={title} description={description} />
      <div className="grid gap-8 lg:grid-cols-[1fr_17rem]">
        <div>{children}</div>
        <aside>
          <div className="rounded-2xl border border-sand bg-white p-5 lg:sticky lg:top-6">
            <h2 className="text-lg font-bold text-ink-900">게임 방법</h2>
            <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-sm text-ink-700">
              {instructions.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ol>
          </div>
        </aside>
      </div>
    </div>
  );
}
