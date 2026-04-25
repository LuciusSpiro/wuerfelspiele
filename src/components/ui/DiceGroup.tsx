import Dice from './Dice';
import type { DieFace } from '../../types/common';

interface DiceGroupProps {
  dice: DieFace[];
  hidden?: boolean | boolean[];
  rolling?: boolean | boolean[];
  held?: boolean[];
  size?: number;
  onDiceClick?: (index: number) => void;
  showHeldLabel?: boolean;
  large?: boolean;
}

export default function DiceGroup({
  dice,
  hidden = false,
  rolling = false,
  held,
  size = 72,
  onDiceClick,
  showHeldLabel = false,
  large = false,
}: DiceGroupProps) {
  const getHidden = (i: number) => Array.isArray(hidden) ? hidden[i] : hidden;
  const getRolling = (i: number) => Array.isArray(rolling) ? rolling[i] : rolling;

  return (
    <div className={`dice-group${large ? ' large' : ''}`}>
      {dice.map((value, i) => (
        <Dice
          key={i}
          value={value}
          isHidden={getHidden(i)}
          isRolling={getRolling(i)}
          isHeld={held?.[i]}
          size={size}
          onClick={onDiceClick ? () => onDiceClick(i) : undefined}
          showHeldLabel={showHeldLabel}
        />
      ))}
    </div>
  );
}
