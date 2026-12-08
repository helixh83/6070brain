import type { Metadata } from "next";
import GamePageLayout from "@/components/game/GamePageLayout";
import JanggiGame from "./JanggiGame";

export const metadata: Metadata = {
  title: "무료 장기 게임 | 컴퓨터와 즐기는 장기 한판",
  description: "로그인 없이 무료로 즐기는 장기 게임. 컴퓨터를 상대로 궁을 지키며 승부를 겨뤄보세요.",
  openGraph: {
    title: "무료 장기 게임 | 컴퓨터와 즐기는 장기 한판",
    description: "로그인 없이 무료로 즐기는 장기 게임. 컴퓨터를 상대로 궁을 지키며 승부를 겨뤄보세요.",
    url: "/retro/janggi",
  },
  alternates: { canonical: "/retro/janggi" },
};

export default function Page() {
  return (
    <GamePageLayout
      title="장기 한판"
      description="컴퓨터를 상대로 궁을 지키며 승부를 겨뤄보세요."
      maxWidth="max-w-5xl"
      instructions={[
        "난이도를 선택하고 게임을 시작합니다. 당신은 항상 파란 말로 먼저 둡니다.",
        "내 말을 눌러 선택하면 이동할 수 있는 칸에 초록색 표시가 나타납니다.",
        "표시된 칸을 눌러 말을 옮기면 컴퓨터가 이어서 빨간 말을 움직입니다.",
        "상대가 더 이상 움직일 수 있는 말이 없게 만들면 승리합니다.",
        "실수했을 때는 무르기를 눌러 최근 두 수(나와 컴퓨터)를 되돌릴 수 있습니다.",
        "더 두고 싶지 않으면 기권하기로 바로 끝낼 수 있습니다.",
      ]}
    >
      <JanggiGame />
    </GamePageLayout>
  );
}
