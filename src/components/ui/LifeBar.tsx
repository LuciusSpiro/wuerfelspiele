import type { Player } from '../../types/common';

interface LifeBarProps {
  player: Player;
  compact?: boolean;
}

export default function LifeBar({ player, compact = false }: LifeBarProps) {
  const isLast = player.lives === 1;
  return (
    <div className="life-bar" title={`${player.lives} von ${player.maxLives} Leben`}>
      {Array.from({ length: player.maxLives }, (_, i) => {
        const alive = i < player.lives;
        return (
          <div
            key={i}
            className={`life-dot${!alive ? ' lost' : ''}${alive && isLast ? ' last' : ''}`}
            style={compact ? { width: 8, height: 8 } : undefined}
          />
        );
      })}
    </div>
  );
}
