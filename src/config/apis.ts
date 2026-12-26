export const apiConfig = {
  luxalgo: {
    baseUrl: 'https://api.gold-api.com/price/XAU/USD',
  },
  bybit: {
    apiKey: process.env.BYBIT_API_KEY || '',
    apiSecret: process.env.BYBIT_API_SECRET || '',
    baseUrl: 'https://api.bybit.com',
  },
  // Fallback / Public APIs
  OANDA: {
    baseUrl: 'https://scanner.tradingview.com/symbol?symbol=OANDA%3AXAUUSD&fields=bid,ask,lp,update_mode,change,change_abs,volume,market_cap,pe_ratio,dividend_yield,earnings_per_share,earnings_per_share_growth,earnings_per_share_ttm,earnings_per_share_fy1,earnings_per_share_fy2,earnings_per_share_fy3,earnings_per_share_fy4,earnings_per_share_fy5,earnings_per_share_fy6,earnings_per_share_fy7,earnings_per_share_fy8,earnings_per_share_fy9,earnings_per_share_fy10',
  },
  binance: {
    // Public market-data host. api.binance.com rejects US servers (HTTP 451), where our functions run.
    baseUrl: 'https://data-api.binance.vision/api/v3/klines',
  },
  yahooFinance: {
    baseUrl: 'https://query1.finance.yahoo.com/v8/finance/chart',
  }
};

export const marketSettings = {
  cacheTTL: 30, // 30 seconds
  requestTimeout: 10000, // 10 seconds
  retryAttempts: 2,
};
