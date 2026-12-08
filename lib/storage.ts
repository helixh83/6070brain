import type { ActivityRecord, Difficulty, RecordStore } from "./types";
import { daysBetween, todayKey } from "./date";

const STORAGE_KEY = "brainlife.record.v1";
const CURRENT_VERSION = 1;
const MAX_ACTIVITIES = 60; // 최근 기록만 보관해 저장 용량이 커지지 않도록 함

function emptyStore(): RecordStore {
  return {
    version: CURRENT_VERSION,
    activities: [],
    streak: { current: 0, lastPlayedAt: null },
    bestScores: {},
    bestTimes: {},
  };
}

/** LocalStorage를 사용할 수 없는 환경(프라이버시 모드, 차단 등)에서도 게임 실행을 막지 않는다. */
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

export function loadRecordStore(): RecordStore {
  if (!isStorageAvailable()) return emptyStore();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyStore();
    const parsed = JSON.parse(raw) as RecordStore;
    if (!parsed || typeof parsed !== "object" || !Array.isArray(parsed.activities)) {
      return emptyStore();
    }
    return {
      version: CURRENT_VERSION,
      activities: parsed.activities ?? [],
      streak: parsed.streak ?? { current: 0, lastPlayedAt: null },
      bestScores: parsed.bestScores ?? {},
      bestTimes: parsed.bestTimes ?? {},
    };
  } catch {
    return emptyStore();
  }
}

function saveRecordStore(store: RecordStore): void {
  if (!isStorageAvailable()) return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch {
    // 저장 실패(용량 초과 등)해도 조용히 무시 — 게임 진행에는 영향 없음
  }
}

function nextStreak(store: RecordStore, playedAt: string): { current: number; lastPlayedAt: string } {
  const { streak } = store;
  if (!streak.lastPlayedAt) {
    return { current: 1, lastPlayedAt: playedAt };
  }
  if (streak.lastPlayedAt === playedAt) {
    // 오늘 이미 기록이 있음 — streak 값 유지
    return { current: Math.max(streak.current, 1), lastPlayedAt: playedAt };
  }
  const diff = daysBetween(streak.lastPlayedAt, playedAt);
  if (diff === 1) {
    return { current: streak.current + 1, lastPlayedAt: playedAt };
  }
  return { current: 1, lastPlayedAt: playedAt };
}

/**
 * 게임 결과를 저장한다. 같은 게임을 같은 날 여러 번 플레이해도 활동 기록은 모두 쌓이지만,
 * 호출하는 쪽(useGameRecord)에서 한 게임 세션당 한 번만 호출하도록 하여 중복 저장을 막는다.
 */
export function saveActivity(record: Omit<ActivityRecord, "playedAt"> & { playedAt?: string }): RecordStore {
  const store = loadRecordStore();
  const playedAt = record.playedAt ?? todayKey();
  const activity: ActivityRecord = { ...record, playedAt };

  const activities = [activity, ...store.activities].slice(0, MAX_ACTIVITIES);

  const bestScores = { ...store.bestScores };
  const prevBest = bestScores[activity.gameId] ?? 0;
  if (activity.score > prevBest) {
    bestScores[activity.gameId] = activity.score;
  }

  const bestTimes = { ...store.bestTimes };
  if (activity.success) {
    const gameBestTimes = { ...bestTimes[activity.gameId] };
    const prevBestTime = gameBestTimes[activity.difficulty];
    if (prevBestTime === undefined || activity.duration < prevBestTime) {
      gameBestTimes[activity.difficulty] = activity.duration;
      bestTimes[activity.gameId] = gameBestTimes;
    }
  }

  const streak = nextStreak(store, playedAt);

  const next: RecordStore = {
    version: CURRENT_VERSION,
    activities,
    streak,
    bestScores,
    bestTimes,
  };
  saveRecordStore(next);
  return next;
}

export function getTodayActivities(store: RecordStore, dateKey: string = todayKey()): ActivityRecord[] {
  return store.activities.filter((a) => a.playedAt === dateKey);
}

export function getRecentActivities(store: RecordStore, days: string[]): ActivityRecord[] {
  const set = new Set(days);
  return store.activities.filter((a) => set.has(a.playedAt));
}

export function getBestScore(store: RecordStore, gameId: string): number {
  return store.bestScores[gameId] ?? 0;
}

/**
 * 시간으로 기록하는 게임(recordType: "time")의 최고 기록(가장 짧은 시간, 초)을 구한다.
 * difficulty를 주면 같은 난이도 안에서의 최고 기록을, 생략하면 모든 난이도를 통틀어 가장
 * 빨랐던 기록을 돌려준다(기록 화면의 전체 요약 등 난이도 구분이 필요 없는 곳에서 사용).
 */
export function getBestTime(store: RecordStore, gameId: string, difficulty?: Difficulty): number | null {
  const gameBestTimes = store.bestTimes[gameId];
  if (!gameBestTimes) return null;
  if (difficulty) return gameBestTimes[difficulty] ?? null;
  const values = Object.values(gameBestTimes).filter((v): v is number => v !== undefined);
  if (values.length === 0) return null;
  return Math.min(...values);
}
