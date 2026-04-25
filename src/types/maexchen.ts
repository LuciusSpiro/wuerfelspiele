import type { DieFace, Player } from './common';

export type MaexchenPlayerPhase = 'rolling' | 'rolled' | 'announcing' | 'announced';

export type MaexchenGamePhase =
  | 'firstTurn'
  | 'playerTurn'
  | 'challenge'
  | 'resolving'
  | 'roundEnd'
  | 'gameOver';

export interface MaexchenHand {
  d1: DieFace;
  d2: DieFace;
  value: number;
  label: string;
}

export interface MaexchenState {
  players: Player[];
  currentPlayerIndex: number;
  previousPlayerIndex: number | null;
  gamePhase: MaexchenGamePhase;
  playerPhase: MaexchenPlayerPhase;
  actualDice: [DieFace, DieFace] | null;
  previousClaim: MaexchenHand | null;
  currentClaim: MaexchenHand | null;
  loserIndex: number | null;
  roundNumber: number;
  revealReason: 'doubt' | null;
}
