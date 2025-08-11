import { getLatestPrices } from './price.service';
import { MovingAverageStrategy } from '../strategies/movingAverage.strategy';
import { RsiStrategy } from '../strategies/rsi.strategy';
import SimulationResult from '../models/SimulationResult';

export const runSimulation = async (initialBalance: number) => {
  const prices = await getLatestPrices(1000); // Get more data for simulation
  const btcPrices = prices.sort(
    (a, b) => a.timestamp.getTime() - b.timestamp.getTime(),
  );

  let balance = initialBalance;
  let btc = 0;
  let trades = 0;
  const history = [];

  const maStrategy = new MovingAverageStrategy(10, 20);
  const rsiStrategy = new RsiStrategy(14);

  for (let i = 50; i < btcPrices.length; i++) {
    const currentPrice = btcPrices[i].price;
    const priceHistory = btcPrices.slice(0, i).map((p) => p.price);

    const maSignal = maStrategy.generateSignal(priceHistory);
    const rsiSignal = rsiStrategy.generateSignal(priceHistory);

    let finalSignal = 'hold';
    if (maSignal === 'buy' && rsiSignal === 'buy') {
      finalSignal = 'buy';
    } else if (maSignal === 'sell' && rsiSignal === 'sell') {
      finalSignal = 'sell';
    }

    if (finalSignal === 'buy' && balance > 0) {
      btc = balance / currentPrice;
      balance = 0;
      trades++;
      history.push({
        timestamp: btcPrices[i].timestamp,
        action: 'buy',
        price: currentPrice,
        balance: balance,
        btc: btc,
      });
    } else if (finalSignal === 'sell' && btc > 0) {
      balance = btc * currentPrice;
      btc = 0;
      trades++;
      history.push({
        timestamp: btcPrices[i].timestamp,
        action: 'sell',
        price: currentPrice,
        balance: balance,
        btc: btc,
      });
    }
  }

  const finalBalance = balance + btc * btcPrices[btcPrices.length - 1].price;
  const profit = finalBalance - initialBalance;

  const result = await SimulationResult.create({
    initialBalance,
    finalBalance,
    profit,
    trades,
    history,
  });

  return result;
};
