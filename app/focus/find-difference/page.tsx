import type { Metadata } from "next";
import GameHeader from "@/components/game/GameHeader";
import FindDifferenceGame from "./FindDifferenceGame";

export const metadata: Metadata = {
  title: "무료 다른 그림 찾기 | 오늘의 집중력 게임",
  description:
    "두 그림을 비교하고 다른 부분을 찾아보세요. 로그인 없이 무료로 즐길 수 있는 시니어 두뇌활동 게임입니다.",
  openGraph: {
    title: "무료 다른 그림 찾기 | 오늘의 집중력 게임",
    description: "두 그림을 비교하고 다른 부분을 찾아보세요. 로그인 없이 무료로 즐길 수 있는 시니어 두뇌활동 게임입니다.",
    url: "/focus/find-difference",
  },
  alternates: { canonical: "/focus/find-difference" },
};

export default function Page() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <GameHeader title="다른 그림 찾기" description="두 그림에서 서로 다른 부분을 찾아보세요." />
      <FindDifferenceGame />

      <section className="mt-10 border-t border-sand pt-6 text-ink-700">
        <h2 className="text-xl font-bold text-ink-900">게임 방법</h2>
        <ol className="mt-2 list-decimal space-y-1 pl-5">
          <li>난이도를 선택하고 게임을 시작합니다.</li>
          <li>왼쪽과 오른쪽 그림을 비교합니다.</li>
          <li>오른쪽 그림에서 다른 부분을 찾아 눌러보세요.</li>
          <li>모든 차이점을 찾으면 게임이 끝납니다.</li>
        </ol>
      </section>
    </div>
  );
}
