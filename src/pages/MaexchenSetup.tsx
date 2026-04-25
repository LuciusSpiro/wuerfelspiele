import { useNavigate } from 'react-router-dom';
import type { Player } from '../types/common';
import PlayerSetup from '../components/setup/PlayerSetup';

export default function MaexchenSetup() {
  const navigate = useNavigate();

  const handleStart = (players: Player[]) => {
    navigate('/maexchen/play', { state: { players } });
  };

  return (
    <PlayerSetup
      gameTitle="Mäxchen"
      gameTitleAccent="21"
      livesLabel="Leben"
      defaultLives={3}
      onStart={handleStart}
      onBack={() => navigate('/')}
    />
  );
}
