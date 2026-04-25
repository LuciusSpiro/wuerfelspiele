import { useState, useCallback } from 'react';
import type { HandoffPhase } from '../types/common';

interface UsePassAndPlayOptions {
  playerCount: number;
  initialPlayerIndex?: number;
  onHandoffComplete: (fromIndex: number, toIndex: number) => void;
}

export function usePassAndPlay({
  playerCount,
  initialPlayerIndex = 0,
  onHandoffComplete,
}: UsePassAndPlayOptions) {
  const [phase, setPhase] = useState<HandoffPhase>('active');
  const [currentIndex, setCurrentIndex] = useState(initialPlayerIndex);
  const [nextIndex, setNextIndex] = useState((initialPlayerIndex + 1) % playerCount);

  const initiateHandoff = useCallback(() => {
    const next = (currentIndex + 1) % playerCount;
    setNextIndex(next);
    setPhase('covering');
  }, [currentIndex, playerCount]);

  const onCoveringDone = useCallback(() => {
    setPhase('revealing');
  }, []);

  const confirmReveal = useCallback(() => {
    setPhase('revealing');
  }, []);

  const onRevealingDone = useCallback(() => {
    const from = currentIndex;
    const to = nextIndex;
    setCurrentIndex(to);
    setNextIndex((to + 1) % playerCount);
    onHandoffComplete(from, to);
    setPhase('active');
  }, [currentIndex, nextIndex, playerCount, onHandoffComplete]);

  const resetToPlayer = useCallback((index: number) => {
    setCurrentIndex(index);
    setNextIndex((index + 1) % playerCount);
    setPhase('active');
  }, [playerCount]);

  return {
    phase,
    currentPlayerIndex: currentIndex,
    nextPlayerIndex: nextIndex,
    initiateHandoff,
    onCoveringDone,
    confirmReveal,
    onRevealingDone,
    resetToPlayer,
  };
}
