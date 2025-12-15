import React from "react";
import "./ui/mainMenu.css";
import { Link } from "react-router-dom";
import { usePlayerStore } from "@/entities/player/model";
import { Button } from "@/shared/ui/Button";

const games = [
  {
    id: "clicker",
    title: "Game 1",
    subtitle: "Clicker",
    icon: "⚡",
    path: "/clicker",
    description:
      "Кликер, где ты зарабатываешь очки, конвертируешь их в монеты и прокачиваешь энергию.",
  },
  {
    id: "drive",
    title: "Game 2",
    subtitle: "Road Drive",
    icon: "🚗",
    path: "/drive",
    description:
      "Едь по трассе, уворачивайся от машин и препятствий, зарабатывай очки за рискованные манёвры.",
  },
  {
    id: "gartic",
    title: "Game 3",
    subtitle: "Gartic / Crocodile",
    icon: "🎨",
    path: "/gartic",
    description:
      "По очереди рисуете и угадываете слова в чате. Есть дружеский и рейтинговый режимы.",
  },
];

export const MainMenuPage: React.FC = () => {
  const { points, coins, energy } = usePlayerStore();

  return (
    <div className="main-menu">
      {/* Верхняя панель со статами */}
      <header className="main-menu-header">
        <div className="header-stat-list">
          <div className="header-stat">
            <span className="header-stat-icon">🎮</span>
            <span className="header-stat-label">POINTS</span>
            <span className="header-stat-value">{points}</span>
          </div>
          <div className="header-stat">
            <span className="header-stat-icon">💰</span>
            <span className="header-stat-label">COINS</span>
            <span className="header-stat-value">{coins}</span>
          </div>
          <div className="header-stat">
            <span className="header-stat-icon">⚡</span>
            <span className="header-stat-label">ENERGY</span>
            <div className="header-energy-bar">
              <div
                className="header-energy-bar-fill"
                style={{ width: `${Math.min(energy, 100)}%` }}
              />
            </div>
          </div>
        </div>
      </header>

      {/* Заголовок */}
      <h1 className="main-menu-title">Mini Games</h1>

      {/* Карточки игр */}
      <div className="game-card-layout">
        {games.map((game) => (
          <Link key={game.id} to={game.path} className="game-card">
            <div className="game-card-inner">
              <div className="game-card-icon">{game.icon}</div>

              <div className="game-card-text">
                <div className="game-card-title">{game.title}</div>
                <div className="game-card-subtitle">{game.subtitle}</div>
              </div>

              <Button className="game-card-button">PLAY</Button>

              {/* Описание, которое проявляется по hover */}
              <div className="game-card-description">
                <p>{game.description}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};
