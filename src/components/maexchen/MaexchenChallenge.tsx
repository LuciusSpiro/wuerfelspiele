import type { Player } from '../../types/common';

interface MaexchenChallengeProps {
  previousPlayer: Player;
  onGlauben: () => void;
  onAufdecken: () => void;
}

export default function MaexchenChallenge({ previousPlayer, onGlauben, onAufdecken }: MaexchenChallengeProps) {
  return (
    <div className="game-content">
      <div className="game-content-center" style={{ flex: 1, justifyContent: 'center', gap: 24 }}>
        <div className="section-label">{previousPlayer.name} hat gewürfelt</div>

        <div style={{
          background: 'var(--ink-3)',
          border: '1px solid var(--border-gold)',
          borderRadius: 16,
          padding: '24px 32px',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
        }}>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: 22, color: 'var(--fg-secondary)' }}>
            {previousPlayer.name} behauptet…
          </span>
          <span style={{ fontSize: 13, color: 'var(--fg-muted)' }}>
            Glaubst du ihm?
          </span>
        </div>
      </div>

      <div className="action-area">
        <button className="btn btn-primary action-btn-full" onClick={onGlauben}>
          👍 Glauben — ich würfle jetzt
        </button>
        <button className="btn btn-ghost action-btn-full" onClick={onAufdecken}>
          ✋ Aufdecken — Würfel zeigen
        </button>
      </div>
    </div>
  );
}
