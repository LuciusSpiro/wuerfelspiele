import { useEffect, useRef } from 'react';
import type { HandoffPhase } from '../../types/common';

interface CoverScreenProps {
  phase: HandoffPhase;
  toPlayerName: string;
  /** Player A confirms they handed the phone → directly starts reveal */
  onCoveringDone: () => void;
  /** Reveal animation finished → active */
  onRevealingDone: () => void;
}

export default function CoverScreen({
  phase,
  toPlayerName,
  onCoveringDone,
  onRevealingDone,
}: CoverScreenProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (phase !== 'revealing') return;
    const el = ref.current;
    if (!el) return;
    const handler = () => onRevealingDone();
    el.addEventListener('transitionend', handler, { once: true });
    return () => el.removeEventListener('transitionend', handler);
  }, [phase, onRevealingDone]);

  if (phase === 'active') return null;

  return (
    <div ref={ref} className={`cover-screen ${phase}`}>
      <div className="cover-icon">🎲</div>

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
        <span className="cover-from">Weitergeben an</span>
        <span className="cover-to">{toPlayerName}</span>
      </div>

      {phase === 'covering' && (
        <div style={{ width: '100%', padding: '0 32px', display: 'flex', flexDirection: 'column', gap: 12 }}>
          <span style={{ fontSize: 13, color: 'var(--fg-muted)', textAlign: 'center' }}>
            Gib das Handy jetzt an {toPlayerName} weiter.
          </span>
          <button
            className="btn btn-primary"
            style={{ width: '100%', padding: '16px', fontSize: 16, fontWeight: 600, borderRadius: 12 }}
            onClick={onCoveringDone}
          >
            ✓ Weitergegeben
          </button>
        </div>
      )}
    </div>
  );
}
