interface PlayerBadgeProps {
  name: string;
  label?: string;
}

export default function PlayerBadge({ name, label = 'Du bist dran' }: PlayerBadgeProps) {
  return (
    <div className="player-badge">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <span className="player-badge-label">{label}</span>
        <span className="player-badge-name">{name}</span>
      </div>
    </div>
  );
}
