import { useState, useCallback } from 'react';
import type { Player, DieFace } from '../types/common';
import { rollDie } from '../utils/dice';

export type MaexchenPhase = 'rolling' | 'challenge' | 'reveal' | 'gameOver';

export interface MaexchenState {
  players: Player[];
  currentPlayerIndex: number;
  previousPlayerIndex: number | null;
  phase: MaexchenPhase;
  currentDice: [DieFace, DieFace] | null;
  lastDice: [DieFace, DieFace] | null;
  roundNumber: number;
}

function makeInitialState(players: Player[]): MaexchenState {
  return {
    players,
    currentPlayerIndex: 0,
    previousPlayerIndex: null,
    phase: 'rolling',
    currentDice: null,
    lastDice: null,
    roundNumber: 1,
  };
}

export function useMaexchen(players: Player[]) {
  const [state, setState] = useState<MaexchenState>(() => makeInitialState(players));

  const roll = useCallback(() => {
    setState(s => ({
      ...s,
      currentDice: [rollDie(), rollDie()],
    }));
  }, []);

  // Called when active player taps "Weiter" — saves dice, handoff starts
  const confirmPass = useCallback(() => {
    setState(s => ({
      ...s,
      lastDice: s.currentDice,
    }));
  }, []);

  // Called after handoff completes — now the next player is active
  const advanceToChallenge = useCallback(() => {
    setState(s => ({
      ...s,
      previousPlayerIndex: s.currentPlayerIndex,
      currentPlayerIndex: (s.currentPlayerIndex + 1) % s.players.filter(p => p.lives > 0).length,
      currentDice: null,
      phase: 'challenge',
    }));
  }, []);

  const glauben = useCallback(() => {
    // Current player believes — they now roll
    setState(s => ({
      ...s,
      phase: 'rolling',
      currentDice: null,
    }));
  }, []);

  const aufdecken = useCallback(() => {
    setState(s => ({ ...s, phase: 'reveal' }));
  }, []);

  const applyLoss = useCallback((loserIndex: number) => {
    setState(s => {
      const players = s.players.map((p, i) =>
        i === loserIndex ? { ...p, lives: Math.max(0, p.lives - 1) } : p
      );
      const alive = players.filter(p => p.lives > 0);
      if (alive.length <= 1) {
        return { ...s, players, phase: 'gameOver' };
      }
      // Loser starts next round
      const aliveIndices = players.map((p, i) => p.lives > 0 ? i : -1).filter(i => i !== -1);
      const nextStarter = aliveIndices.includes(loserIndex) ? loserIndex : aliveIndices[0];
      return {
        ...s,
        players,
        phase: 'rolling',
        currentPlayerIndex: nextStarter,
        previousPlayerIndex: null,
        currentDice: null,
        lastDice: null,
        roundNumber: s.roundNumber + 1,
      };
    });
  }, []);

  return { state, roll, confirmPass, advanceToChallenge, glauben, aufdecken, applyLoss };
}
