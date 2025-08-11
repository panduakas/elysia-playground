import TradingSignal from '../models/TradingSignal';
import { getLatestPrices } from './price.service';
import { MovingAverageStrategy } from '../strategies/movingAverage.strategy';
import { RsiStrategy } from '../strategies/rsi.strategy';

export const generateSignal = async (predictedPrice: number) => {
  const prices = await getLatestPrices(50);

  const maStrategy = new MovingAverageStrategy(10, 20);
  const rsiStrategy = new RsiStrategy(14);

  const maSignal = maStrategy.generateSignal(prices.map((p) => p.price));
  const rsiSignal = rsiStrategy.generateSignal(prices.map((p) => p.price));

  // Simple ensemble: if both strategies agree, take that signal.
  // Otherwise, hold.
  let finalSignal = 'hold';
  if (maSignal === 'buy' && rsiSignal === 'buy') {
    finalSignal = 'buy';
  } else if (maSignal === 'sell' && rsiSignal === 'sell') {
    finalSignal = 'sell';
  }

  await TradingSignal.create({
    signal: finalSignal,
    predictedPrice,
  });

  return { signal: finalSignal, predictedPrice };
};

export const getLatestSignal = async () => {
  return TradingSignal.findOne({ order: [['timestamp', 'DESC']] });
};
