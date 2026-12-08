export type AttractionId = "eiffel" | "statue" | "greatwall";

export const ATTRACTION_IDS: AttractionId[] = ["eiffel", "statue", "greatwall"];

export interface AttractionMeta {
  id: AttractionId;
  title: string;
  src: string;
  credit: string;
}

/**
 * 위키미디어 커먼즈의 라이선스가 명확한 실사 사진. 각 사진의 저작자 표기는
 * 라이선스(CC BY-SA 등) 조건에 따라 게임 화면 하단에 함께 표시한다.
 */
export const ATTRACTION_META: Record<AttractionId, AttractionMeta> = {
  eiffel: {
    id: "eiffel",
    title: "에펠탑 (프랑스 파리)",
    src: "/images/find-difference/eiffel.jpg",
    credit: "사진: Benh Lieu Song, Wikimedia Commons (CC BY-SA 3.0)",
  },
  statue: {
    id: "statue",
    title: "자유의 여신상 (미국 뉴욕)",
    src: "/images/find-difference/statue.jpg",
    credit: "사진: Elcobbola, Wikimedia Commons (Public Domain)",
  },
  greatwall: {
    id: "greatwall",
    title: "만리장성 (중국)",
    src: "/images/find-difference/greatwall.jpg",
    credit: "사진: Vincent Ndaku, Wikimedia Commons (CC BY-SA 3.0)",
  },
};

export type OverlayType = "cloud" | "bird" | "balloon" | "flag" | "kite" | "sun";

export interface AttractionFeature {
  id: string;
  type: OverlayType;
  x: number; // 0~100 (%)
  y: number; // 0~100 (%)
  r: number; // 클릭 판정 반경(%)
  label: string;
}

/**
 * 사진 위에 작게 그려 넣는 차이점 표식의 위치. 사진 자체는 건드리지 않고
 * 하늘/여백 영역에 아이콘을 얹는 방식이라 실사 이미지의 저작권을 그대로 지킨다.
 */
export const ATTRACTION_FEATURES: Record<AttractionId, AttractionFeature[]> = {
  eiffel: [
    { id: "balloon", type: "balloon", x: 16, y: 14, r: 8, label: "풍선" },
    { id: "bird", type: "bird", x: 84, y: 10, r: 7, label: "새" },
    { id: "cloud1", type: "cloud", x: 14, y: 42, r: 9, label: "구름" },
    { id: "cloud2", type: "cloud", x: 88, y: 34, r: 9, label: "구름" },
    { id: "kite", type: "kite", x: 60, y: 7, r: 7, label: "연" },
    { id: "flag", type: "flag", x: 30, y: 90, r: 7, label: "깃발" },
  ],
  statue: [
    { id: "bird1", type: "bird", x: 15, y: 8, r: 7, label: "새" },
    { id: "bird2", type: "bird", x: 85, y: 12, r: 7, label: "새" },
    { id: "cloud1", type: "cloud", x: 12, y: 48, r: 9, label: "구름" },
    { id: "cloud2", type: "cloud", x: 88, y: 42, r: 9, label: "구름" },
    { id: "balloon", type: "balloon", x: 72, y: 20, r: 8, label: "풍선" },
    { id: "flag", type: "flag", x: 28, y: 88, r: 7, label: "깃발" },
  ],
  greatwall: [
    { id: "sun", type: "sun", x: 15, y: 9, r: 8, label: "해" },
    { id: "bird", type: "bird", x: 85, y: 11, r: 7, label: "새" },
    { id: "cloud", type: "cloud", x: 50, y: 8, r: 9, label: "구름" },
    { id: "balloon", type: "balloon", x: 76, y: 22, r: 8, label: "풍선" },
    { id: "kite", type: "kite", x: 20, y: 22, r: 7, label: "연" },
    { id: "flag", type: "flag", x: 83, y: 46, r: 6, label: "깃발" },
  ],
};
