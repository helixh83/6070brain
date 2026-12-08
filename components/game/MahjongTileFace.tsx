import type { CSSProperties } from "react";
import { getTileFace } from "@/lib/games/mahjong/tileFaces";

/** 3x3 격자 위의 표준 점 배치 좌표. 원/조 패의 숫자(1~9)를 전통 도안처럼 배치한다. */
const GRID: Record<string, [number, number]> = {
  tl: [25, 25],
  tm: [50, 25],
  tr: [75, 25],
  ml: [25, 50],
  mm: [50, 50],
  mr: [75, 50],
  bl: [25, 75],
  bm: [50, 75],
  br: [75, 75],
};

const DOT_LAYOUTS: Record<number, (keyof typeof GRID)[]> = {
  1: ["mm"],
  2: ["tl", "br"],
  3: ["tl", "mm", "br"],
  4: ["tl", "tr", "bl", "br"],
  5: ["tl", "tr", "bl", "br", "mm"],
  6: ["tl", "tr", "ml", "mr", "bl", "br"],
  7: ["tl", "tr", "ml", "mr", "bl", "br", "mm"],
  8: ["tl", "tm", "tr", "ml", "mr", "bl", "bm", "br"],
  9: ["tl", "tm", "tr", "ml", "mm", "mr", "bl", "bm", "br"],
};

function SuitGlyphs({ count, color, shape }: { count: number; color: string; shape: "circle" | "bar" }) {
  const points = DOT_LAYOUTS[count] ?? DOT_LAYOUTS[9];
  return (
    <>
      {points.map((key) => {
        const [x, y] = GRID[key];
        return shape === "circle" ? (
          <circle key={key} cx={x} cy={y} r={8} fill={color} />
        ) : (
          <rect key={key} x={x - 4} y={y - 11} width={8} height={22} rx={3} fill={color} />
        );
      })}
    </>
  );
}

export default function MahjongTileFace({
  faceId,
  className,
  style,
}: {
  faceId: string;
  className?: string;
  style?: CSSProperties;
}) {
  const face = getTileFace(faceId);
  return (
    <svg viewBox="0 0 100 100" className={className} style={style} role="img" aria-hidden="true">
      <rect x="2" y="2" width="96" height="96" rx="10" fill="#fffaf0" stroke="#d6cdbb" strokeWidth="3" />

      {face.suit === "circle" && <SuitGlyphs count={face.value ?? 1} color={face.color} shape="circle" />}
      {face.suit === "bamboo" && <SuitGlyphs count={face.value ?? 1} color={face.color} shape="bar" />}

      {face.suit === "character" && (
        <>
          <text x="50" y="44" textAnchor="middle" fontSize="34" fontWeight="700" fill={face.color}>
            {face.hanja}
          </text>
          <text x="50" y="80" textAnchor="middle" fontSize="26" fontWeight="700" fill="#1f2937">
            萬
          </text>
        </>
      )}

      {(face.suit === "wind" || face.suit === "dragon") && face.hanja && (
        <text x="50" y="66" textAnchor="middle" fontSize="48" fontWeight="700" fill={face.color}>
          {face.hanja}
        </text>
      )}

      {face.suit === "dragon" && !face.hanja && (
        <rect x="22" y="22" width="56" height="56" rx="8" fill="none" stroke={face.color} strokeWidth="5" />
      )}
    </svg>
  );
}
