import { useNavigate } from 'react-router-dom';
import type { Player } from '../types/common';
import PlayerSetup from '../components/setup/PlayerSetup';

export default function FortyTwoSetup() {
  const navigate = useNavigate();

  const handleStart = (players: Player[]) => {
    navigate('/42/play', { state: { players } });
  };

  return (
    <PlayerSetup
      gameTitle="42 und Dreck"
      livesLabel="Punkte zum Ziel"
      defaultLives={3}
      onStart={handleStart}
      onBack={() => navigate('/')}
    />
  );
}
