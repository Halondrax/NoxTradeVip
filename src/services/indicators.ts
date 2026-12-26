import { RSI, SMA, MACD, ATR } from 'technicalindicators';

export const calculateIndicators = (highs: number[], lows: number[], closes: number[]) => {
  if (closes.length < 30) { // Enough data for SMA 20, RSI 14, and ATR 14
    return { rsi: null, sma: null, macd: null, atr: null };
  }

  const rsiValues = RSI.calculate({
    values: closes,
    period: 14
  });

  const smaValues = SMA.calculate({
    values: closes,
    period: 20
  });

  const macdValues = MACD.calculate({
    values: closes,
    fastPeriod: 12,
    slowPeriod: 26,
    signalPeriod: 9,
    SimpleMAOscillator: false,
    SimpleMASignal: false
  });

  const atrValues = ATR.calculate({
    high: highs,
    low: lows,
    close: closes,
    period: 14
  });

  return {
    rsi: rsiValues[rsiValues.length - 1],
    sma: smaValues[smaValues.length - 1],
    macd: macdValues[macdValues.length - 1],
    atr: atrValues[atrValues.length - 1],
    prevRsi: rsiValues[rsiValues.length - 2],
    prevSma: smaValues[smaValues.length - 2]
  };
};
