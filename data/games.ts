import type { GameCategory, GameMeta } from "@/lib/types";

export const CATEGORY_LABELS: Record<GameCategory, string> = {
  memory: "기억력",
  focus: "집중력",
  language: "언어력",
  retro: "추억의 놀이터",
};

export const CATEGORY_COLORS: Record<GameCategory, { bg: string; text: string; ring: string }> = {
  memory: { bg: "bg-brand-100", text: "text-brand-700", ring: "ring-brand-300" },
  focus: { bg: "bg-sky-100", text: "text-sky-500", ring: "ring-sky-400" },
  language: { bg: "bg-leaf-100", text: "text-leaf-700", ring: "ring-leaf-400" },
  retro: { bg: "bg-sand", text: "text-ink-700", ring: "ring-ink-300" },
};

export const GAMES: GameMeta[] = [
  {
    id: "number-memory",
    title: "숫자 순서 기억하기",
    shortDescription: "화면에 나온 숫자를 순서대로 기억해보세요.",
    longDescription:
      "짧은 시간 동안 보여주는 숫자들을 기억했다가 순서대로 입력하는 기억력 게임입니다.",
    category: "memory",
    categoryLabel: CATEGORY_LABELS.memory,
    href: "/memory/number-memory",
    emoji: "🔢",
    seoKeyword: "숫자 기억하기",
  },
  {
    id: "card-match",
    title: "카드 짝 맞추기",
    shortDescription: "같은 그림 카드 두 장을 찾아 짝을 맞춰보세요.",
    longDescription:
      "뒤집힌 카드 중 같은 그림이 그려진 두 장을 찾아내는 기억력 게임입니다.",
    category: "memory",
    categoryLabel: CATEGORY_LABELS.memory,
    href: "/memory/card-match",
    emoji: "🃏",
    seoKeyword: "카드 짝 맞추기",
    recordType: "time",
  },
  {
    id: "find-difference",
    title: "다른 그림 찾기",
    shortDescription: "두 그림을 비교하며 다른 부분을 찾아보세요.",
    longDescription:
      "비슷해 보이는 두 그림에서 서로 다른 부분을 찾아내는 집중력 게임입니다.",
    category: "focus",
    categoryLabel: CATEGORY_LABELS.focus,
    href: "/focus/find-difference",
    emoji: "🔍",
    seoKeyword: "다른 그림 찾기",
    recordType: "time",
  },
  {
    id: "different-letter",
    title: "다른 글자 찾기",
    shortDescription: "비슷한 글자들 사이에서 다른 글자를 찾아보세요.",
    longDescription:
      "같은 글자들 사이에 숨어 있는 다른 글자 하나를 찾아내는 집중력 게임입니다.",
    category: "focus",
    categoryLabel: CATEGORY_LABELS.focus,
    href: "/focus/different-letter",
    emoji: "🔎",
    seoKeyword: "다른 글자 찾기",
    recordType: "time",
  },
  {
    id: "proverb-quiz",
    title: "속담 완성하기",
    shortDescription: "익숙한 속담의 빈칸을 채워보세요.",
    longDescription: "우리에게 익숙한 속담의 빈칸을 선택지에서 골라 완성하는 언어력 게임입니다.",
    category: "language",
    categoryLabel: CATEGORY_LABELS.language,
    href: "/language/proverb-quiz",
    emoji: "📜",
    seoKeyword: "속담 퀴즈",
  },
  {
    id: "initial-quiz",
    title: "초성 퀴즈",
    shortDescription: "초성과 힌트를 보고 정답 단어를 맞혀보세요.",
    longDescription: "제시된 초성과 힌트를 보고 알맞은 단어를 떠올리는 언어력 게임입니다.",
    category: "language",
    categoryLabel: CATEGORY_LABELS.language,
    href: "/language/initial-quiz",
    emoji: "💡",
    seoKeyword: "초성 퀴즈",
  },
  {
    id: "mahjong",
    title: "오늘의 마작",
    shortDescription: "같은 그림의 패 두 개를 찾아 모두 제거해보세요.",
    longDescription:
      "혼자서 부담 없이 즐기는 1인용 마작 솔리테어입니다. 스스로 기록을 단축하는 재미를 느껴보세요.",
    category: "retro",
    categoryLabel: CATEGORY_LABELS.retro,
    href: "/retro/mahjong",
    emoji: "🀄",
    seoKeyword: "마작 게임",
    recordType: "time",
  },
  {
    id: "omok",
    title: "오목 한판",
    shortDescription: "컴퓨터를 상대로 다섯 개의 돌을 먼저 이어보세요.",
    longDescription:
      "가로, 세로, 대각선 중 한 방향으로 같은 색 돌 5개를 먼저 이으면 이기는 추억의 오목 게임입니다.",
    category: "retro",
    categoryLabel: CATEGORY_LABELS.retro,
    href: "/retro/omok",
    emoji: "⚫",
    seoKeyword: "오목 게임",
  },
  {
    id: "janggi",
    title: "장기 한판",
    shortDescription: "컴퓨터를 상대로 궁을 지키며 승부를 겨뤄보세요.",
    longDescription:
      "차, 포, 마, 상 등 다양한 말을 움직여 상대의 궁을 꼼짝 못하게 만들면 이기는 추억의 장기 게임입니다.",
    category: "retro",
    categoryLabel: CATEGORY_LABELS.retro,
    href: "/retro/janggi",
    emoji: "🧩",
    seoKeyword: "장기 게임",
  },
];

export function getGameById(id: string): GameMeta | undefined {
  return GAMES.find((g) => g.id === id);
}

export function getGamesByCategory(category: GameCategory): GameMeta[] {
  return GAMES.filter((g) => g.category === category);
}
