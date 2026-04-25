import { useNavigate } from 'react-router-dom';
import type { Player } from '../types/common';
import PlayerSetup from '../components/setup/PlayerSetup';

export default function Game421Setup() {
  const navigate = useNavigate();

  const handleStart = (players: Player[]) => {
    navigate('/421/play', { state: { players } });
  };

  return (
    <PlayerSetup
      gameTitle="421"
      livesLabel="Leben"
      defaultLives={3}
      onStart={handleStart}
      onBack={() => navigate('/')}
    />
  );
}
