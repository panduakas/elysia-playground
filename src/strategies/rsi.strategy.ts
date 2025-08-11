import { TradingStrategy } from './base.strategy';

export class RsiStrategy implements TradingStrategy {
  constructor(
    private period: number,
    private overbought = 70,
    private oversold = 30,
  ) {}

  generateSignal(prices: number[]): 'buy' | 'sell' | 'hold' {
    if (prices.length < this.period) return 'hold';

    const rsi = this.calculateRSI(prices);

    if (rsi > this.overbought) return 'sell';
    if (rsi < this.oversold) return 'buy';
    return 'hold';
  }

  private calculateRSI(prices: number[]): number {
    let gains = 0;
    let losses = 0;

    for (let i = 1; i < prices.length; i++) {
      const diff = prices[i] - prices[i - 1];
      if (diff >= 0) {
        gains += diff;
      } else {
        losses -= diff;
      }
    }

    const avgGain = gains / this.period;
    const avgLoss = losses / this.period;

    if (avgLoss === 0) return 100;

    const rs = avgGain / avgLoss;
    return 100 - 100 / (1 + rs);
  }
}
