import { RSI, MACD, EMA, ATR } from 'technicalindicators';
import { Candle, Signal, SignalType } from '../types/trading';

/**
 * Technical Analysis Engine for Professional Grade Trading
 */
export const analyzeMarket = (candles: Candle[], bias: 'BULLISH' | 'BEARISH' | 'NEUTRAL'): Signal => {
  if (candles.length < 200) return { sig: SignalType.WAIT, tp1: 0, tp2: 0, tp3: 0, sl: 0 };

  const closes = candles.map(c => c.close);
  const highs = candles.map(c => c.high);
  const lows = candles.map(c => c.low);

  // Indicators
  const rsi = RSI.calculate({ values: closes, period: 14 });
  const macd = MACD.calculate({ 
    values: closes, 
    fastPeriod: 12, 
    slowPeriod: 26, 
    signalPeriod: 9,
    SimpleMAOscillator: false,
    SimpleMASignal: false
  });
  const ema50 = EMA.calculate({ values: closes, period: 50 });
  const ema200 = EMA.calculate({ values: closes, period: 200 });
  const atr = ATR.calculate({ high: highs, low: lows, close: closes, period: 14 });

  const lastPrice = closes[closes.length - 1];
  const lastRSI = rsi[rsi.length - 1];
  const lastMACD = macd[macd.length - 1];
  const lastEMA50 = ema50[ema50.length - 1];
  const lastEMA200 = ema200[ema200.length - 1];
  const lastATR = atr[atr.length - 1];

  // Logic Conditions
  const isAboveEMAs = lastPrice > lastEMA50 && lastPrice > lastEMA200;
  const isBelowEMAs = lastPrice < lastEMA50 && lastPrice < lastEMA200;
  const macdCrossOver = lastMACD.MACD! > lastMACD.signal!;
  const macdCrossUnder = lastMACD.MACD! < lastMACD.signal!;

  // Risk Calculation (ATR Based)
  const slDistance = lastATR * 2;
  
  if (bias === 'BULLISH' && isAboveEMAs && macdCrossOver && lastRSI < 70) {
    const sl = lastPrice - slDistance;
    const risk = lastPrice - sl;
    return {
      sig: SignalType.BUY,
      sl,
      tp1: lastPrice + risk * 2.0,
      tp2: lastPrice + risk * 3.5,
      tp3: lastPrice + risk * 5.0,
      confidence: 85 // Base confidence before AI layer
    };
  }

  if (bias === 'BEARISH' && isBelowEMAs && macdCrossUnder && lastRSI > 30) {
    const sl = lastPrice + slDistance;
    const risk = sl - lastPrice;
    return {
      sig: SignalType.SELL,
      sl,
      tp1: lastPrice - risk * 2.0,
      tp2: lastPrice - risk * 3.5,
      tp3: lastPrice - risk * 5.0,
      confidence: 85
    };
  }

  return { sig: SignalType.WAIT, tp1: 0, tp2: 0, tp3: 0, sl: 0 };
};

/**
 * Calculates Position Size based on Risk Management Rules
 */
export const calculatePositionSize = (balance: number, riskPercent: number, entry: number, stopLoss: number) => {
  const riskAmount = balance * (riskPercent / 100);
  const stopLossDistance = Math.abs(entry - stopLoss);
  if (stopLossDistance === 0) return 0;
  return riskAmount / stopLossDistance;
};
