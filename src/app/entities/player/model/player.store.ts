import { create } from "zustand";
import type { PlayerState } from "./player.types";
import { convertPoints } from "./lib/converters";

const INITIAL_PLAYER_STATE: PlayerState = {
  points: 0,
  coins: 0,
  energy: 100,
  maxEnergy: 100,
  addPoints: () => {},
  spendEnergy: () => {},
  convertPointsToCoins: () => {},
  upgradeEnergy: () => {},
  reset: () => {},
};

export const usePlayerStore = create<PlayerState>((set, get) => ({
  ...INITIAL_PLAYER_STATE,

  addPoints: (value) =>
    set((state) => ({
      points: state.points + value,
    })),

  spendEnergy: (value) =>
    set((state) => {
      const nextEnergy = Math.max(state.energy - value, 0);
      return { energy: nextEnergy };
    }),

  convertPointsToCoins: (rate) =>
    set((state) => {
      const { coinsToAdd, leftoverPoints } = convertPoints(state.points, rate);

      return {
        coins: state.coins + coinsToAdd,
        points: leftoverPoints,
      };
    }),

  upgradeEnergy: (cost, energyGain) =>
    set((state) => {
      if (state.coins < cost) return state;

      const nextMax = state.maxEnergy + energyGain;
      const nextEnergy = Math.min(state.energy + energyGain, nextMax);

      return {
        coins: state.coins - cost,
        maxEnergy: nextMax,
        energy: nextEnergy,
      };
    }),

  reset: () => set(() => INITIAL_PLAYER_STATE),
}));
