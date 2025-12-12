import React from "react";
import { usePlayerStore } from "@/entities/player/model";

export const ClickCube: React.FC = () => {
  const points = usePlayerStore((s) => s.points);
  const addPoints = usePlayerStore((s) => s.addPoints);

  return (
    <div className="clicker-cube" onClick={() => addPoints(1)}>
      {points}
    </div>
  );
};
