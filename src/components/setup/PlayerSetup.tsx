import { useState, useRef, useEffect } from 'react';
import type { Player } from '../../types/common';
import GameHeader from '../ui/GameHeader';

interface PlayerSetupProps {
  gameTitle: string;
  gameTitleAccent?: string;
  livesLabel?: string;
  defaultLives?: number;
  minPlayers?: number;
  maxPlayers?: number;
  onStart: (players: Player[]) => void;
  onBack: () => void;
}

export default function PlayerSetup({
  gameTitle,
  gameTitleAccent,
  livesLabel = 'Leben',
  defaultLives = 3,
  minPlayers = 2,
  maxPlayers = 6,
  onStart,
  onBack,
}: PlayerSetupProps) {
  const [playerCount, setPlayerCount] = useState(2);
  const [names, setNames] = useState<string[]>(['', '']);
  const [lives, setLives] = useState(defaultLives);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    setNames(prev => {
      const next = [...prev];
      while (next.length < playerCount) next.push('');
      return next.slice(0, playerCount);
    });
  }, [playerCount]);

  const getName = (i: number) => names[i] || `Spieler ${i + 1}`;

  const handleStart = () => {
    const players: Player[] = names.slice(0, playerCount).map((_n, i) => ({
      id: crypto.randomUUID(),
      name: getName(i),
      lives,
      maxLives: lives,
    }));
    onStart(players);
  };

  return (
    <div className="setup-screen">
      <GameHeader
        title={gameTitle}
        titleAccent={gameTitleAccent}
        onBack={onBack}
      />

      <div className="setup-content">
        {/* Player count */}
        <div className="field">
          <div className="field-label">Anzahl Spieler</div>
          <div className="stepper">
            <button
              className="stepper-btn"
              disabled={playerCount <= minPlayers}
              onClick={() => setPlayerCount(c => Math.max(minPlayers, c - 1))}
            >−</button>
            <span className="stepper-value">{playerCount}</span>
            <button
              className="stepper-btn"
              disabled={playerCount >= maxPlayers}
              onClick={() => setPlayerCount(c => Math.min(maxPlayers, c + 1))}
            >+</button>
          </div>
        </div>

        {/* Player names */}
        <div className="field">
          <div className="field-label">Spielernamen</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {Array.from({ length: playerCount }, (_, i) => (
              <input
                key={i}
                ref={el => { inputRefs.current[i] = el; }}
                className="input"
                type="text"
                value={names[i] ?? ''}
                onChange={e => setNames(prev => {
                  const next = [...prev];
                  next[i] = e.target.value;
                  return next;
                })}
                placeholder={`Spieler ${i + 1}`}
                enterKeyHint={i < playerCount - 1 ? 'next' : 'done'}
                onKeyDown={e => {
                  if (e.key === 'Enter' && i < playerCount - 1) {
                    inputRefs.current[i + 1]?.focus();
                  }
                }}
              />
            ))}
          </div>
        </div>

        {/* Lives */}
        <div className="field">
          <div className="field-label">{livesLabel} pro Spieler</div>
          <div className="stepper">
            <button
              className="stepper-btn"
              disabled={lives <= 1}
              onClick={() => setLives(l => Math.max(1, l - 1))}
            >−</button>
            <span className="stepper-value">{lives}</span>
            <button
              className="stepper-btn"
              disabled={lives >= 9}
              onClick={() => setLives(l => Math.min(9, l + 1))}
            >+</button>
          </div>
        </div>
      </div>

      <div className="setup-footer">
        <button className="btn btn-primary action-btn-full" onClick={handleStart}>
          Spiel starten
        </button>
      </div>
    </div>
  );
}
