import type { DieFace, Player } from './common';

export interface PlayerRoll421 {
  playerIndex: number;
  dice: [DieFace, DieFace, DieFace];
  rollsUsed: number;
  handValue: number;
  handLabel: string;
  isFinished: boolean;
}

export type Game421Phase =
  | 'playerRolling'
  | 'roundResult'
  | 'gameOver';

export interface Game421State {
  players: Player[];
  phase: Game421Phase;
  currentRollerIndex: number;
  rolls: PlayerRoll421[];
  roundNumber: number;
  loserIndices: number[];
}
