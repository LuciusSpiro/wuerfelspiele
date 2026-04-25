import type { DieFace, Player } from '../../types/common';
import DiceGroup from '../ui/DiceGroup';
import LifeBar from '../ui/LifeBar';

interface MaexchenRevealProps {
  dice: [DieFace, DieFace];
  previousPlayer: Player;
  currentPlayer: Player;
  onLoserPrev: () => void;
  onLoserCurrent: () => void;
}

export default function MaexchenReveal({
  dice,
  previousPlayer,
  currentPlayer,
  onLoserPrev,
  onLoserCurrent,
}: MaexchenRevealProps) {
  return (
    <div className="game-content">
      <div className="game-content-center" style={{ flex: 1, justifyContent: 'center', gap: 28 }}>
        <div className="section-label">{previousPlayer.name} hatte gewürfelt:</div>

        <DiceGroup dice={dice} size={88} large />

        <div style={{ fontSize: 13, color: 'var(--fg-muted)', textAlign: 'center' }}>
          Wer verliert ein Leben?
        </div>
      </div>

      <div className="action-area">
        <button className="btn btn-danger action-btn-full" onClick={onLoserPrev}>
          💀 {previousPlayer.name} verliert ein Leben
          <LifeBar player={{ ...previousPlayer, lives: Math.max(0, previousPlayer.lives - 1) }} compact />
        </button>
        <button className="btn btn-danger action-btn-full" onClick={onLoserCurrent}>
          💀 {currentPlayer.name} verliert ein Leben
          <LifeBar player={{ ...currentPlayer, lives: Math.max(0, currentPlayer.lives - 1) }} compact />
        </button>
      </div>
    </div>
  );
}
