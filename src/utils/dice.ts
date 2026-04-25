import type { DieFace } from '../types/common';

export function rollDie(): DieFace {
  return (Math.floor(Math.random() * 6) + 1) as DieFace;
}

export function rollDice(count: number): DieFace[] {
  return Array.from({ length: count }, rollDie);
}
