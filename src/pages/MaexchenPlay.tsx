import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import type { GameConfig } from '../types/common';
import { useMaexchen } from '../hooks/useMaexchen';
import { usePassAndPlay } from '../hooks/usePassAndPlay';
import CoverScreen from '../components/ui/CoverScreen';
import GameHeader from '../components/ui/GameHeader';
import PlayerBadge from '../components/ui/PlayerBadge';
import LifeBar from '../components/ui/LifeBar';
import MaexchenRoll from '../components/maexchen/MaexchenRoll';
import MaexchenChallenge from '../components/maexchen/MaexchenChallenge';
import MaexchenReveal from '../components/maexchen/MaexchenReveal';

export default function MaexchenPlay() {
  const navigate = useNavigate();
  const location = useLocation();
  const config = location.state as GameConfig | null;

  useEffect(() => {
    if (!config) navigate('/maexchen/setup', { replace: true });
  }, [config, navigate]);

  const { state, roll, confirmPass, advanceToChallenge, glauben, aufdecken, applyLoss } = useMaexchen(config?.players ?? []);

  const passAndPlay = usePassAndPlay({
    playerCount: state.players.length,
    onHandoffComplete: () => {
      advanceToChallenge();
    },
  });

  const { phase: handoffPhase, initiateHandoff, onCoveringDone, onRevealingDone } = passAndPlay;

  if (!config) return null;

  const currentPlayer = state.players[state.currentPlayerIndex];
  const previousPlayer = state.previousPlayerIndex !== null ? state.players[state.previousPlayerIndex] : null;
  const nextPlayerIndex = (state.currentPlayerIndex + 1) % state.players.length;
  const nextPlayer = state.players[nextPlayerIndex];

  const handlePass = () => {
    confirmPass();
    initiateHandoff();
  };

  const handleGlauben = () => {
    glauben();
    // Now it's the current player's turn to roll — no handoff needed yet
  };

  const handleApplyLoss = (loserIndex: number) => {
    applyLoss(loserIndex);
  };

  // Who sees the challenge screen? The "current" player after handoff is the challenger
  const challengerIsCurrentPlayer = state.phase === 'challenge';
  const challengeTarget = challengerIsCurrentPlayer ? previousPlayer : null;

  // Game over
  if (state.phase === 'gameOver') {
    const winner = state.players.find(p => p.lives > 0);
    return (
      <div className="mobile-shell">
        <GameHeader title="Mäxchen" titleAccent="21" onBack={() => navigate('/')} />
        <div className="game-content game-content-center" style={{ flex: 1, justifyContent: 'center' }}>
          <div className="result-card winner" style={{ width: '100%' }}>
            <span className="result-emoji">🏆</span>
            <span className="result-name">{winner?.name ?? '—'}</span>
            <span className="result-desc">Gewonnen! Alle anderen sind ausgeschieden.</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mobile-shell">
      <GameHeader
        title="Mäxchen"
        titleAccent="21"
        roundNumber={state.roundNumber}
        onBack={() => navigate('/')}
        right={currentPlayer && <LifeBar player={currentPlayer} compact />}
      />

      {/* Players strip */}
      <div className="players-strip">
        {state.players.map((p, i) => (
          <div
            key={p.id}
            className={`player-card${i === state.currentPlayerIndex ? ' active' : ''}${p.lives === 0 ? ' eliminated' : ''}`}
          >
            <span className="player-card-name">{p.name}</span>
            <LifeBar player={p} compact />
          </div>
        ))}
      </div>

      {/* Active player rolling */}
      {state.phase === 'rolling' && handoffPhase === 'active' && (
        <>
          <div style={{ padding: '12px 20px 0' }}>
            <PlayerBadge name={currentPlayer.name} />
          </div>
          <MaexchenRoll
            dice={state.currentDice}
            onRoll={roll}
            onPass={handlePass}
          />
        </>
      )}

      {/* Challenge screen — next player decides */}
      {state.phase === 'challenge' && handoffPhase === 'active' && challengeTarget && (
        <>
          <div style={{ padding: '12px 20px 0' }}>
            <PlayerBadge name={currentPlayer.name} label="Du entscheidest" />
          </div>
          <MaexchenChallenge
            previousPlayer={challengeTarget}
            onGlauben={handleGlauben}
            onAufdecken={aufdecken}
          />
        </>
      )}

      {/* Reveal screen */}
      {state.phase === 'reveal' && state.lastDice && previousPlayer && (
        <MaexchenReveal
          dice={state.lastDice}
          previousPlayer={previousPlayer}
          currentPlayer={currentPlayer}
          onLoserPrev={() => handleApplyLoss(state.previousPlayerIndex!)}
          onLoserCurrent={() => handleApplyLoss(state.currentPlayerIndex)}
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
