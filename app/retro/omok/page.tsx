import type { Metadata } from "next";
import GamePageLayout from "@/components/game/GamePageLayout";
import OmokGame from "./OmokGame";

export const metadata: Metadata = {
  title: "무료 오목 게임 | 컴퓨터와 즐기는 오목 한판",
  description:
    "로그인 없이 무료로 즐기는 오목 게임. 컴퓨터를 상대로 다섯 개의 돌을 먼저 이어보세요.",
  openGraph: {
    title: "무료 오목 게임 | 컴퓨터와 즐기는 오목 한판",
    description:
      "로그인 없이 무료로 즐기는 오목 게임. 컴퓨터를 상대로 다섯 개의 돌을 먼저 이어보세요.",
    url: "/retro/omok",
  },
  alternates: { canonical: "/retro/omok" },
};

export default function Page() {
  return (
    <GamePageLayout
      title="오목 한판"
      description="컴퓨터를 상대로 다섯 개의 돌을 먼저 이어보세요."
      maxWidth="max-w-5xl"
      instructions={[
        "난이도를 선택하고 게임을 시작합니다. 당신은 항상 검은 돌로 먼저 둡니다.",
        "원하는 칸을 눌러 돌을 놓으면 컴퓨터가 이어서 흰 돌을 놓습니다.",
        "가로, 세로, 대각선 중 한 방향으로 같은 색 돌 5개를 먼저 이으면 승리합니다.",
        "실수했을 때는 무르기를 눌러 최근 두 수(나와 컴퓨터)를 되돌릴 수 있습니다.",
        "더 두고 싶지 않으면 기권하기로 바로 끝낼 수 있습니다.",
      ]}
    >
      <OmokGame />
    </GamePageLayout>
  );
}
