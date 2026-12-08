export interface SceneFeature {
  id: string;
  x: number; // 0~100 (%)
  y: number; // 0~100 (%)
  r: number; // 클릭 판정 반경(%)
  label: string;
}

/**
 * 두뇌청춘에서 직접 제작한 벡터 일러스트 "따뜻한 우리집 앞마당" 장면.
 * 각 요소의 위치(x, y)는 실제 이미지 크기와 무관하게 0~100% 기준으로 고정되어 있어
 * 좌/우 이미지에서 같은 자리에 항상 같은 요소가 나타난다. differentIds 에 포함된
 * 요소만 색상/형태가 달라진다.
 */
export const SCENE_FEATURES: SceneFeature[] = [
  { id: "sun", x: 14, y: 16, r: 10, label: "해" },
  { id: "cloud", x: 78, y: 14, r: 9, label: "구름" },
  { id: "roof", x: 50, y: 34, r: 11, label: "지붕" },
  { id: "door", x: 50, y: 64, r: 7, label: "문" },
  { id: "tree", x: 18, y: 62, r: 11, label: "나무" },
  { id: "bird", x: 86, y: 32, r: 6, label: "새" },
];

export default function SceneIllustration({
  differentIds,
  className = "",
}: {
  differentIds: Set<string>;
  className?: string;
}) {
  const isDiff = (id: string) => differentIds.has(id);

  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      role="img"
      aria-label="두뇌청춘 앞마당 그림"
    >
      {/* 하늘과 땅 */}
      <rect x="0" y="0" width="100" height="78" fill="#dff1f7" />
      <rect x="0" y="78" width="100" height="22" fill="#e3f0d6" />

      {/* 해 */}
      <circle cx="14" cy="16" r="8" fill={isDiff("sun") ? "#ef8a3d" : "#f7c948"} />

      {/* 구름 */}
      {isDiff("cloud") ? (
        <ellipse cx="78" cy="15" rx="7" ry="4" fill="#ffffff" opacity="0.9" />
      ) : (
        <g>
          <ellipse cx="74" cy="14" rx="7" ry="4.5" fill="#ffffff" />
          <ellipse cx="83" cy="15" rx="5.5" ry="3.5" fill="#ffffff" />
        </g>
      )}

      {/* 새 */}
      {!isDiff("bird") && (
        <path
          d="M 82 32 Q 86 28 90 32 Q 86 30 82 32"
          fill="none"
          stroke="#4a3f32"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      )}

      {/* 나무 */}
      <rect x="17" y="63" width="3" height="14" fill="#8a5a33" />
      <circle cx="18.5" cy="58" r="10" fill={isDiff("tree") ? "#4d7836" : "#7fb158"} />
      {isDiff("tree") && <circle cx="22" cy="55" r="1.6" fill="#c76c7f" />}

      {/* 집 */}
      <rect x="34" y="50" width="32" height="26" fill="#fff7e8" stroke="#d8c6a8" strokeWidth="0.6" />
      <polygon
        points="30,50 70,50 50,30"
        fill={isDiff("roof") ? "#5a9cb7" : "#c76c7f"}
      />
      <rect
        x="44"
        y="62"
        width="12"
        height="14"
        fill={isDiff("door") ? "#6fa24f" : "#8a5a33"}
      />
      <rect x="38" y="55" width="6" height="6" fill="#bfe1ea" stroke="#8a5a33" strokeWidth="0.5" />
      <rect x="56" y="55" width="6" height="6" fill="#bfe1ea" stroke="#8a5a33" strokeWidth="0.5" />

      {/* 잔디 디테일 */}
      <circle cx="10" cy="90" r="2" fill="#fde7ea" />
      <circle cx="90" cy="92" r="2" fill="#fde7ea" />
    </svg>
  );
}
