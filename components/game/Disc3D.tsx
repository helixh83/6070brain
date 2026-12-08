import type { CSSProperties, ReactNode } from "react";

/** 평평한 한 면이 위/아래로 오는 육각기둥 윗면 모양(좌우가 뾰족한 육각형). */
const HEX_CLIP_PATH = "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)";

/**
 * 오목 돌·장기 말처럼 작은 말을 "두께가 있는 기둥을 비스듬히 내려다본" 느낌으로 그린다.
 * 같은 모양을 아래쪽에 깔아 옆면(둘레)처럼 보이게 하고, 그 위에 윗면(그라데이션 얼굴)을 겹친다.
 * box-shadow를 여러 겹 쌓는 방식은 모양이 비스듬히 늘어나 보이므로(원이면 달걀처럼) 쓰지 않는다.
 */
export default function Disc3D({
  className,
  shape = "circle",
  faceBackground,
  faceBoxShadow,
  edgeColor,
  depth = 6,
  tilt = 3,
  faceClassName,
  glow,
  children,
}: {
  className?: string;
  shape?: "circle" | "hex";
  faceBackground: string;
  faceBoxShadow?: string;
  edgeColor: string;
  depth?: number;
  tilt?: number;
  faceClassName?: string;
  /** 마지막 수 등을 표시하는 강조 색. 육각형은 clip-path 때문에 ring 유틸(box-shadow)이 잘려 보여서 drop-shadow 글로우로 대신한다. */
  glow?: string;
  children?: ReactNode;
}) {
  const shapeStyle: CSSProperties = shape === "hex" ? { clipPath: HEX_CLIP_PATH } : {};
  const shapeClassName = shape === "circle" ? "rounded-full" : "";
  const glowFilter = glow ? `drop-shadow(0 0 2px ${glow}) drop-shadow(0 0 3px ${glow})` : undefined;

  return (
    <span className={`relative block ${className ?? ""}`}>
      <span
        aria-hidden="true"
        className={`absolute inset-0 ${shapeClassName}`}
        style={{
          background: edgeColor,
          transform: `translate(${tilt}px, ${depth}px)`,
          ...(shape === "hex"
            ? { ...shapeStyle, filter: `drop-shadow(${tilt + 2}px ${depth + 4}px 5px rgba(0,0,0,0.4))` }
            : { boxShadow: `${tilt + 2}px ${depth + 4}px 8px rgba(0,0,0,0.4)` }),
        }}
      />
      <span
        className={`absolute inset-0 flex items-center justify-center ${shapeClassName} ${faceClassName ?? ""}`}
        style={{ background: faceBackground, boxShadow: faceBoxShadow, filter: glowFilter, ...shapeStyle }}
      >
        {children}
      </span>
    </span>
  );
}
