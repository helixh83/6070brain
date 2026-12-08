"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { loadRecordStore, saveActivity, getBestScore, getBestTime } from "@/lib/storage";
import type { ActivityRecord, Difficulty, RecordStore } from "@/lib/types";

export interface RecordResultOutcome {
  /** 이번 플레이로 점수 최고 기록을 새로 세웠는지 (recordType이 "score"인 게임에서 사용) */
  isNewBestScore: boolean;
  /** 이번 플레이로 같은 난이도 안에서 시간 최고 기록을 새로 세웠는지 (recordType이 "time"인 게임에서 사용) */
  isNewBestTime: boolean;
  /** 같은 난이도로 처음 성공한 플레이인지 (최고 기록과 비교할 이전 기록이 없던 경우) */
  isFirstBestTime: boolean;
  /** 저장 후 기준 최고 점수 */
  bestScore: number;
  /** 저장 후 기준, 같은 난이도의 최고 기록(초). 아직 없으면 null */
  bestTime: number | null;
}

/**
 * 게임 컴포넌트에서 기록 저장/조회를 담당하는 훅.
 * LocalStorage 접근은 클라이언트에서만 이루어지며, 저장에 실패해도 게임 진행에는 영향이 없다.
 */
export function useGameRecord(gameId: string) {
  const [store, setStore] = useState<RecordStore | null>(null);
  const savedRef = useRef(false);

  // LocalStorage는 서버에는 없으므로 마운트 후 클라이언트에서만 불러온다.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setStore(loadRecordStore());
  }, []);

  const bestScore = store ? getBestScore(store, gameId) : 0;

  const recordResult = useCallback(
    (params: {
      score: number;
      maxScore: number;
      difficulty: Difficulty;
      duration: number;
      success: boolean;
    }): RecordResultOutcome => {
      // 같은 게임 세션에서 중복 저장되지 않도록 함. 이미 저장했다면 현재 저장된 최고
      // 기록만 돌려주고 "새 기록"으로는 취급하지 않는다.
      if (savedRef.current) {
        const current = loadRecordStore();
        return {
          isNewBestScore: false,
          isNewBestTime: false,
          isFirstBestTime: false,
          bestScore: getBestScore(current, gameId),
          bestTime: getBestTime(current, gameId, params.difficulty),
        };
      }
      savedRef.current = true;

      const prevStore = loadRecordStore();
      const prevBestScore = getBestScore(prevStore, gameId);
      const prevBestTime = getBestTime(prevStore, gameId, params.difficulty);

      const next = saveActivity({
        gameId,
        score: params.score,
        maxScore: params.maxScore,
        difficulty: params.difficulty,
        duration: params.duration,
        success: params.success,
      } as Omit<ActivityRecord, "playedAt">);
      setStore(next);

      const isNewBestScore = params.success && params.score > prevBestScore;
      const isFirstBestTime = params.success && prevBestTime === null;
      const isNewBestTime = params.success && prevBestTime !== null && params.duration < prevBestTime;

      return {
        isNewBestScore,
        isNewBestTime,
        isFirstBestTime,
        bestScore: getBestScore(next, gameId),
        bestTime: getBestTime(next, gameId, params.difficulty),
      };
    },
    [gameId]
  );

  const resetSaved = useCallback(() => {
    savedRef.current = false;
  }, []);

  return { bestScore, recordResult, resetSaved };
}
