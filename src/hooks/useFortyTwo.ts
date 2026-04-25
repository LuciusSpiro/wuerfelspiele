import { useState, useCallback } from 'react';
import type { Player, DieFace } from '../types/common';
import type { FortyTwoState } from '../types/fortyTwo';
import { scoreDice, TARGET_SCORE } from '../utils/fortyTwo';
import { rollDie } from '../utils/dice';

function makeInitialState(players: Player[]): FortyTwoState {
  return {
    players,
    phase: 'playerRolling',
    currentPlayerIndex: 0,
    roundNumber: 1,
    totalScores: players.map(() => 0),
    turnScore: 0,
    rolledDice: [],
    heldScoringDice: [],
    rollsThisTurn: 0,
    dreck: false,
    targetScore: TARGET_SCORE,
  };
}

export function useFortyTwo(players: Player[]) {
  const [state, setState] = useState<FortyTwoState>(() => makeInitialState(players));
  const [rolling, setRolling] = useState(false);
  const [pendingScore, setPendingScore] = useState<{ scoringDice: DieFace[]; nonScoringDice: DieFace[]; score: number; isFortyTwo: boolean } | null>(null);

  const rollDice = useCallback(() => {
    const availableCount = 5 - state.heldScoringDice.length;
    if (availableCount === 0) return;

    setRolling(true);
    const newDice = Array.from({ length: availableCount }, rollDie) as DieFace[];

    setTimeout(() => {
      const result = scoreDice(newDice);
      setRolling(false);
      setState(s => ({
        ...s,
        rolledDice: newDice,
        rollsThisTurn: s.rollsThisTurn + 1,
        dreck: result.isDreck,
      }));
      if (result.isDreck) {
        setPendingScore(null);
      } else {
        setPendingScore(result);
      }
    }, 400);
  }, [state.heldScoringDice.length]);

  const holdScoringDice = useCallback((dice: DieFace[]) => {
    setState(s => ({
      ...s,
      heldScoringDice: [...s.heldScoringDice, ...dice],
      turnScore: s.turnScore + (pendingScore?.score ?? 0),
      rolledDice: pendingScore?.nonScoringDice ?? [],
    }));
    setPendingScore(null);
  }, [pendingScore]);

  const bankAndPass = useCallback(() => {
    // Finalize turn score
    const extraScore = pendingScore?.score ?? 0;
    setState(s => {
      const finalTurnScore = s.turnScore + extraScore;
      const newTotal = s.totalScores[s.currentPlayerIndex] + finalTurnScore;
      const totalScores = s.totalScores.map((sc, i) =>
        i === s.currentPlayerIndex ? newTotal : sc
      );

      // Check win condition
      if (newTotal >= s.targetScore) {
        return { ...s, totalScores, phase: 'roundResult' };
      }

      return {
        ...s,
        totalScores,
        turnScore: 0,
        rolledDice: [],
        heldScoringDice: [],
        rollsThisTurn: 0,
        dreck: false,
      };
    });
    setPendingScore(null);
  }, [pendingScore]);

  const advanceToNextPlayer = useCallback(() => {
    setState(s => {
      const next = (s.currentPlayerIndex + 1) % s.players.length;
      return {
        ...s,
        currentPlayerIndex: next,
        turnScore: 0,
        rolledDice: [],
        heldScoringDice: [],
        rollsThisTurn: 0,
        dreck: false,
        roundNumber: next === 0 ? s.roundNumber + 1 : s.roundNumber,
      };
    });
    setPendingScore(null);
  }, []);

  const applyDreck = useCallback(() => {
    setState(s => ({
      ...s,
      turnScore: 0,
      rolledDice: [],
      heldScoringDice: [],
      rollsThisTurn: 0,
      dreck: false,
    }));
    setPendingScore(null);
  }, []);

  const resetGame = useCallback(() => {
    setState(makeInitialState(players));
    setPendingScore(null);
    setRolling(false);
  }, [players]);

  return {
    state,
    rolling,
    pendingScore,
    rollDice,
    holdScoringDice,
    bankAndPass,
    advanceToNextPlayer,
    applyDreck,
    resetGame,
  };
}
