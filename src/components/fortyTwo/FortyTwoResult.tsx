import type { FortyTwoState } from '../../types/fortyTwo';

interface FortyTwoResultProps {
  state: FortyTwoState;
  onRestart: () => void;
}

export default function FortyTwoResult({ state, onRestart }: FortyTwoResultProps) {
  const { players, totalScores, targetScore } = state;
  const winnerIdx = totalScores.indexOf(Math.max(...totalScores));
  const winner = players[winnerIdx];

  const sorted = players
    .map((p, i) => ({ player: p, score: totalScores[i] }))
    .sort((a, b) => b.score - a.score);

  return (
    <div className="game-content">
      <div className="result-card winner" style={{ width: '100%' }}>
        <span className="result-emoji">🏆</span>
        <span className="result-name">{winner.name}</span>
        <span className="result-desc">
          Erreicht {totalScores[winnerIdx]} Punkte — Ziel {targetScore} erreicht!
        </span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {sorted.map(({ player, score }, i) => (
          <div
            key={player.id}
            className={`result-card${i === 0 ? ' winner' : ' neutral'}`}
            style={{ flexDirection: 'row', justifyContent: 'space-between', padding: '12px 16px' }}
          >
            <span style={{ fontFamily: 'var(--font-display)', fontSize: 18 }}>
              {i + 1}. {player.name}
            </span>
            <span className="score-display" style={{ fontSize: 24 }}>{score}</span>
          </div>
        ))}
      </div>

      <div className="action-area">
        <button className="btn btn-primary action-btn-full" onClick={onRestart}>
          Neues Spiel
        </button>
      </div>
    </div>
  );
}
