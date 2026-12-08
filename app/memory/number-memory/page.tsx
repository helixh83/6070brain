import type { Metadata } from "next";
import GamePageLayout from "@/components/game/GamePageLayout";
import NumberMemoryGame from "./NumberMemoryGame";

export const metadata: Metadata = {
  title: "무료 숫자 기억하기 | 오늘의 기억력 게임",
  description:
    "화면에 나타난 숫자를 순서대로 기억했다가 입력하는 무료 기억력 게임입니다. 로그인 없이 바로 즐길 수 있습니다.",
  openGraph: {
    title: "무료 숫자 기억하기 | 오늘의 기억력 게임",
    description: "화면에 나타난 숫자를 순서대로 기억했다가 입력하는 무료 기억력 게임입니다. 로그인 없이 바로 즐길 수 있습니다.",
    url: "/memory/number-memory",
  },
  alternates: { canonical: "/memory/number-memory" },
};

export default function Page() {
  return (
    <GamePageLayout
      title="숫자 순서 기억하기"
      description="화면에 나타난 숫자를 기억한 후 순서대로 입력해보세요."
      instructions={[
        "게임 시작 버튼을 누르면 6자리 숫자부터 시작합니다.",
        "화면에 나타나는 숫자들을 순서대로 기억합니다.",
        "숫자가 사라지면 본 순서대로 숫자 버튼을 눌러 입력합니다.",
        "맞히면 자릿수가 하나씩 늘어나며 더 어려워집니다.",
        "같은 자릿수에서 두 번 모두 틀리면 게임이 끝나고, 도달한 자릿수가 기록됩니다.",
      ]}
    >
      <NumberMemoryGame />
    </GamePageLayout>
  );
}
