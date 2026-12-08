export type TileSuit = "circle" | "bamboo" | "character" | "wind" | "dragon";

export interface TileFace {
  id: string;
  suit: TileSuit;
  value?: number;
  hanja?: string;
  label: string;
  color: string;
}

const HANJA_NUMERALS = ["一", "二", "三", "四", "五", "六", "七", "八", "九"];

function suitFaces(suit: "circle" | "bamboo", labelPrefix: string, color: string): TileFace[] {
  return Array.from({ length: 9 }, (_, i) => {
    const value = i + 1;
    return { id: `${suit}-${value}`, suit, value, label: `${labelPrefix} ${value}`, color };
  });
}

function characterFaces(): TileFace[] {
  return Array.from({ length: 9 }, (_, i) => {
    const value = i + 1;
    return {
      id: `character-${value}`,
      suit: "character" as const,
      value,
      hanja: HANJA_NUMERALS[i],
      label: `만 ${value}`,
      color: "#b91c1c",
    };
  });
}

/** 필기체 폰트(Ma Shan Zheng)의 글리프 범위에 맞춰 東·發은 간체 자형(东·发)으로 표기한다. */
const WIND_FACES: TileFace[] = [
  { id: "wind-east", suit: "wind", hanja: "东", label: "동풍", color: "#1e3a8a" },
  { id: "wind-south", suit: "wind", hanja: "南", label: "남풍", color: "#1e3a8a" },
  { id: "wind-west", suit: "wind", hanja: "西", label: "서풍", color: "#1e3a8a" },
  { id: "wind-north", suit: "wind", hanja: "北", label: "북풍", color: "#1e3a8a" },
];

const DRAGON_FACES: TileFace[] = [
  { id: "dragon-red", suit: "dragon", hanja: "中", label: "홍중", color: "#b91c1c" },
  { id: "dragon-green", suit: "dragon", hanja: "发", label: "청발", color: "#15803d" },
  { id: "dragon-white", suit: "dragon", label: "백판", color: "#1e3a8a" },
];

/**
 * 전통 마작 패 구성(원/조/만수/바람/삼원패)을 그대로 따르는 패 얼굴 34종.
 * 특정 회사의 마작 세트를 베낀 것이 아니라 수백 년간 쓰여온 공용 도안(숫자·원·대나무 모양)을
 * 직접 SVG로 그린 것이라 저작권 문제가 없다.
 */
export const TILE_FACES: TileFace[] = [
  ...suitFaces("circle", "원", "#1d4ed8"),
  ...suitFaces("bamboo", "조", "#15803d"),
  ...characterFaces(),
  ...WIND_FACES,
  ...DRAGON_FACES,
];

export function getTileFace(id: string): TileFace {
  const face = TILE_FACES.find((f) => f.id === id);
  if (!face) throw new Error(`알 수 없는 패 얼굴 id: ${id}`);
  return face;
}
