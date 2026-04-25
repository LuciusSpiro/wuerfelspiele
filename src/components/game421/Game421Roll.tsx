import type { DieFace } from '../../types/common';
import DiceGroup from '../ui/DiceGroup';
import { evaluate421 } from '../../utils/game421';

interface Game421RollProps {
  dice: [DieFace, DieFace, DieFace];
  held: [boolean, boolean, boolean];
  rolling: [boolean, boolean, boolean];
  rollsUsed: number;
  onRoll: () => void;
  onToggleHeld: (i: number) => void;
  onFinish: () => void;
}

const MAX_ROLLS = 3;

export default function Game421Roll({
  dice,
  held,
  rolling,
  rollsUsed,
  onRoll,
  onToggleHeld,
  onFinish,
}: Game421RollProps) {
  const canRoll = rollsUsed < MAX_ROLLS && !rolling.some(Boolean);
  const hasRolled = rollsUsed > 0;
  const { value, label } = hasRolled ? evaluate421(dice) : { value: 0, label: '—' };

  return (
    <div className="game-content">
      <div className="game-content-center">
        {/* Roll counter */}
        <div style={{ display: 'flex', gap: 8 }}>
          {Array.from({ length: MAX_ROLLS }, (_, i) => (
            <div
              key={i}
              style={{
                width: 8, height: 8, borderRadius: '50%',
                background: i < rollsUsed ? 'var(--gold-300)' : 'var(--ink-5)',
                transition: 'background 200ms',
              }}
            />
          ))}
          <span className="section-label" style={{ marginLeft: 4 }}>
            {rollsUsed}/{MAX_ROLLS} Würfe
          </span>
        </div>

        {/* Dice */}
        <div>
          <div className="section-label" style={{ marginBottom: 16 }}>
            {hasRolled ? 'Tippe um zu halten' : 'Würfle!'}
          </div>
          <DiceGroup
            dice={dice}
            hidden={!hasRolled}
            rolling={rolling}
            held={held}
            size={80}
            onDiceClick={hasRolled ? onToggleHeld : undefined}
            showHeldLabel
            large
          />
        </div>

        {/* Current hand */}
        {hasRolled && (
          <div className="claim-display">
            <span className="claim-value" style={{ fontSize: 36, color: value >= 500 ? 'var(--gold-300)' : undefined }}>
              {label}
            </span>
          </div>
        )}
      </div>

      <div className="action-area">
        {canRoll && (
          <button className="btn btn-primary action-btn-full" onClick={onRoll}>
            🎲 {rollsUsed === 0 ? 'Würfeln' : 'Nochmal würfeln'}
          </button>
        )}
        {hasRolled && (
          <button
            className={`btn action-btn-full${canRoll ? ' btn-ghost' : ' btn-primary'}`}
            onClick={onFinish}
          >
            {rollsUsed >= MAX_ROLLS ? '✓ Fertig' : 'Jetzt stoppen & weitergeben'}
          </button>
        )}
      </div>
    </div>
  );
}
