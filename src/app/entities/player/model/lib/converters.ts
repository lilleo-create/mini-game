export function convertPoints(
  points: number,
  rate: number
): { coinsToAdd: number; leftoverPoints: number } {
  if (rate <= 0) {
    throw new Error("Rate must be positive");
  }

  const coinsToAdd = Math.floor(points / rate);
  const leftoverPoints = points % rate;

  return { coinsToAdd, leftoverPoints };
}
