import { useState, useCallback } from 'react';
import type { Player, DieFace } from '../types/common';
import type { Game421State, PlayerRoll421 } from '../types/game421';
import { evaluate421 } from '../utils/game421';
import { rollDie } from '../utils/dice';

function makeInitialState(players: Player[]): Game421State {
  return {
    players,
    phase: 'playerRolling',
    currentRollerIndex: 0,
    rolls: [],
    roundNumber: 1,
    loserIndices: [],
  };
}

export function use421(players: Player[]) {
  const [state, setState] = useState<Game421State>(() => makeInitialState(players));

  // Current in-progress roll for the active player
  const [dice, setDice] = useState<[DieFace, DieFace, DieFace]>([1, 1, 1]);
  const [held, setHeld] = useState<[boolean, boolean, boolean]>([false, false, false]);
  const [rolling, setRolling] = useState<[boolean, boolean, boolean]>([false, false, false]);
  const [rollsUsed, setRollsUsed] = useState(0);

  const rollDice = useCallback(() => {
    const toRoll = [0, 1, 2].filter(i => !held[i]);
    if (toRoll.length === 0) return;

    setRolling([
      toRoll.includes(0),
      toRoll.includes(1),
      toRoll.includes(2),
    ]);

    const newDice = [...dice] as [DieFace, DieFace, DieFace];
    for (const i of toRoll) newDice[i] = rollDie();

    setTimeout(() => {
      setDice(newDice);
      setRolling([false, false, false]);
    }, 400);

    setRollsUsed(r => r + 1);
  }, [dice, held]);

  const toggleHeld = useCallback((index: number) => {
    if (rollsUsed === 0) return; // Can't hold before first roll
    setHeld(prev => {
      const next = [...prev] as [boolean, boolean, boolean];
      next[index] = !next[index];
      return next;
    });
  }, [rollsUsed]);

  const finishTurn = useCallback(() => {
    setState(s => {
      const { value, label } = evaluate421(dice);
      const roll: PlayerRoll421 = {
        playerIndex: s.currentRollerIndex,
        dice,
        rollsUsed,
        handValue: value,
        handLabel: label,
        isFinished: true,
      };
      const rolls = [...s.rolls, roll];
      const alive = s.players.filter(p => p.lives > 0);
      const nextRollerAliveIdx = alive.findIndex(p =>
        s.players.indexOf(p) > s.currentRollerIndex
      );
      const nextAlivePlayer = nextRollerAliveIdx === -1 ? null : alive[nextRollerAliveIdx];
      const nextRollerIndex = nextAlivePlayer ? s.players.indexOf(nextAlivePlayer) : -1;

      // Check if all alive players have rolled this round
      const aliveIndices = s.players.map((p, i) => ({ p, i })).filter(x => x.p.lives > 0).map(x => x.i);
      const rolledIndices = rolls.map(r => r.playerIndex);
      const allRolled = aliveIndices.every(i => rolledIndices.includes(i));

      if (allRolled) {
        // Determine loser(s)
        const minValue = Math.min(...rolls.map(r => r.handValue));
        const loserIndices = rolls
          .filter(r => r.handValue === minValue)
          .map(r => r.playerIndex);

        return { ...s, rolls, phase: 'roundResult', loserIndices };
      }

      return {
        ...s,
        rolls,
        currentRollerIndex: nextRollerIndex,
      };
    });

    // Reset dice state for next player
    setDice([1, 1, 1]);
    setHeld([false, false, false]);
    setRolling([false, false, false]);
    setRollsUsed(0);
  }, [dice, rollsUsed]);

  const applyRoundResult = useCallback(() => {
    setState(s => {
      const players = s.players.map((p, i) =>
        s.loserIndices.includes(i) ? { ...p, lives: Math.max(0, p.lives - 1) } : p
      );
      const alive = players.filter(p => p.lives > 0);

      if (alive.length <= 1) {
        return { ...s, players, phase: 'gameOver', loserIndices: [] };
      }

      // Next round starts with player after last loser (among alive)
      const aliveIndices = players.map((p, i) => p.lives > 0 ? i : -1).filter(i => i !== -1);
      const nextStarter = aliveIndices[0];

      return {
        ...s,
        players,
        phase: 'playerRolling',
        currentRollerIndex: nextStarter,
        rolls: [],
        roundNumber: s.roundNumber + 1,
        loserIndices: [],
      };
    });

    setDice([1, 1, 1]);
    setHeld([false, false, false]);
    setRolling([false, false, false]);
    setRollsUsed(0);
  }, []);

  return {
    state,
    dice,
    held,
    rolling,
    rollsUsed,
    rollDice,
    toggleHeld,
    finishTurn,
    applyRoundResult,
  };
}
