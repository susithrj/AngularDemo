/**
 * Shared shape for a stock (used by StockList, StockCard, StockDetail).
 */
export interface Stock {
  id: number;
  symbol: string;
  name: string;
  price: number;
  change?: number; // optional % change
}
