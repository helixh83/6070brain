import type { Metadata } from "next";
import GamePageLayout from "@/components/game/GamePageLayout";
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
    <GamePageLayout
      title="다른 그림 찾기"
      description="두 그림에서 서로 다른 부분을 찾아보세요."
      maxWidth="max-w-4xl"
      instructions={[
        "난이도를 선택하고 게임을 시작합니다.",
        "왼쪽과 오른쪽 그림을 비교합니다.",
        "오른쪽 그림에서 다른 부분을 찾아 눌러보세요.",
        "모든 차이점을 찾으면 게임이 끝납니다.",
      ]}
    >
      <FindDifferenceGame />
    </GamePageLayout>
  );
}
