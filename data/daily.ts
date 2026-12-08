import { GAMES } from "./games";
import { dateSeed } from "@/lib/date";
import type { GameMeta } from "@/lib/types";

/**
 * 날짜를 시드로 사용해 "오늘의 추천 게임 3개"를 결정적으로 고른다.
 * 같은 날짜에는 항상 같은 추천이 나오고, 날짜별로 별도의 검색용 URL은 생성하지 않는다.
 */
export function getDailyRecommendations(dateKey: string, count = 3): GameMeta[] {
  const seed = dateSeed(dateKey);
  const pool = [...GAMES];
  const result: GameMeta[] = [];
  let s = seed || 1;

  // 간단한 선형 합동 생성기(LCG)로 결정적 셔플
  const next = () => {
    s = (s * 1103515245 + 12345) >>> 0;
    return s;
  };

  while (pool.length > 0 && result.length < count) {
    const idx = next() % pool.length;
    result.push(pool[idx]);
    pool.splice(idx, 1);
  }
  return result;
}
