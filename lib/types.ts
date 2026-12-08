export type Difficulty = "easy" | "normal" | "hard";

export type GameCategory =
  | "memory"
  | "focus"
  | "language"
  | "calculation"
  | "retro";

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
}

export type GameStatus = "READY" | "PLAYING" | "RESULT";
