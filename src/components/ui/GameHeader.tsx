import { useState } from 'react';

interface GameHeaderProps {
  title: string;
  titleAccent?: string;
  roundNumber?: number;
  onBack: () => void;
  right?: React.ReactNode;
}

export default function GameHeader({ title, titleAccent, roundNumber, onBack, right }: GameHeaderProps) {
  const [showConfirm, setShowConfirm] = useState(false);

  return (
    <>
      <header className="game-header">
        <div className="game-header-left">
          <button className="icon-btn" onClick={() => setShowConfirm(true)} aria-label="Zurück">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 4L6 9l5 5" />
            </svg>
          </button>
          <h1 className="game-title">
            {titleAccent ? (
              <><em>{titleAccent}</em> {title}</>
            ) : title}
          </h1>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          {roundNumber !== undefined && (
            <span className="game-round">Runde {roundNumber}</span>
          )}
          {right}
        </div>
      </header>

      {showConfirm && (
        <div className="dialog-overlay" onClick={() => setShowConfirm(false)}>
          <div className="dialog" onClick={e => e.stopPropagation()}>
            <div className="dialog-title">Spiel beenden?</div>
            <div className="dialog-body">Der aktuelle Spielfortschritt geht verloren.</div>
            <div className="dialog-actions">
              <button className="btn btn-danger action-btn-full" onClick={onBack}>Ja, beenden</button>
              <button className="btn btn-ghost action-btn-full" onClick={() => setShowConfirm(false)}>Weiter spielen</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
