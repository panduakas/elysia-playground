export interface TradingStrategy {
  generateSignal(prices: number[]): 'buy' | 'sell' | 'hold';
}
