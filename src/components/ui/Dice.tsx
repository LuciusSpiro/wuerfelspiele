import type { DieFace } from '../../types/common';

const PIPS: Record<DieFace, [number, number][]> = {
  1: [[0.5, 0.5]],
  2: [[0.28, 0.28], [0.72, 0.72]],
  3: [[0.28, 0.28], [0.5, 0.5], [0.72, 0.72]],
  4: [[0.28, 0.28], [0.72, 0.28], [0.28, 0.72], [0.72, 0.72]],
  5: [[0.28, 0.28], [0.72, 0.28], [0.5, 0.5], [0.28, 0.72], [0.72, 0.72]],
  6: [[0.28, 0.22], [0.72, 0.22], [0.28, 0.5], [0.72, 0.5], [0.28, 0.78], [0.72, 0.78]],
};

interface DiceProps {
  value: DieFace;
  isHidden?: boolean;
  isRolling?: boolean;
  isHeld?: boolean;
  size?: number;
  onClick?: () => void;
  showHeldLabel?: boolean;
}

export default function Dice({
  value,
  isHidden = false,
  isRolling = false,
  isHeld = false,
  size = 72,
  onClick,
  showHeldLabel = false,
}: DiceProps) {
  const pipR = size * 0.08;
  const classes = [
    'die',
    isHidden ? 'hidden' : '',
    isRolling ? 'rolling' : '',
    isHeld ? 'held' : '',
    onClick ? 'interactive' : '',
  ].filter(Boolean).join(' ');

  return (
    <div style={{ position: 'relative', display: 'inline-block' }}>
      <div
        className={classes}
        style={{ width: size, height: size }}
        onClick={onClick}
        role={onClick ? 'button' : undefined}
        aria-pressed={isHeld || undefined}
      >
        {isHidden ? (
          <div className="die-hidden-pattern" />
        ) : (
          <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
            {PIPS[value].map(([cx, cy], i) => (
              <circle
                key={i}
                cx={cx * size}
                cy={cy * size}
                r={pipR}
                fill="var(--fg-1)"
              />
            ))}
          </svg>
        )}
      </div>
      {isHeld && showHeldLabel && (
        <span className="die-held-label">Gehalten</span>
      )}
    </div>
  );
}
