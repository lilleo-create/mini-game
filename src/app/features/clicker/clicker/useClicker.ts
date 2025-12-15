import { usePlayerStore } from "@/entities/player/model";

const POINTS_PER_CLICK = 10;
const ENERGY_PER_CLICK = 2;

export function useClicker() {
  const points = usePlayerStore((s) => s.points);
  const energy = usePlayerStore((s) => s.energy);
  const maxEnergy = usePlayerStore((s) => s.maxEnergy);
  const addPoints = usePlayerStore((s) => s.addPoints);
  const spendEnergy = usePlayerStore((s) => s.spendEnergy);

  const canClick = energy >= ENERGY_PER_CLICK;

  const handleClick = () => {
    if (!canClick) return;
    spendEnergy(ENERGY_PER_CLICK);
    addPoints(POINTS_PER_CLICK);
  };

  return {
    points,
    energy,
    maxEnergy,
    canClick,
    click: handleClick,
  };
}
