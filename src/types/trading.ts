export interface Candle {
  datetime: string;
  open: number;
  high: number;
  low: number;
  close: number;
}

export enum SignalType {
  BUY = 'BUY',
  SELL = 'SELL',
  WAIT = 'WAIT',
  NO_DATA = 'NO DATA'
}

export interface Signal {
  sig: SignalType;
  tp1: number;
  tp2: number;
  tp3: number;
  sl: number;
  confidence?: number;
  reasoning?: string;
}

export interface Trade {
  id?: string;
  userId: string;
  symbol: string;
  type: 'BUY' | 'SELL';
  status: 'OPEN' | 'CLOSED' | 'CANCELLED';
  entryPrice: number;
  tp1: number;
  tp2: number;
  tp3: number;
  sl: number;
  exitPrice?: number;
  pnl?: number;
  riskAmount: number;
  positionSize: number;
  timestamp: string;
  closedAt?: string;
}

export interface BotConfig {
  isTradingEnabled: boolean;
  maxRiskPerTrade: number; // 0.5 - 1.0%
  dailyMaxDrawdown: number;
  weeklyMaxDrawdown: number;
  minRR: number;
}

export interface PerformanceMetrics {
  balance: number;
  equity: number;
  dayPnL: number;
  weekPnL: number;
  winRate: number;
  profitFactor: number;
  maxDrawdown: number;
  sharpeRatio: number;
  avgRR: number;
}
