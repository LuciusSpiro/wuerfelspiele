import type { DieFace } from '../types/common';
import type { MaexchenHand } from '../types/maexchen';

export function rankHand(d1: DieFace, d2: DieFace): number {
  const hi = Math.max(d1, d2) as DieFace;
  const lo = Math.min(d1, d2) as DieFace;
  if (hi === 2 && lo === 1) return 1000; // Mäxchen
  if (hi === lo) return 100 + hi * 10;   // Doubles: 66=160 … 11=110
  return hi * 10 + lo;                   // Sequences: 65=65 … 31=31
}

function handLabel(d1: DieFace, d2: DieFace): string {
  const hi = Math.max(d1, d2) as DieFace;
  const lo = Math.min(d1, d2) as DieFace;
  if (hi === 2 && lo === 1) return 'Mäxchen';
  if (hi === lo) return `Doppel-${hi}`;
  return `${hi}-${lo}`;
}

export function makeHand(d1: DieFace, d2: DieFace): MaexchenHand {
  return { d1, d2, value: rankHand(d1, d2), label: handLabel(d1, d2) };
}

function allHands(): MaexchenHand[] {
  const seen = new Set<string>();
  const hands: MaexchenHand[] = [];
  for (let a = 1; a <= 6; a++) {
    for (let b = 1; b <= 6; b++) {
      const hi = Math.max(a, b);
      const lo = Math.min(a, b);
      const key = `${hi}-${lo}`;
      if (!seen.has(key)) {
        seen.add(key);
        hands.push(makeHand(hi as DieFace, lo as DieFace));
      }
    }
  }
  return hands.sort((a, b) => b.value - a.value);
}

export const ALL_HANDS: MaexchenHand[] = allHands();

export function validClaims(previousValue: number | null): MaexchenHand[] {
  if (previousValue === null) return ALL_HANDS;
  return ALL_HANDS.filter(h => h.value > previousValue);
}

export function isMaexchen(hand: MaexchenHand): boolean {
  return hand.value === 1000;
}
