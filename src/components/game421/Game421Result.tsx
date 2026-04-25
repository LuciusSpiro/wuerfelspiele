import type { Game421State } from '../../types/game421';
import DiceGroup from '../ui/DiceGroup';
import LifeBar from '../ui/LifeBar';

interface Game421ResultProps {
  state: Game421State;
  onContinue: () => void;
}

export default function Game421Result({ state, onContinue }: Game421ResultProps) {
  const { rolls, players, loserIndices, phase } = state;

  if (phase === 'gameOver') {
    const winner = players.find(p => p.lives > 0);
    return (
      <div className="game-content">
        <div className="game-content-center" style={{ flex: 1, justifyContent: 'center' }}>
          <div className="result-card winner" style={{ width: '100%' }}>
            <span className="result-emoji">🏆</span>
            <span className="result-name">{winner?.name ?? '—'}</span>
            <span className="result-desc">Gewonnen! Alle anderen sind ausgeschieden.</span>
          </div>
        </div>
      </div>
    );
  }

  const sortedRolls = [...rolls].sort((a, b) => b.handValue - a.handValue);

  return (
    <div className="game-content">
      <div className="field-label" style={{ paddingBottom: 8 }}>Ergebnisse dieser Runde</div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {sortedRolls.map((roll, rank) => {
          const player = players[roll.playerIndex];
          const isLoser = loserIndices.includes(roll.playerIndex);
          const newLives = isLoser ? Math.max(0, player.lives - 1) : player.lives;
          return (
            <div
              key={roll.playerIndex}
              className={`result-card${isLoser ? ' loser' : rank === 0 ? ' winner' : ' neutral'}`}
              style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: '14px 16px' }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: 18 }}>{player.name}</span>
                <LifeBar player={{ ...player, lives: newLives }} compact />
              </div>
              <div style={{ textAlign: 'right' }}>
                <DiceGroup dice={roll.dice} size={28} />
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--fg-secondary)', marginTop: 4 }}>
                  {roll.handLabel}
                </div>
                {isLoser && <div className="badge danger" style={{ marginTop: 4 }}>−1 Leben</div>}
              </div>
            </div>
          );
        })}
      </div>

      <div className="action-area">
        <button className="btn btn-primary action-btn-full" onClick={onContinue}>
          Nächste Runde
        </button>
      </div>
    </div>
  );
}
