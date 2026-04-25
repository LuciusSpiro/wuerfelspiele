import { useNavigate } from 'react-router-dom';

interface GameInfo {
  path: string;
  icon: string;
  name: string;
  description: string;
  tags: string[];
}

const GAMES: GameInfo[] = [
  {
    path: '/maexchen/setup',
    icon: '🎲',
    name: 'Mäxchen',
    description: 'Würfle heimlich und sage einen Wert an — der höher sein muss als der vorherige. Lügst du? Wirst du erwischt?',
    tags: ['2–8 Spieler', 'Bluffen', 'Würfelbecher'],
  },
  {
    path: '/421/setup',
    icon: '🎯',
    name: '421',
    description: 'Würfle mit drei Würfeln und behalte die besten. Wer das schlechteste Blatt hat, verliert ein Leben.',
    tags: ['2–8 Spieler', 'Strategie', 'Halten'],
  },
  {
    path: '/42/setup',
    icon: '💰',
    name: '42 und Dreck',
    description: 'Würfle fünf Würfel und sammle Punkte. Aber Vorsicht — bei Dreck verlierst du alles, was du in dieser Runde gesammelt hast.',
    tags: ['2–8 Spieler', 'Push your luck', '5000 Punkte'],
  },
];

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-screen">
      <div className="home-header">
        <div className="home-brand">
          <em>Würfel</em>spiele
        </div>
        <div className="home-subtitle">Alle an einem Handy spielen</div>
      </div>

      <div className="home-games">
        {GAMES.map(game => (
          <button
            key={game.path}
            className="game-card"
            onClick={() => navigate(game.path)}
          >
            <div className="game-card-icon">{game.icon}</div>
            <div className="game-card-name">{game.name}</div>
            <div className="game-card-desc">{game.description}</div>
            <div className="game-card-meta">
              {game.tags.map(tag => (
                <span key={tag} className="badge neutral">{tag}</span>
              ))}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
