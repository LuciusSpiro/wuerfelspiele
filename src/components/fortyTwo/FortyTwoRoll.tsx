import type { DieFace } from '../../types/common';
import type { FortyTwoState } from '../../types/fortyTwo';
import DiceGroup from '../ui/DiceGroup';
import { TARGET_SCORE } from '../../utils/fortyTwo';

interface FortyTwoRollProps {
  state: FortyTwoState;
  rolling: boolean;
  pendingScore: { scoringDice: DieFace[]; nonScoringDice: DieFace[]; score: number; isFortyTwo: boolean } | null;
  onRoll: () => void;
  onHold: (dice: DieFace[]) => void;
  onBank: () => void;
}

export default function FortyTwoRoll({ state, rolling, pendingScore, onRoll, onHold, onBank }: FortyTwoRollProps) {
  const { heldScoringDice, rolledDice: _rolledDice, turnScore, totalScores, currentPlayerIndex, dreck, rollsThisTurn } = state;
  const totalWithTurn = totalScores[currentPlayerIndex] + turnScore + (pendingScore?.score ?? 0);
  const hasRolledOnce = rollsThisTurn > 0;

  return (
    <div className="game-content">
      {/* Score display */}
      <div className="turn-score-display">
        <div style={{ display: 'flex', gap: 24, width: '100%', justifyContent: 'space-around' }}>
          <div style={{ textAlign: 'center' }}>
            <div className="score-label">Gesamt</div>
            <div className="score-display">{totalScores[currentPlayerIndex]}</div>
          </div>
          <div style={{ width: 1, background: 'var(--border-default)' }} />
          <div style={{ textAlign: 'center' }}>
            <div className="score-label">Dieser Zug</div>
            <div className="score-display" style={{ color: dreck ? 'var(--danger)' : undefined }}>
              {dreck ? 'DRECK!' : `+${turnScore + (pendingScore?.score ?? 0)}`}
            </div>
          </div>
          <div style={{ width: 1, background: 'var(--border-default)' }} />
          <div style={{ textAlign: 'center' }}>
            <div className="score-label">Ziel</div>
            <div className="score-display" style={{ fontSize: 20, color: 'var(--fg-muted)' }}>
              {TARGET_SCORE}
            </div>
          </div>
        </div>
        {/* Progress bar */}
        <div className="progress" style={{ width: '100%', height: 4 }}>
          <div className="progress-fill" style={{ width: `${Math.min(100, (totalWithTurn / TARGET_SCORE) * 100)}%` }} />
        </div>
      </div>

      {/* Dreck message */}
      {dreck && (
        <div className="result-card loser" style={{ width: '100%' }}>
          <span className="result-emoji">💩</span>
          <span className="result-name">Dreck!</span>
          <span className="result-desc">Kein Treffer — alle Punkte dieses Zuges sind verloren.</span>
        </div>
      )}

      {/* Held dice (already banked in turn) */}
      {heldScoringDice.length > 0 && (
        <div>
          <div className="section-label" style={{ marginBottom: 8 }}>Behaltene Würfel</div>
          <div className="scoring-dice-row">
            {heldScoringDice.map((d, i) => (
              <div key={i} style={{
                width: 36, height: 36, borderRadius: 8,
                background: 'rgba(212,175,55,0.08)',
                border: '1px solid var(--gold-300)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'var(--font-mono)', fontSize: 18, color: 'var(--gold-200)',
              }}>
                {d}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Rolled dice */}
      {!dreck && hasRolledOnce && (
        <div className="game-content-center">
          {pendingScore && (
            <div>
              <div className="section-label" style={{ marginBottom: 8 }}>Trefferwürfel (+{pendingScore.score} Pkt.)</div>
              <div className="scoring-dice-row">
                {pendingScore.scoringDice.map((d, i) => (
                  <div key={i} style={{
                    width: 44, height: 44, borderRadius: 8,
                    background: 'rgba(212,175,55,0.08)',
                    border: '1px solid var(--gold-300)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: 'var(--font-mono)', fontSize: 22, color: 'var(--gold-200)',
                  }}>
                    {d}
                  </div>
                ))}
                {pendingScore.isFortyTwo && <span className="badge gold" style={{ fontSize: 14 }}>42!</span>}
              </div>
            </div>
          )}

          {pendingScore && pendingScore.nonScoringDice.length > 0 && (
            <div>
              <div className="section-label" style={{ marginBottom: 8 }}>Nicht-Treffer ({pendingScore.nonScoringDice.length} Würfel)</div>
              <DiceGroup dice={pendingScore.nonScoringDice as DieFace[]} rolling={rolling} size={44} />
            </div>
          )}
        </div>
      )}

      <div className="action-area">
        {dreck ? (
          <button className="btn btn-ghost action-btn-full" onClick={onBank}>
            Weitergeben (0 Punkte)
          </button>
        ) : (
          <>
            {pendingScore && (
              <button
                className="btn btn-primary action-btn-full"
                onClick={() => onHold(pendingScore.scoringDice)}
              >
                Trefferwürfel halten & weiter würfeln (+{pendingScore.score} Pkt.)
              </button>
            )}
            {hasRolledOnce && (
              <button
                className={`btn action-btn-full${pendingScore ? ' btn-ghost' : ' btn-primary'}`}
                onClick={onBank}
              >
                {pendingScore
                  ? `Stoppen & kassieren (+${turnScore + pendingScore.score} Pkt.)`
                  : `Stoppen & kassieren (+${turnScore} Pkt.)`}
              </button>
            )}
            {!hasRolledOnce && (
              <button className="btn btn-primary action-btn-full" onClick={onRoll} disabled={rolling}>
                🎲 Würfeln
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}
