import React from "react";
import { PlayerStats } from "@/widgets/PlayerStats";
import { ClickCube } from "@/features/clicker/ui/ClickCube";
import { Panel } from "@/shared/ui/Panel";
import { Button } from "@/shared/ui/Button";
import { usePlayerStore } from "@/entities/player/model";

export const GameClickerPage: React.FC = () => {
  const convertPointsToCoins = usePlayerStore((s) => s.convertPointsToCoins);

  const CONVERT_RATE = 100;

  return (
    <div className="clicker-layout">
      <div className="clicker-header">
        <h2>Clicker</h2>
      </div>

      <PlayerStats />

      <div className="clicker-cube-wrapper">
        <ClickCube />
      </div>

      <Panel>
        <h3>Actions</h3>

        <Button onClick={() => convertPointsToCoins(CONVERT_RATE)}>
          Convert Points → Coins
        </Button>

        <Button disabled>Upgrade Energy (Soon)</Button>
      </Panel>
    </div>
  );
};
