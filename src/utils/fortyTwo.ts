import type { DieFace } from '../types/common';

export interface ScoringResult {
  scoringDice: DieFace[];
  nonScoringDice: DieFace[];
  score: number;
  isDreck: boolean;
  isFortyTwo: boolean;
}

export function scoreDice(dice: DieFace[]): ScoringResult {
  const counts: Record<number, number> = {};
  for (const d of dice) counts[d] = (counts[d] ?? 0) + 1;

  const scoringDice: DieFace[] = [];
  const nonScoringDice: DieFace[] = [];
  let score = 0;

  // Check for four 2s (42 special)
  const isFortyTwo = (counts[2] ?? 0) >= 4;
  if (isFortyTwo) {
    const fours = dice.filter(d => d === 2).slice(0, 4);
    fours.forEach(() => scoringDice.push(2 as DieFace));
    score += 420;
    dice.forEach(d => { if (d !== 2 || fours.length-- <= 0) nonScoringDice.push(d); });
    // recompute without consuming extra non-2 dice
    return finalizeScoring(dice, counts, score, isFortyTwo);
  }

  return finalizeScoring(dice, counts, 0, false);
}

function finalizeScoring(dice: DieFace[], counts: Record<number, number>, baseScore: number, isFortyTwo: boolean): ScoringResult {
  const remaining = [...dice];
  const scoringDice: DieFace[] = [];
  const nonScoringDice: DieFace[] = [];
  let score = baseScore;

  // Three-of-a-kind for each face
  for (const face of [1, 2, 3, 4, 5, 6] as DieFace[]) {
    if ((counts[face] ?? 0) >= 3) {
      if (face === 1) score += 1000;
      else if (isFortyTwo && face === 2) { score += 420; }
      else score += face * 100;
      let used = 0;
      for (let i = remaining.length - 1; i >= 0; i--) {
        if (remaining[i] === face && used < 3) {
          scoringDice.push(face);
          remaining.splice(i, 1);
          used++;
        }
      }
    }
  }

  // Singles: 1s and 5s from remaining
  for (let i = remaining.length - 1; i >= 0; i--) {
    const d = remaining[i];
    if (d === 1) {
      score += 100;
      scoringDice.push(d);
      remaining.splice(i, 1);
    } else if (d === 5) {
      score += 50;
      scoringDice.push(d);
      remaining.splice(i, 1);
    }
  }

  nonScoringDice.push(...remaining);
  const isDreck = scoringDice.length === 0;

  return { scoringDice, nonScoringDice, score, isDreck, isFortyTwo };
}

export const TARGET_SCORE = 5000;
