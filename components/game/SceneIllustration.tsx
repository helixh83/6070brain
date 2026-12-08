import type { ReactElement } from "react";

export interface SceneFeature {
  id: string;
  x: number; // 0~100 (%)
  y: number; // 0~100 (%)
  r: number; // 클릭 판정 반경(%)
  label: string;
}

export type SceneId = "yard" | "alley" | "room";

export const SCENE_IDS: SceneId[] = ["yard", "alley", "room"];

/**
 * 6070세대가 어릴 적 실제로 보고 겪은 구체적인 물건과 장면을 직접 그린 SVG 일러스트 3종.
 * 특정 사진이나 작품을 베낀 것이 아니라 흔했던 생활 소품(장독, 재봉틀, 흑백 텔레비전 등)의
 * 일반적인 형태를 새로 그린 것이라 저작권 문제가 없다.
 * 각 요소의 위치(x, y)는 실제 이미지 크기와 무관하게 0~100% 기준으로 고정되어 있어
 * 좌/우 이미지에서 같은 자리에 항상 같은 요소가 나타난다. differentIds 에 포함된
 * 요소만 색상/형태가 달라진다.
 */
export const SCENE_FEATURES: Record<SceneId, SceneFeature[]> = {
  yard: [
    { id: "roof", x: 50, y: 32, r: 12, label: "초가지붕 집" },
    { id: "well", x: 82, y: 64, r: 11, label: "우물" },
    { id: "jars", x: 18, y: 70, r: 10, label: "장독" },
    { id: "laundry", x: 50, y: 14, r: 9, label: "빨랫줄" },
    { id: "persimmon", x: 14, y: 42, r: 10, label: "감나무" },
    { id: "chick", x: 86, y: 90, r: 6, label: "병아리" },
  ],
  alley: [
    { id: "pole", x: 12, y: 46, r: 9, label: "전봇대" },
    { id: "shop", x: 48, y: 30, r: 12, label: "구멍가게" },
    { id: "kite", x: 84, y: 16, r: 9, label: "방패연" },
    { id: "jumprope", x: 60, y: 66, r: 12, label: "고무줄놀이" },
    { id: "marbles", x: 80, y: 86, r: 6, label: "구슬" },
    { id: "ddakji", x: 28, y: 88, r: 7, label: "딱지" },
  ],
  room: [
    { id: "clock", x: 50, y: 18, r: 8, label: "괘종시계" },
    { id: "tv", x: 80, y: 32, r: 11, label: "흑백 텔레비전" },
    { id: "phone", x: 18, y: 36, r: 9, label: "다이얼 전화기" },
    { id: "sewing", x: 50, y: 68, r: 12, label: "재봉틀" },
    { id: "brazier", x: 18, y: 80, r: 9, label: "연탄 화로" },
    { id: "wardrobe", x: 86, y: 72, r: 11, label: "장롱" },
  ],
};

function YardScene({ differentIds }: { differentIds: Set<string> }) {
  const isDiff = (id: string) => differentIds.has(id);
  return (
    <>
      <rect x="0" y="0" width="100" height="72" fill="#dff1f7" />
      <rect x="0" y="72" width="100" height="28" fill="#e3d6b0" />

      {/* 빨랫줄 */}
      <line x1="30" y1="12" x2="70" y2="12" stroke="#8a7a60" strokeWidth="0.6" />
      <rect x="32" y="12" width="7" height="9" fill={isDiff("laundry") ? "#c76c7f" : "#eef3f6"} />
      <rect x="47" y="12" width="6" height="8" fill="#eef3f6" />
      <rect x="60" y="12" width="7" height="9" fill="#5a9cb7" />

      {/* 감나무 */}
      <rect x="13" y="42" width="2.5" height="18" fill="#6f5436" />
      <circle cx="14.2" cy="38" r="9" fill="#5a8a3c" />
      <circle cx="11" cy="37" r="1.6" fill={isDiff("persimmon") ? "#8bb96a" : "#ef8a3d"} />
      <circle cx="17" cy="40" r="1.6" fill={isDiff("persimmon") ? "#8bb96a" : "#ef8a3d"} />
      <circle cx="13" cy="42" r="1.6" fill={isDiff("persimmon") ? "#8bb96a" : "#ef8a3d"} />

      {/* 초가지붕 집 */}
      <rect x="34" y="48" width="32" height="24" fill="#fff7e8" stroke="#d8c6a8" strokeWidth="0.6" />
      <path
        d="M 28 48 Q 50 26 72 48 Z"
        fill={isDiff("roof") ? "#c9b27a" : "#b99a52"}
      />
      <path d="M 28 48 Q 50 26 72 48" fill="none" stroke="#8a7238" strokeWidth="0.6" />
      <rect x="44" y="60" width="12" height="12" fill="#8a5a33" />
      <rect x="38" y="54" width="6" height="6" fill="#bfe1ea" stroke="#8a5a33" strokeWidth="0.5" />

      {/* 우물 */}
      <rect x="76" y="54" width="2" height="10" fill="#6f5436" />
      <rect x="88" y="54" width="2" height="10" fill="#6f5436" />
      <polygon points="74,54 90,54 82,46" fill={isDiff("well") ? "#5a9cb7" : "#8a5a33"} />
      <ellipse cx="82" cy="64" rx="9" ry="4" fill="#9a9284" stroke="#6f6252" strokeWidth="0.6" />

      {/* 장독 (옹기) */}
      <ellipse cx="14" cy="72" rx="4.5" ry="6" fill={isDiff("jars") ? "#8a5a33" : "#6f4a2b"} />
      <ellipse cx="21" cy="74" rx="5.5" ry="7" fill={isDiff("jars") ? "#8a5a33" : "#6f4a2b"} />
      <ellipse cx="14" cy="67" rx="3.2" ry="1" fill="#4a3220" />
      <ellipse cx="21" cy="68" rx="4" ry="1.1" fill="#4a3220" />

      {/* 병아리 */}
      <ellipse cx="86" cy="90" rx="3.2" ry="2.6" fill={isDiff("chick") ? "#d98a2b" : "#f7d348"} />
      <polygon points="88.6,90 91,90.8 88.6,91.6" fill="#e8762b" />
    </>
  );
}

function AlleyScene({ differentIds }: { differentIds: Set<string> }) {
  const isDiff = (id: string) => differentIds.has(id);
  return (
    <>
      <rect x="0" y="0" width="100" height="70" fill="#e4eef2" />
      <rect x="0" y="70" width="100" height="30" fill="#cfc6b4" />

      {/* 방패연 */}
      {!isDiff("kite") ? (
        <g>
          <polygon points="84,8 90,16 84,24 78,16" fill="#d98a9a" />
          <path d="M 84 24 Q 86 32 82 40" fill="none" stroke="#6f6252" strokeWidth="0.8" />
        </g>
      ) : (
        <polygon points="84,10 89,16 84,22 79,16" fill="#5a9cb7" />
      )}

      {/* 전봇대 */}
      <rect x="11" y="24" width="2" height="46" fill="#5c5244" />
      <rect x="6" y="24" width="12" height="2" fill="#5c5244" />
      <line x1="7" y1="25" x2="60" y2="30" stroke="#5c5244" strokeWidth="0.4" />
      <line x1="7" y1="26" x2="60" y2="34" stroke="#5c5244" strokeWidth="0.4" />
      {isDiff("pole") && <rect x="8" y="40" width="7" height="6" fill="#c76c7f" />}

      {/* 구멍가게 */}
      <rect x="34" y="34" width="28" height="22" fill="#fff7e8" stroke="#8a5a33" strokeWidth="0.8" />
      <rect x="30" y="26" width="36" height="8" fill={isDiff("shop") ? "#5a9cb7" : "#c76c7f"} />
      <rect x="38" y="42" width="8" height="14" fill="#8a5a33" />
      <rect x="50" y="40" width="10" height="7" fill="#bfe1ea" stroke="#8a5a33" strokeWidth="0.5" />

      {/* 고무줄놀이 */}
      <circle cx="54" cy="58" r="3" fill="#e8c39a" />
      <line x1="54" y1="61" x2="54" y2="70" stroke="#2c6e9e" strokeWidth="1.2" />
      <circle cx="66" cy="58" r="3" fill="#e8c39a" />
      <line x1="66" y1="61" x2="66" y2="70" stroke="#2c6e9e" strokeWidth="1.2" />
      <line
        x1="54"
        y1="66"
        x2="66"
        y2="66"
        stroke={isDiff("jumprope") ? "#c76c7f" : "#2c241c"}
        strokeWidth="0.8"
      />

      {/* 구슬 */}
      <circle cx="78" cy="86" r="2" fill={isDiff("marbles") ? "#8bb96a" : "#5a9cb7"} />
      <circle cx="83" cy="88" r="2" fill="#f7c948" />
      <circle cx="81" cy="83" r="1.6" fill="#c76c7f" />

      {/* 딱지 */}
      <polygon
        points="28,86 34,90 28,94 22,90"
        fill={isDiff("ddakji") ? "#2c6e9e" : "#ef8a3d"}
        stroke="#2c241c"
        strokeWidth="0.5"
      />
    </>
  );
}

function RoomScene({ differentIds }: { differentIds: Set<string> }) {
  const isDiff = (id: string) => differentIds.has(id);
  return (
    <>
      <rect x="0" y="0" width="100" height="100" fill="#f3e6c9" />
      <rect x="0" y="86" width="100" height="14" fill="#d9a441" opacity="0.7" />

      {/* 괘종시계 */}
      <rect x="44" y="10" width="12" height="16" rx="1.5" fill="#6f4a2b" />
      <circle cx="50" cy="18" r="5" fill="#fff7e8" stroke="#2c241c" strokeWidth="0.6" />
      {!isDiff("clock") ? (
        <line x1="50" y1="18" x2="50" y2="14" stroke="#2c241c" strokeWidth="1" />
      ) : (
        <line x1="50" y1="18" x2="54" y2="18" stroke="#2c241c" strokeWidth="1" />
      )}

      {/* 흑백 텔레비전 */}
      <polygon points="74,16 78,10 82,16" fill="none" stroke="#2c241c" strokeWidth="0.8" />
      <rect x="68" y="16" width="24" height="20" rx="1.5" fill="#3a3a3a" />
      <rect
        x="71"
        y="19"
        width="18"
        height="14"
        fill={isDiff("tv") ? "#7fa6bd" : "#c9d6dc"}
      />
      <rect x="68" y="36" width="24" height="4" fill="#2c241c" />

      {/* 다이얼 전화기 */}
      <rect x="14" y="36" width="16" height="9" rx="1" fill={isDiff("phone") ? "#8a5a33" : "#2c241c"} />
      <circle cx="22" cy="40.5" r="4" fill="#fff7e8" />
      <path d="M 14 36 Q 22 28 30 36" fill="none" stroke="#2c241c" strokeWidth="1.4" />

      {/* 재봉틀 */}
      <rect x="34" y="70" width="32" height="2.5" fill="#6f4a2b" />
      <path
        d="M 38 70 Q 38 58 50 58 Q 56 58 56 64 L 56 70 Z"
        fill={isDiff("sewing") ? "#4a4a4a" : "#1f1f1f"}
      />
      <circle cx="52" cy="62" r="2.6" fill="#c9a441" />

      {/* 연탄 화로 */}
      <rect x="14" y="78" width="12" height="10" fill="#4a4a4a" />
      <circle cx="17" cy="80" r="1" fill={isDiff("brazier") ? "#f2a33d" : "#e8502b"} />
      <circle cx="20" cy="79.5" r="1" fill={isDiff("brazier") ? "#f2a33d" : "#e8502b"} />
      <circle cx="23" cy="80" r="1" fill={isDiff("brazier") ? "#f2a33d" : "#e8502b"} />

      {/* 장롱 */}
      <rect x="76" y="58" width="20" height="26" fill="#8a5a33" stroke="#5c3a1f" strokeWidth="0.6" />
      <line x1="86" y1="58" x2="86" y2="84" stroke="#5c3a1f" strokeWidth="0.6" />
      <circle cx="83" cy="70" r="0.8" fill={isDiff("wardrobe") ? "#f7c948" : "#2c241c"} />
      <circle cx="89" cy="70" r="0.8" fill={isDiff("wardrobe") ? "#f7c948" : "#2c241c"} />
    </>
  );
}

const SCENE_RENDERERS: Record<
  SceneId,
  (props: { differentIds: Set<string> }) => ReactElement
> = {
  yard: YardScene,
  alley: AlleyScene,
  room: RoomScene,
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
