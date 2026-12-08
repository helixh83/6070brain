"use client";

import { useCallback, useEffect, useState } from "react";
import { loadRecordStore, saveActivity, getBestScore } from "@/lib/storage";
import type { ActivityRecord, Difficulty, RecordStore } from "@/lib/types";

/**
 * 게임 컴포넌트에서 기록 저장/조회를 담당하는 훅.
 * LocalStorage 접근은 클라이언트에서만 이루어지며, 저장에 실패해도 게임 진행에는 영향이 없다.
 */
export function useGameRecord(gameId: string) {
  const [store, setStore] = useState<RecordStore | null>(null);
  const [, setSaved] = useState(false);

  // LocalStorage는 서버에는 없으므로 마운트 후 클라이언트에서만 불러온다.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setStore(loadRecordStore());
  }, []);

  const bestScore = store ? getBestScore(store, gameId) : 0;

  const recordResult = useCallback(
    (params: { score: number; maxScore: number; difficulty: Difficulty; duration: number; success: boolean }) => {
      // 같은 게임 세션에서 중복 저장되지 않도록 함
      setSaved((already) => {
        if (already) return already;
        const next = saveActivity({
          gameId,
          score: params.score,
          maxScore: params.maxScore,
          difficulty: params.difficulty,
          duration: params.duration,
          success: params.success,
        } as Omit<ActivityRecord, "playedAt">);
        setStore(next);
        return true;
      });
    },
    [gameId]
  );

  const resetSaved = useCallback(() => setSaved(false), []);

  return { bestScore, recordResult, resetSaved };
}
