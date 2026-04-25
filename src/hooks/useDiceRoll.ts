import { useState, useCallback, useRef } from 'react';
import type { DieFace } from '../types/common';
import { rollDie } from '../utils/dice';

export interface DiceRollState {
  values: DieFace[];
  rolling: boolean[];
  held: boolean[];
}

const ROLL_DURATION = 400;

export function useDiceRoll(count: number, initialValue?: DieFace[]) {
  const [values, setValues] = useState<DieFace[]>(
    () => initialValue ?? Array.from({ length: count }, rollDie)
  );
  const [rolling, setRolling] = useState<boolean[]>(() => Array(count).fill(false));
  const [held, setHeld] = useState<boolean[]>(() => Array(count).fill(false));
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const roll = useCallback((indicesToRoll?: number[]) => {
    const toRoll = indicesToRoll ?? Array.from({ length: count }, (_, i) => i);
    const filtered = toRoll.filter(i => !held[i]);

    if (filtered.length === 0) return;

    // Generate new values now (hidden during animation)
    const newValues = [...values];
    for (const i of filtered) newValues[i] = rollDie();

    setRolling(prev => {
      const next = [...prev];
      filtered.forEach(i => { next[i] = true; });
      return next;
    });

    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setValues(newValues);
      setRolling(prev => {
        const next = [...prev];
        filtered.forEach(i => { next[i] = false; });
        return next;
      });
    }, ROLL_DURATION);
  }, [count, values, held]);

  const toggleHeld = useCallback((index: number) => {
    setHeld(prev => {
      const next = [...prev];
      next[index] = !next[index];
      return next;
    });
  }, []);

  const resetHeld = useCallback(() => {
    setHeld(Array(count).fill(false));
  }, [count]);

  const reset = useCallback((newCount?: number) => {
    const n = newCount ?? count;
    setValues(Array.from({ length: n }, rollDie));
    setRolling(Array(n).fill(false));
    setHeld(Array(n).fill(false));
  }, [count]);

  const isAnyRolling = rolling.some(Boolean);

  return { values, rolling, held, roll, toggleHeld, resetHeld, reset, isAnyRolling };
}
