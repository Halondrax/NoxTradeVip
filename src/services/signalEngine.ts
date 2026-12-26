import { Candle } from './marketData';
import { calculateIndicators } from './indicators';

export interface TradingSignal {
  symbol: string;
  signal: 'BUY' | 'SELL' | 'NEUTRAL';
  price: number;
  takeProfit: number | null;
  stopLoss: number | null;
  indicators: {
    rsi: number | null;
    sma: number | null;
    macd: any | null;
    atr: number | null;
  };
  timestamp: string;
  logic: string;
}

export const generateSignal = async (symbol: string, candles: Candle[]): Promise<TradingSignal> => {
  const closes = candles.map(c => c.close);
  const highs = candles.map(c => c.high);
  const lows = candles.map(c => c.low);
  
  const currentPrice = closes[closes.length - 1];
  const indicators = calculateIndicators(highs, lows, closes);

  let signal: 'BUY' | 'SELL' | 'NEUTRAL' = 'NEUTRAL';
  let logic = 'No clear trend or reversal detected.';
  let takeProfit: number | null = null;
  let stopLoss: number | null = null;

  const { rsi, sma, macd, atr } = indicators;

  if (rsi !== null && sma !== null && atr !== null) {
    // Risk Management Parameters
    const RISK_REWARD_RATIO = 2.0; // 1:2 Risk/Reward
    const ATR_MULTIPLIER = 2.0;     // 2x ATR for Stop Loss

    // BUY conditions: RSI < 30 (oversold) AND price above SMA AND trend is bullish
    if (rsi < 30 && currentPrice > sma) {
      signal = 'BUY';
      logic = 'RSI is oversold (< 30) while price remains above SMA 20, suggesting a bullish correction.';
      
      // Calculate TP/SL
      stopLoss = currentPrice - (atr * ATR_MULTIPLIER);
      const riskAmount = currentPrice - stopLoss;
      takeProfit = currentPrice + (riskAmount * RISK_REWARD_RATIO);
    } 
    // SELL conditions: RSI > 70 (overbought) AND price below SMA AND trend is bearish
    else if (rsi > 70 && currentPrice < sma) {
      signal = 'SELL';
      logic = 'RSI is overbought (> 70) while price remains below SMA 20, suggesting a bearish continuation/rejection.';
      
      // Calculate TP/SL
      stopLoss = currentPrice + (atr * ATR_MULTIPLIER);
      const riskAmount = stopLoss - currentPrice;
      takeProfit = currentPrice - (riskAmount * RISK_REWARD_RATIO);
    }

    // Optional MACD confirmation
    if (macd && signal !== 'NEUTRAL') {
      const isMacdConfirm = (signal === 'BUY' && macd.MACD > macd.signal) || (signal === 'SELL' && macd.MACD < macd.signal);
      if (isMacdConfirm) {
        logic += ' MACD crossover confirms momentum.';
      }
    }
  }

  return {
    symbol,
    signal,
    price: currentPrice,
    takeProfit,
    stopLoss,
    indicators: { rsi, sma, macd, atr },
    timestamp: new Date().toISOString(),
    logic
  };
};
