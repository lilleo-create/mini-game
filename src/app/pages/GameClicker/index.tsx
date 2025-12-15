import React from "react";
import "./ui/clicker.css";
import { usePlayerStore } from "@/entities/player/model";
import { PlayerStats } from "@/widgets/PlayerStats";
import { ClickCube } from "@/features/clicker/ui/ClickCube";
import { Panel } from "@/shared/ui/Panel";
import { Button } from "@/shared/ui/Button";
import fighterImg from "@/shared/assets/fighter.png";

export const GameClickerPage: React.FC = () => {
  const convertPointsToCoins = usePlayerStore((s) => s.convertPointsToCoins);
  const upgradeEnergy = usePlayerStore((s) => s.upgradeEnergy);

  const points = usePlayerStore((s) => s.points);
  const coins = usePlayerStore((s) => s.coins);
  const energy = usePlayerStore((s) => s.energy);

  const CONVERT_RATE = 100;
  const ENERGY_UPGRADE_COST = 50;
  const ENERGY_UPGRADE_GAIN = 10;

  return (
    <div className="clicker-page">
      <header className="clicker-topbar">
        <div className="header-pill header-pill--wide" />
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

      <main className="clicker-main">
        <section className="clicker-main-left">
          <h2 className="clicker-title">Clicker – Airplane</h2>
          <div className="clicker-airplane-wrap">
            <ClickCube imageSrc={fighterImg} />
          </div>
        </section>

        <section className="clicker-main-right">
          <Panel>
            <h3>Actions</h3>
            <div className="clicker-actions">
              <Button onClick={() => convertPointsToCoins(CONVERT_RATE)}>
                Convert Points → Coins
              </Button>

              <Button
                onClick={() => upgradeEnergy(ENERGY_UPGRADE_COST, ENERGY_UPGRADE_GAIN)}
                disabled={coins < ENERGY_UPGRADE_COST}
              >
                Upgrade Energy ({ENERGY_UPGRADE_COST} coins)
              </Button>

              <p className="clicker-hint">
                Каждый клик самолёта тратит энергию и даёт очки. Собирай очки, чтобы
                конвертировать их в монеты и прокачивать энергию.
              </p>
            </div>
          </Panel>

          <PlayerStats />
        </section>
      </main>
    </div>
  );
};
