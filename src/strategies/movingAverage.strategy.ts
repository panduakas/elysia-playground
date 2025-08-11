import { TradingStrategy } from './base.strategy';

export class MovingAverageStrategy implements TradingStrategy {
  constructor(private shortPeriod: number, private longPeriod: number) {}

  generateSignal(prices: number[]): 'buy' | 'sell' | 'hold' {
    if (prices.length < this.longPeriod) return 'hold';

    const shortMA = this.calculateMA(prices, this.shortPeriod);
    const longMA = this.calculateMA(prices, this.longPeriod);

    if (shortMA > longMA) return 'buy';
    if (shortMA < longMA) return 'sell';
    return 'hold';
  }

  private calculateMA(prices: number[], period: number): number {
    const relevantPrices = prices.slice(0, period);
    const sum = relevantPrices.reduce((a, b) => a + b, 0);
    return sum / period;
  }
}
