import type { Metadata } from "next";
import GamePageLayout from "@/components/game/GamePageLayout";
import DifferentLetterGame from "./DifferentLetterGame";

export const metadata: Metadata = {
  title: "무료 다른 글자 찾기 | 오늘의 집중력 게임",
  description:
    "비슷한 글자들 사이에서 다른 글자 하나를 찾는 무료 집중력 게임입니다. 로그인 없이 바로 즐길 수 있습니다.",
  openGraph: {
    title: "무료 다른 글자 찾기 | 오늘의 집중력 게임",
    description: "비슷한 글자들 사이에서 다른 글자 하나를 찾는 무료 집중력 게임입니다. 로그인 없이 바로 즐길 수 있습니다.",
    url: "/focus/different-letter",
  },
  alternates: { canonical: "/focus/different-letter" },
};

export default function Page() {
  return (
    <GamePageLayout
      title="다른 글자 찾기"
      description="비슷한 글자들 사이에서 다른 글자를 찾아보세요."
      instructions={[
        "난이도를 선택하고 게임을 시작합니다.",
        "화면에 가득한 글자들을 살펴봅니다.",
        "다른 글자 하나를 찾아 눌러보세요.",
        "시간제한은 없으니 천천히 찾아보셔도 괜찮습니다.",
      ]}
    >
      <DifferentLetterGame />
    </GamePageLayout>
  );
}
