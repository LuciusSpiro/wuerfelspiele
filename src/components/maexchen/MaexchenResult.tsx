import type { MaexchenState } from '../../types/maexchen';
import type { DieFace } from '../../types/common';
import DiceGroup from '../ui/DiceGroup';
import LifeBar from '../ui/LifeBar';
import { makeHand, isMaexchen } from '../../utils/maexchen';

interface MaexchenResultProps {
  state: MaexchenState;
  onContinue: () => void;
}

export default function MaexchenResult({ state, onContinue }: MaexchenResultProps) {
  const { actualDice, currentClaim, loserIndex, players, gamePhase } = state;

  if (gamePhase === 'gameOver') {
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

  if (!actualDice || !currentClaim || loserIndex === null) return null;

  const [d1, d2] = actualDice;
  const actualHand = makeHand(d1 as DieFace, d2 as DieFace);
  const loser = players[loserIndex];
  const liesExposed = actualHand.value < currentClaim.value;
  const newLives = Math.max(0, loser.lives - 1);
  const willBeEliminated = newLives === 0;

  return (
    <div className="game-content">
      <div className="game-content-center">
        {/* Actual dice */}
        <div>
          <div className="section-label" style={{ marginBottom: 12 }}>Tatsächlich gewürfelt</div>
          <DiceGroup dice={actualDice} size={80} large />
          <div style={{ textAlign: 'center', marginTop: 12 }}>
            <span className={`claim-value${isMaexchen(actualHand) ? ' maexchen' : ''}`} style={{ fontSize: 32 }}>
              {actualHand.label}
            </span>
          </div>
        </div>

        {/* Comparison */}
        <div style={{
          display: 'flex', gap: 16, alignItems: 'center', justifyContent: 'center',
          padding: '12px 0',
        }}>
          <div style={{ textAlign: 'center' }}>
            <div className="section-label">Angesagt</div>
            <div style={{ fontSize: 20, color: 'var(--fg-primary)', marginTop: 4 }}>{currentClaim.label}</div>
          </div>
          <div style={{ fontSize: 20, color: liesExposed ? 'var(--danger)' : 'var(--success)' }}>
            {liesExposed ? '≠' : '✓'}
          </div>
          <div style={{ textAlign: 'center' }}>
            <div className="section-label">Gewürfelt</div>
            <div style={{ fontSize: 20, color: 'var(--fg-primary)', marginTop: 4 }}>{actualHand.label}</div>
          </div>
        </div>

        {/* Loser card */}
        <div className="result-card loser" style={{ width: '100%' }}>
          <span className="result-emoji">{willBeEliminated ? '💀' : '😬'}</span>
          <span className="result-name">{loser.name}</span>
          <span className="result-desc">
            {liesExposed ? 'Hat gelogen!' : 'Hat zu Unrecht gezweifelt!'}
            {' '}Verliert {willBeEliminated ? 'das letzte Leben und scheidet aus.' : 'ein Leben.'}
          </span>
          <LifeBar player={{ ...loser, lives: newLives }} />
        </div>
      </div>

      <div className="action-area">
        <button className="btn btn-primary action-btn-full" onClick={onContinue}>
          Nächste Runde
        </button>
      </div>
    </div>
  );
}
