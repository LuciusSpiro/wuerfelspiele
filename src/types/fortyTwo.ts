import type { DieFace, Player } from './common';

export type FortyTwoPhase =
  | 'playerRolling'
  | 'roundResult'
  | 'gameOver';

export interface FortyTwoState {
  players: Player[];
  phase: FortyTwoPhase;
  currentPlayerIndex: number;
  roundNumber: number;
  totalScores: number[];
  turnScore: number;
  rolledDice: DieFace[];
  heldScoringDice: DieFace[];
  rollsThisTurn: number;
  dreck: boolean;
  targetScore: number;
}
