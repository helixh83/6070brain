import type { CSSProperties } from "react";
import { getTileFace } from "@/lib/games/mahjong/tileFaces";

/** 3x3 격자 위의 표준 점 배치 좌표(세로로 긴 패 모양에 맞춘 좌표). */
const GRID: Record<string, [number, number]> = {
  tl: [25, 34],
  tm: [50, 34],
  tr: [75, 34],
  ml: [25, 70],
  mm: [50, 70],
  mr: [75, 70],
  bl: [25, 106],
  bm: [50, 106],
  br: [75, 106],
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

/** 전통 마작 패는 원 하나에도 빨강·파랑·초록이 섞여 들어가 화려하다 — 자리마다 색을 바꿔 그 느낌을 낸다. */
const CIRCLE_PALETTE = ["#dc2626", "#1d4ed8", "#15803d", "#ea580c"];
const BAMBOO_PALETTE = ["#15803d", "#dc2626", "#1d4ed8"];

function SuitGlyphs({ count, shape }: { count: number; shape: "circle" | "bar" }) {
  const points = DOT_LAYOUTS[count] ?? DOT_LAYOUTS[9];
  const palette = shape === "circle" ? CIRCLE_PALETTE : BAMBOO_PALETTE;
  return (
    <>
      {points.map((key, i) => {
        const [x, y] = GRID[key];
        const color = palette[i % palette.length];
        return shape === "circle" ? (
          <g key={key}>
            <circle cx={x} cy={y} r={9.5} fill={color} stroke="#1f2937" strokeWidth="1" strokeOpacity="0.25" />
            <circle cx={x - 2.5} cy={y - 2.5} r={2.6} fill="#ffffff" opacity="0.55" />
          </g>
        ) : (
          <rect
            key={key}
            x={x - 4.5}
            y={y - 15}
            width={9}
            height={30}
            rx={3.5}
            fill={color}
            stroke="#1f2937"
            strokeWidth="0.75"
            strokeOpacity="0.2"
          />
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
    <svg
      viewBox="0 0 100 140"
      className={`font-brush-hanja ${className ?? ""}`}
      style={style}
      role="img"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`tile-face-${faceId}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="55%" stopColor="#fffaf0" />
          <stop offset="100%" stopColor="#f3ead9" />
        </linearGradient>
      </defs>
      <rect
        x="3"
        y="3"
        width="94"
        height="134"
        rx="14"
        fill={`url(#tile-face-${faceId})`}
        stroke="#e4d9c2"
        strokeWidth="2"
      />

      {face.suit === "circle" && <SuitGlyphs count={face.value ?? 1} shape="circle" />}
      {face.suit === "bamboo" && <SuitGlyphs count={face.value ?? 1} shape="bar" />}

      {face.suit === "character" && (
        <>
          <text x="50" y="62" textAnchor="middle" fontSize="40" fontWeight="400" fill={face.color}>
            {face.hanja}
          </text>
          <text x="50" y="112" textAnchor="middle" fontSize="32" fontWeight="400" fill="#1f2937">
            万
          </text>
        </>
      )}

      {(face.suit === "wind" || face.suit === "dragon") && face.hanja && (
        <text x="50" y="86" textAnchor="middle" fontSize="58" fontWeight="400" fill={face.color}>
          {face.hanja}
        </text>
      )}

      {face.suit === "dragon" && !face.hanja && (
        <rect x="22" y="36" width="56" height="68" rx="10" fill="none" stroke={face.color} strokeWidth="5" />
      )}
    </svg>
  );
}
