export interface Candle {
  datetime: string;
  open: number;
  high: number;
  low: number;
  close: number;
}

export interface Signal {
  sig: "BUY" | "SELL" | "WAIT" | "NO DATA";
  entry: number;
  tp: number;
  tp2?: number;
  sl: number;
}

export interface CardData {
  df: Candle[] | null;
  bias: string;
  signal: Signal;
  bid: number | null;
  ask: number | null;
  spread: number | null;
  change24h: number | null;
  source?: string;
  isRealTime?: boolean;
}

export interface SymbolConfig {
  id: string;
  short: string;
  type: string;
  jpy: boolean;
  logo: string;
}
