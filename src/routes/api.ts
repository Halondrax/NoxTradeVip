import express from 'express';
import { fetchMarketData } from '../services/marketData';
import { generateSignal } from '../services/signalEngine';
import { scoreSignal } from '../../server/gemini';
import { analyzeMarket, calculatePositionSize } from '../services/tradingLogic';
import { SignalType } from '../types/trading';

const router = express.Router();

router.get('/signal/:symbol', async (req, res) => {
  try {
    const { symbol } = req.params;
    const { interval = '5min' } = req.query;
    
    let querySymbol = symbol;
    if (symbol.toLowerCase() === 'gold') {
      querySymbol = 'XAU/USD';
    }

    const marketResponse = await fetchMarketData(querySymbol, interval as string);
    const signalData = await generateSignal(querySymbol, marketResponse.values);

    res.json({
      status: 'success',
      data: signalData,
      source: marketResponse.source,
      isRealTime: marketResponse.isRealTime
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: (error as Error).message
    });
  }
});

router.get('/market/:symbol', async (req, res) => {
  try {
    const { symbol } = req.params;
    const { interval = '5min' } = req.query;
    
    const marketResponse = await fetchMarketData(symbol, interval as string);
    res.json({
      status: 'success',
      values: marketResponse.values,
      source: marketResponse.source,
      isRealTime: marketResponse.isRealTime
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: (error as Error).message
    });
  }
});

export default router;
