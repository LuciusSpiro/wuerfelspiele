import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import type { GameConfig } from '../types/common';
import { use421 } from '../hooks/use421';
import { usePassAndPlay } from '../hooks/usePassAndPlay';
import CoverScreen from '../components/ui/CoverScreen';
import GameHeader from '../components/ui/GameHeader';
import PlayerBadge from '../components/ui/PlayerBadge';
import LifeBar from '../components/ui/LifeBar';
import Game421Roll from '../components/game421/Game421Roll';
import Game421Result from '../components/game421/Game421Result';

export default function Game421Play() {
  const navigate = useNavigate();
  const location = useLocation();
  const config = location.state as GameConfig | null;

  useEffect(() => {
    if (!config) navigate('/421/setup', { replace: true });
  }, [config, navigate]);

  const game = use421(config?.players ?? []);
  const { state, dice, held, rolling, rollsUsed, rollDice, toggleHeld, finishTurn, applyRoundResult } = game;

  // First player is immediately ready; after each handoff the new player must confirm
  const [playerReady, setPlayerReady] = useState(true);

  const passAndPlay = usePassAndPlay({
    playerCount: state.players.filter(p => p.lives > 0).length,
    onHandoffComplete: () => {
      setPlayerReady(false);
    },
  });

  const { phase: handoffPhase, nextPlayerIndex, initiateHandoff, onCoveringDone, onRevealingDone, resetToPlayer } = passAndPlay;

  if (!config) return null;

  const currentPlayer = state.players[state.currentRollerIndex];
  const nextAliveIdx = state.players.findIndex((p, i) => i !== state.currentRollerIndex && p.lives > 0);
  const nextPlayer = nextAliveIdx >= 0 ? state.players[nextAliveIdx] : state.players[nextPlayerIndex];

  const handleFinishTurn = () => {
    finishTurn();
    if (state.rolls.length + 1 < state.players.filter(p => p.lives > 0).length) {
      initiateHandoff();
    }
  };

  const handleApplyResult = () => {
    applyRoundResult();
    resetToPlayer(0);
    setPlayerReady(true);
  };

  const showRoll = state.phase === 'playerRolling' && handoffPhase === 'active' && playerReady;
  const showReady = state.phase === 'playerRolling' && handoffPhase === 'active' && !playerReady;

  return (
    <div className="mobile-shell">
      <GameHeader
        title="421"
        roundNumber={state.roundNumber}
        onBack={() => navigate('/')}
        right={currentPlayer && <LifeBar player={currentPlayer} compact />}
      />

      <div className="players-strip">
        {state.players.map((p, i) => (
          <div key={p.id} className={`player-card${i === state.currentRollerIndex && state.phase === 'playerRolling' ? ' active' : ''}${p.lives === 0 ? ' eliminated' : ''}`}>
            <span className="player-card-name">{p.name}</span>
            <LifeBar player={p} compact />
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

      {/* Player badge above dice when rolling */}
      {showRoll && currentPlayer && (
        <div style={{ padding: '12px 20px 0' }}>
          <PlayerBadge name={currentPlayer.name} />
        </div>
      )}

      {showRoll && (
        <Game421Roll
          dice={dice}
          held={held}
          rolling={rolling}
          rollsUsed={rollsUsed}
          onRoll={rollDice}
          onToggleHeld={toggleHeld}
          onFinish={handleFinishTurn}
        />
      )}

      {(state.phase === 'roundResult' || state.phase === 'gameOver') && (
        <Game421Result
          state={state}
          onContinue={handleApplyResult}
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
