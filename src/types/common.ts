export type DieFace = 1 | 2 | 3 | 4 | 5 | 6;

export interface Player {
  id: string;
  name: string;
  lives: number;
  maxLives: number;
}

export type HandoffPhase = 'active' | 'covering' | 'covered' | 'revealing';

export interface GameConfig {
  players: Player[];
}

export interface DieState {
  value: DieFace;
  isHeld: boolean;
  isHidden: boolean;
  isRolling: boolean;
}
