import React from "react";
import { usePlayerStore } from "@/entities/player/model";
import { Panel } from "@/shared/ui/Panel";

export const PlayerStats: React.FC = () => {
  const { points, coins, energy } = usePlayerStore();

  return (
    <Panel>
      <h3>Stats</h3>
      <p>Points: {points}</p>
      <p>Coins: {coins}</p>
      <p>Energy: {energy}</p>

      <div className="energy-bar">
        <div
          className="energy-bar-fill"
          style={{ width: `${Math.min(energy, 100)}%` }}
        />
      </div>
    </Panel>
  );
};
