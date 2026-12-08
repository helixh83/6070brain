import type { ReactElement } from "react";

export interface SceneFeature {
  id: string;
  x: number; // 0~100 (%)
  y: number; // 0~100 (%)
  r: number; // 클릭 판정 반경(%)
  label: string;
}

export type SceneId = "yard" | "park" | "living";

export const SCENE_IDS: SceneId[] = ["yard", "park", "living"];

/**
 * 두뇌청춘에서 직접 제작한 벡터 일러스트 3종.
 * 각 요소의 위치(x, y)는 실제 이미지 크기와 무관하게 0~100% 기준으로 고정되어 있어
 * 좌/우 이미지에서 같은 자리에 항상 같은 요소가 나타난다. differentIds 에 포함된
 * 요소만 색상/형태가 달라진다.
 */
export const SCENE_FEATURES: Record<SceneId, SceneFeature[]> = {
  yard: [
    { id: "sun", x: 14, y: 16, r: 10, label: "해" },
    { id: "cloud", x: 78, y: 14, r: 9, label: "구름" },
    { id: "roof", x: 50, y: 34, r: 11, label: "지붕" },
    { id: "door", x: 50, y: 64, r: 7, label: "문" },
    { id: "tree", x: 18, y: 62, r: 11, label: "나무" },
    { id: "bird", x: 86, y: 32, r: 6, label: "새" },
  ],
  park: [
    { id: "sun", x: 86, y: 14, r: 9, label: "해" },
    { id: "kite", x: 20, y: 16, r: 9, label: "연" },
    { id: "tree", x: 16, y: 58, r: 12, label: "나무" },
    { id: "bench", x: 52, y: 68, r: 11, label: "벤치" },
    { id: "dog", x: 78, y: 78, r: 8, label: "강아지" },
    { id: "flower", x: 35, y: 86, r: 6, label: "꽃" },
  ],
  living: [
    { id: "window", x: 78, y: 26, r: 11, label: "창문" },
    { id: "lamp", x: 18, y: 28, r: 8, label: "스탠드" },
    { id: "frame", x: 48, y: 22, r: 8, label: "액자" },
    { id: "plant", x: 16, y: 66, r: 10, label: "화분" },
    { id: "clock", x: 50, y: 50, r: 7, label: "시계" },
    { id: "cat", x: 78, y: 72, r: 8, label: "고양이" },
  ],
};

function YardScene({ differentIds }: { differentIds: Set<string> }) {
  const isDiff = (id: string) => differentIds.has(id);
  return (
    <>
      <rect x="0" y="0" width="100" height="78" fill="#dff1f7" />
      <rect x="0" y="78" width="100" height="22" fill="#e3f0d6" />

      <circle cx="14" cy="16" r="8" fill={isDiff("sun") ? "#ef8a3d" : "#f7c948"} />

      {isDiff("cloud") ? (
        <ellipse cx="78" cy="15" rx="7" ry="4" fill="#ffffff" opacity="0.9" />
      ) : (
        <g>
          <ellipse cx="74" cy="14" rx="7" ry="4.5" fill="#ffffff" />
          <ellipse cx="83" cy="15" rx="5.5" ry="3.5" fill="#ffffff" />
        </g>
      )}

      {!isDiff("bird") && (
        <path
          d="M 82 32 Q 86 28 90 32 Q 86 30 82 32"
          fill="none"
          stroke="#4a3f32"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      )}

      <rect x="17" y="63" width="3" height="14" fill="#8a5a33" />
      <circle cx="18.5" cy="58" r="10" fill={isDiff("tree") ? "#4d7836" : "#7fb158"} />
      {isDiff("tree") && <circle cx="22" cy="55" r="1.6" fill="#c76c7f" />}

      <rect x="34" y="50" width="32" height="26" fill="#fff7e8" stroke="#d8c6a8" strokeWidth="0.6" />
      <polygon points="30,50 70,50 50,30" fill={isDiff("roof") ? "#5a9cb7" : "#c76c7f"} />
      <rect x="44" y="62" width="12" height="14" fill={isDiff("door") ? "#6fa24f" : "#8a5a33"} />
      <rect x="38" y="55" width="6" height="6" fill="#bfe1ea" stroke="#8a5a33" strokeWidth="0.5" />
      <rect x="56" y="55" width="6" height="6" fill="#bfe1ea" stroke="#8a5a33" strokeWidth="0.5" />

      <circle cx="10" cy="90" r="2" fill="#fde7ea" />
      <circle cx="90" cy="92" r="2" fill="#fde7ea" />
    </>
  );
}

function ParkScene({ differentIds }: { differentIds: Set<string> }) {
  const isDiff = (id: string) => differentIds.has(id);
  return (
    <>
      <rect x="0" y="0" width="100" height="72" fill="#e4f1f6" />
      <rect x="0" y="72" width="100" height="28" fill="#dcefcb" />

      <circle cx="86" cy="14" r="7" fill={isDiff("sun") ? "#ef8a3d" : "#f7c948"} />

      {/* 연 */}
      {!isDiff("kite") ? (
        <g>
          <polygon points="20,10 26,18 20,26 14,18" fill="#d98a9a" />
          <path d="M 20 26 Q 22 34 18 42" fill="none" stroke="#6f6252" strokeWidth="0.8" />
        </g>
      ) : (
        <polygon points="20,12 25,18 20,24 15,18" fill="#5a9cb7" />
      )}

      <rect x="15" y="60" width="3" height="16" fill="#8a5a33" />
      <circle cx="16.5" cy="54" r="12" fill={isDiff("tree") ? "#8bb96a" : "#6fa24f"} />

      {/* 벤치 */}
      <rect
        x="42"
        y="64"
        width="20"
        height="4"
        fill={isDiff("bench") ? "#c76c7f" : "#8a5a33"}
      />
      <rect x="44" y="68" width="2.5" height="8" fill="#6f6252" />
      <rect x="57" y="68" width="2.5" height="8" fill="#6f6252" />

      {/* 강아지 */}
      {!isDiff("dog") ? (
        <ellipse cx="78" cy="78" rx="8" ry="5" fill="#e8c39a" />
      ) : (
        <ellipse cx="78" cy="78" rx="8" ry="5" fill="#8a5a33" />
      )}

      <circle cx="35" cy="86" r="2.4" fill={isDiff("flower") ? "#c76c7f" : "#5a9cb7"} />
      <circle cx="65" cy="90" r="2" fill="#f7c948" />
    </>
  );
}

function LivingScene({ differentIds }: { differentIds: Set<string> }) {
  const isDiff = (id: string) => differentIds.has(id);
  return (
    <>
      <rect x="0" y="0" width="100" height="100" fill="#fdf6ec" />
      <rect x="0" y="80" width="100" height="20" fill="#e8c39a" opacity="0.5" />

      {/* 창문 */}
      <rect x="68" y="14" width="20" height="24" fill="#bfe1ea" stroke="#8a5a33" strokeWidth="1" />
      <line x1="78" y1="14" x2="78" y2="38" stroke="#8a5a33" strokeWidth="0.8" />
      {isDiff("window") && <rect x="68" y="14" width="20" height="24" fill="#f7c948" opacity="0.4" />}

      {/* 스탠드 */}
      <rect x="17" y="30" width="2" height="18" fill="#6f6252" />
      <polygon
        points="12,22 24,22 21,30 15,30"
        fill={isDiff("lamp") ? "#ef8a3d" : "#f7c948"}
      />

      {/* 액자 */}
      <rect
        x="40"
        y="14"
        width="16"
        height="12"
        fill="#fff7e8"
        stroke={isDiff("frame") ? "#c76c7f" : "#8a5a33"}
        strokeWidth="1.5"
      />

      {/* 화분 */}
      <polygon points="12,66 20,66 19,76 13,76" fill="#c76c7f" />
      <circle cx="16" cy="60" r="7" fill={isDiff("plant") ? "#4d7836" : "#8bb96a"} />

      {/* 시계 */}
      <circle cx="50" cy="50" r="7" fill="#fff7e8" stroke="#8a5a33" strokeWidth="1" />
      {!isDiff("clock") ? (
        <line x1="50" y1="50" x2="50" y2="45" stroke="#2c241c" strokeWidth="1" />
      ) : (
        <line x1="50" y1="50" x2="54" y2="50" stroke="#2c241c" strokeWidth="1" />
      )}

      {/* 고양이 */}
      <ellipse cx="78" cy="74" rx="8" ry="5" fill={isDiff("cat") ? "#6f6252" : "#a89a87"} />
      <polygon points="73,70 75,65 77,70" fill={isDiff("cat") ? "#6f6252" : "#a89a87"} />
    </>
  );
}

const SCENE_RENDERERS: Record<
  SceneId,
  (props: { differentIds: Set<string> }) => ReactElement
> = {
  yard: YardScene,
  park: ParkScene,
  living: LivingScene,
};

export default function SceneIllustration({
  scene,
  differentIds,
  className = "",
}: {
  scene: SceneId;
  differentIds: Set<string>;
  className?: string;
}) {
  const Renderer = SCENE_RENDERERS[scene];
  return (
    <svg viewBox="0 0 100 100" className={className} role="img" aria-label="두뇌청춘 일러스트">
      <Renderer differentIds={differentIds} />
    </svg>
  );
}
