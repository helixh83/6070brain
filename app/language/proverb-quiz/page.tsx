import type { Metadata } from "next";
import GamePageLayout from "@/components/game/GamePageLayout";
import ProverbQuizGame from "./ProverbQuizGame";

export const metadata: Metadata = {
  title: "무료 속담 퀴즈 | 오늘의 언어력 게임",
  description: "익숙한 속담의 빈칸을 채워보는 무료 언어력 게임입니다. 로그인 없이 바로 즐길 수 있습니다.",
  openGraph: {
    title: "무료 속담 퀴즈 | 오늘의 언어력 게임",
    description: "익숙한 속담의 빈칸을 채워보는 무료 언어력 게임입니다. 로그인 없이 바로 즐길 수 있습니다.",
    url: "/language/proverb-quiz",
  },
  alternates: { canonical: "/language/proverb-quiz" },
};

export default function Page() {
  return (
    <GamePageLayout
      title="속담 완성하기"
      description="익숙한 속담의 빈칸을 선택지에서 골라 완성해보세요."
      instructions={[
        "난이도를 선택하고 게임을 시작합니다.",
        "빈칸에 들어갈 말을 선택지에서 고릅니다.",
        "정답과 간단한 해설을 확인하고 다음 문제로 넘어갑니다.",
      ]}
    >
      <ProverbQuizGame />
    </GamePageLayout>
  );
}
