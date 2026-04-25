import { useState } from 'react';
import type { DieFace } from '../../types/common';
import DiceGroup from '../ui/DiceGroup';

interface MaexchenRollProps {
  dice: [DieFace, DieFace] | null;
  onRoll: () => void;
  onPass: () => void;
}

export default function MaexchenRoll({ dice, onRoll, onPass }: MaexchenRollProps) {
  const [rolling, setRolling] = useState(false);

  const handleRoll = () => {
    setRolling(true);
    setTimeout(() => setRolling(false), 400);
    onRoll();
  };

  const hasRolled = dice !== null;

  return (
    <div className="game-content">
      <div className="game-content-center" style={{ flex: 1, justifyContent: 'center', gap: 32 }}>
        <div className="section-label">Deine Würfel — nur du siehst sie</div>

        <DiceGroup
          dice={hasRolled ? dice : [1, 1]}
          hidden={!hasRolled}
          rolling={rolling}
          size={88}
          large
        />
      </div>

      <div className="action-area">
        {!hasRolled && (
          <button
            className="btn btn-primary action-btn-full"
            onClick={handleRoll}
            disabled={rolling}
          >
            🎲 Würfeln
          </button>
        )}
        {hasRolled && (
          <button className="btn btn-primary action-btn-full" onClick={onPass}>
            Weiter →
          </button>
        )}
      </div>
    </div>
  );
}
