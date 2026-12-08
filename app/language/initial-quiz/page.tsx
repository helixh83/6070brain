import type { Metadata } from "next";
import GamePageLayout from "@/components/game/GamePageLayout";
import InitialQuizGame from "./InitialQuizGame";

export const metadata: Metadata = {
  title: "무료 초성 퀴즈 | 오늘의 언어력 게임",
  description: "초성과 힌트를 보고 정답 단어를 맞혀보는 무료 언어력 게임입니다. 로그인 없이 바로 즐길 수 있습니다.",
  openGraph: {
    title: "무료 초성 퀴즈 | 오늘의 언어력 게임",
    description: "초성과 힌트를 보고 정답 단어를 맞혀보는 무료 언어력 게임입니다. 로그인 없이 바로 즐길 수 있습니다.",
    url: "/language/initial-quiz",
  },
  alternates: { canonical: "/language/initial-quiz" },
};

export default function Page() {
  return (
    <GamePageLayout
      title="초성 퀴즈"
      description="초성과 힌트를 보고 알맞은 단어를 맞혀보세요."
      instructions={[
        "난이도를 선택하고 게임을 시작합니다.",
        "초성과 힌트를 보고 정답 단어를 입력합니다.",
        "띄어쓰기 차이는 허용되니 편하게 입력하세요.",
      ]}
    >
      <InitialQuizGame />
    </GamePageLayout>
  );
}
