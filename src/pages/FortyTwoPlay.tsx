import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import type { GameConfig } from '../types/common';
import { useFortyTwo } from '../hooks/useFortyTwo';
import { usePassAndPlay } from '../hooks/usePassAndPlay';
import CoverScreen from '../components/ui/CoverScreen';
import GameHeader from '../components/ui/GameHeader';
import PlayerBadge from '../components/ui/PlayerBadge';
import FortyTwoRoll from '../components/fortyTwo/FortyTwoRoll';
import FortyTwoResult from '../components/fortyTwo/FortyTwoResult';

export default function FortyTwoPlay() {
  const navigate = useNavigate();
  const location = useLocation();
  const config = location.state as GameConfig | null;

  useEffect(() => {
    if (!config) navigate('/42/setup', { replace: true });
  }, [config, navigate]);

  const game = useFortyTwo(config?.players ?? []);
  const { state, rolling, pendingScore, rollDice, holdScoringDice, bankAndPass, advanceToNextPlayer, applyDreck, resetGame } = game;

  // First player is immediately ready; after each handoff the new player must confirm
  const [playerReady, setPlayerReady] = useState(true);

  const passAndPlay = usePassAndPlay({
    playerCount: state.players.length,
    onHandoffComplete: () => {
      advanceToNextPlayer();
      setPlayerReady(false);
    },
  });

  const { phase: handoffPhase, initiateHandoff, onCoveringDone, onRevealingDone } = passAndPlay;

  if (!config) return null;

  const currentPlayer = state.players[state.currentPlayerIndex];
  const nextPlayer = state.players[(state.currentPlayerIndex + 1) % state.players.length];

  const handleBank = () => {
    bankAndPass();
    initiateHandoff();
  };

  const handleDreckPass = () => {
    applyDreck();
    initiateHandoff();
  };

  const handleRestart = () => {
    resetGame();
    setPlayerReady(true);
  };

  const showRoll = state.phase === 'playerRolling' && handoffPhase === 'active' && playerReady;
  const showReady = state.phase === 'playerRolling' && handoffPhase === 'active' && !playerReady;

  return (
    <div className="mobile-shell">
      <GameHeader
        title="42 und Dreck"
        roundNumber={state.roundNumber}
        onBack={() => navigate('/')}
      />

      <div className="players-strip">
        {state.players.map((p, i) => (
          <div key={p.id} className={`player-card${i === state.currentPlayerIndex && state.phase === 'playerRolling' ? ' active' : ''}`}>
            <span className="player-card-name">{p.name}</span>
            <span className="player-card-score">{state.totalScores[i]}</span>
          </div>
        ))}
      </div>

      {/* Ready confirmation — shown right after the cover is lifted */}
      {showReady && currentPlayer && (
        <div className="game-content game-content-center" style={{ flex: 1, justifyContent: 'center', gap: 32 }}>
          <PlayerBadge name={currentPlayer.name} />
          <button
            className="btn btn-primary action-btn-full"
            style={{ marginTop: 8 }}
            onClick={() => setPlayerReady(true)}
          >
            OK, ich bin bereit
          </button>
        </div>
      )}

      {showRoll && (
        <>
          <div style={{ padding: '12px 20px 0' }}>
            <PlayerBadge name={currentPlayer.name} />
          </div>
          <FortyTwoRoll
            state={state}
            rolling={rolling}
            pendingScore={pendingScore}
            onRoll={rollDice}
            onHold={holdScoringDice}
            onBank={state.dreck ? handleDreckPass : handleBank}
          />
        </>
      )}

      {state.phase === 'roundResult' && (
        <FortyTwoResult
          state={state}
          onRestart={handleRestart}
        />
      )}

      <CoverScreen
        phase={handoffPhase}
        toPlayerName={nextPlayer?.name ?? ''}
        onCoveringDone={onCoveringDone}
        onRevealingDone={onRevealingDone}
      />
    </div>
  );
}
