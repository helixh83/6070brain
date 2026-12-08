import type { Difficulty } from "@/lib/types";

const STORAGE_KEY = "brainlife.mahjong.besttime.v1";

type BestTimes = Partial<Record<Difficulty, number>>;

function isStorageAvailable(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const testKey = "__brainlife_test__";
    window.localStorage.setItem(testKey, "1");
    window.localStorage.removeItem(testKey);
    return true;
  } catch {
    return false;
  }
}

export function loadBestTimes(): BestTimes {
  if (!isStorageAvailable()) return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as BestTimes;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

/** 이번 기록이 이전 최고기록(가장 짧은 시간)보다 빠르면 저장하고 결과를 반환한다. */
export function saveBestTimeIfBetter(
  difficulty: Difficulty,
  seconds: number
): { prevBest: number | null; isNewBest: boolean; best: number } {
  const times = loadBestTimes();
  const prevBest = times[difficulty] ?? null;
  const isNewBest = prevBest === null || seconds < prevBest;
  const best = isNewBest ? seconds : prevBest;

  if (isNewBest && isStorageAvailable()) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...times, [difficulty]: seconds }));
    } catch {
      // 저장 실패해도 게임 진행에는 영향 없음
    }
  }

  return { prevBest, isNewBest, best };
}
