export interface Player {
  points: number;
  coins: number;
  energy: number;
}

export interface PlayerState extends Player {
  addPoints: (value: number) => void;
  convertPointsToCoins: (rate: number) => void;
  upgradeEnergy: (cost: number, energyGain: number) => void;
  reset: () => void;
}
