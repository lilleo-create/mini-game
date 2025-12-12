import { create } from 'zustand';
import type { PlayerState } from './player.types';
import { convertPoints } from './lib/converters';

const INITIAL_PLAYER_STATE = {
  points: 0,
  coins: 0,
  energy: 100,
};

export const usePlayerStore = create<PlayerState>((set) => ({
  ...INITIAL_PLAYER_STATE,

  addPoints: (value) =>
    set((state) => ({
      points: state.points + value,
    })),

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
      if (state.coins < cost) {
        // монет не хватает — ничего не меняем
        return state;
      }

      return {
        energy: state.energy + energyGain,
        coins: state.coins - cost,
      };
    }),

  reset: () => ({ ...INITIAL_PLAYER_STATE }),
}));
