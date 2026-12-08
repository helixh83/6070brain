import {
  ATTRACTION_FEATURES,
  ATTRACTION_META,
  type AttractionId,
  type OverlayType,
} from "@/lib/games/find-difference/attractions";

const MARK_SHADOW = {
  filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.55)) drop-shadow(0 0 2px rgba(255,255,255,0.75))",
};

function OverlayMark({ type, diff }: { type: OverlayType; diff: boolean }) {
  switch (type) {
    case "cloud":
      return diff ? (
        <ellipse cx="0" cy="0" rx="8" ry="5" fill="#ffffff" />
      ) : (
        <g>
          <ellipse cx="-3" cy="0" rx="7" ry="4.5" fill="#ffffff" />
          <ellipse cx="5" cy="1" rx="5.5" ry="3.5" fill="#ffffff" />
        </g>
      );
    case "bird":
      return diff ? null : (
        <path
          d="M -5 0 Q 0 -4 5 0 Q 0 -2 -5 0"
          fill="none"
          stroke="#2c241c"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
      );
    case "balloon":
      return (
        <g>
          <circle cx="0" cy="-2" r="4.5" fill={diff ? "#5a9cb7" : "#d9455f"} />
          <line x1="0" y1="2.5" x2="0" y2="8" stroke="#6f6252" strokeWidth="0.6" />
        </g>
      );
    case "flag":
      return (
        <g>
          <line x1="0" y1="-6" x2="0" y2="6" stroke="#6f6252" strokeWidth="1" />
          <polygon points="0,-6 7,-3 0,0" fill={diff ? "#2c6e9e" : "#d9455f"} />
        </g>
      );
    case "kite":
      return (
        <g>
          <polygon
            points="0,-6 5,0 0,6 -5,0"
            fill={diff ? "#5a9cb7" : "#d98a9a"}
            stroke="#2c241c"
            strokeWidth="0.4"
          />
          {!diff && <path d="M 0 6 Q 2 10 -1 14" fill="none" stroke="#6f6252" strokeWidth="0.6" />}
        </g>
      );
    case "sun":
      return <circle cx="0" cy="0" r="5" fill={diff ? "#ef8a3d" : "#f7c948"} />;
  }
}

export default function PhotoScene({
  attraction,
  differentIds,
  className = "",
}: {
  attraction: AttractionId;
  differentIds: Set<string>;
  className?: string;
}) {
  const meta = ATTRACTION_META[attraction];
  const features = ATTRACTION_FEATURES[attraction];
  return (
    <div className={`relative aspect-square ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element -- 외부 라이선스 사진이라 next/image 최적화 파이프라인을 타지 않고 원본 그대로 서빙 */}
      <img src={meta.src} alt={meta.title} className="absolute inset-0 h-full w-full object-cover" />
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
        {features.map((f) => (
          <g key={f.id} transform={`translate(${f.x} ${f.y})`} style={MARK_SHADOW}>
            <OverlayMark type={f.type} diff={differentIds.has(f.id)} />
          </g>
        ))}
      </svg>
    </div>
  );
}
