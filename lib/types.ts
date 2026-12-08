export type Difficulty = "easy" | "normal" | "hard";

export type GameCategory = "memory" | "focus" | "language" | "retro";

export interface GameMeta {
  id: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  category: GameCategory;
  categoryLabel: string;
  href: string;
  emoji: string;
  seoKeyword: string;
  /** 기록 화면에 "점수" 대신 "시간"으로 보여줄 게임인지. 점수가 항상 고정값이고
   *  실제로는 얼마나 빨리 끝냈는지가 중요한 게임(예: 다른 그림 찾기)에 사용한다.
   *  생략하면 "score"로 취급한다. */
  recordType?: "score" | "time";
}

export interface ActivityRecord {
  gameId: string;
  playedAt: string; // YYYY-MM-DD (local)
  score: number;
  maxScore: number;
  difficulty: Difficulty;
  duration: number; // seconds
  success: boolean;
}

export interface StreakInfo {
  current: number;
  lastPlayedAt: string | null;
}

export interface RecordStore {
  version: number;
  activities: ActivityRecord[];
  streak: StreakInfo;
  bestScores: Record<string, number>;
  /** 게임별, 난이도별 최고 기록(가장 짧은 시간, 초). recordType이 "time"인 게임에서 사용한다. */
  bestTimes: Record<string, Partial<Record<Difficulty, number>>>;
}

export type GameStatus = "READY" | "PLAYING" | "RESULT";
