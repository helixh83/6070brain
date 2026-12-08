import type { ReactNode } from "react";

/**
 * 오목 돌·장기 말처럼 둥근 말을 "두께가 있는 원통을 비스듬히 내려다본" 느낌으로 그린다.
 * 같은 원을 아래쪽에 깔아 옆면(둘레)처럼 보이게 하고, 그 위에 윗면(그라데이션 얼굴)을 겹친다.
 * box-shadow를 여러 겹 쌓는 방식은 원이 비스듬히 늘어나 달걀처럼 보이므로 쓰지 않는다.
 */
export default function Disc3D({
  className,
  faceBackground,
  faceBoxShadow,
  edgeColor,
  depth = 6,
  tilt = 3,
  faceClassName,
  children,
}: {
  className?: string;
  faceBackground: string;
  faceBoxShadow?: string;
  edgeColor: string;
  depth?: number;
  tilt?: number;
  faceClassName?: string;
  children?: ReactNode;
}) {
  return (
    <span className={`relative block ${className ?? ""}`}>
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-full"
        style={{
          background: edgeColor,
          transform: `translate(${tilt}px, ${depth}px)`,
          boxShadow: `${tilt + 2}px ${depth + 4}px 8px rgba(0,0,0,0.4)`,
        }}
      />
      <span
        className={`absolute inset-0 flex items-center justify-center rounded-full ${faceClassName ?? ""}`}
        style={{ background: faceBackground, boxShadow: faceBoxShadow }}
      >
        {children}
      </span>
    </span>
  );
}
