import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { stockLogos } from '../assets/stockLogos';

interface TickerItem {
  symbol: string;
  price: number;
  change: string;
  isPositive: boolean;
  image: string;
  decimals: number;
}

const PriceTicker = () => {
  const [prices, setPrices] = useState<TickerItem[]>([
    { symbol: 'EUR/USD', price: 1.1456, change: '+0.69%', isPositive: true, image: 'https://static.skilling.com/instruments/EURUSD.png', decimals: 4 },
    { symbol: 'GBP/USD', price: 1.3361, change: '+0.62%', isPositive: true, image: 'https://static.skilling.com/instruments/GBPUSD.png', decimals: 4 },
    { symbol: 'USD/JPY', price: 161.0152, change: '-0.94%', isPositive: false, image: 'https://static.skilling.com/instruments/USDJPY.png', decimals: 4 },
    { symbol: 'AUD/USD', price: 0.6943, change: '+0.75%', isPositive: true, image: 'https://static.skilling.com/instruments/AUDUSD.png', decimals: 4 },
    { symbol: 'USD/CAD', price: 1.4176, change: '-0.29%', isPositive: false, image: 'https://static.skilling.com/instruments/USDCAD.png', decimals: 4 },
    { symbol: 'USD/CHF', price: 0.8025, change: '-0.82%', isPositive: false, image: 'https://static.skilling.com/instruments/USDCHF.png', decimals: 4 },
    { symbol: 'NZD/USD', price: 0.5719, change: '+0.77%', isPositive: true, image: 'https://static.skilling.com/instruments/NZDUSD.png', decimals: 4 },
    { symbol: 'EUR/GBP', price: 0.8572, change: '+0.08%', isPositive: true, image: 'https://static.skilling.com/instruments/EURGBP.png', decimals: 4 },
    { symbol: 'EUR/JPY', price: 184.3754, change: '-0.29%', isPositive: false, image: 'https://static.skilling.com/instruments/EURJPY.png', decimals: 4 },
    { symbol: 'GBP/JPY', price: 215.0304, change: '-0.37%', isPositive: false, image: 'https://static.skilling.com/instruments/GBPJPY.png', decimals: 4 },
    { symbol: 'AUD/JPY', price: 111.7317, change: '-0.23%', isPositive: false, image: 'https://static.skilling.com/instruments/AUDJPY.png', decimals: 4 },
    { symbol: 'EUR/AUD', price: 1.6497, change: '-0.09%', isPositive: false, image: 'https://static.skilling.com/instruments/EURAUD.png', decimals: 4 },
    { symbol: 'EUR/CAD', price: 1.6237, change: '+0.39%', isPositive: true, image: 'https://static.skilling.com/instruments/EURCAD.png', decimals: 4 },
    { symbol: 'GBP/CAD', price: 1.8940, change: '+0.35%', isPositive: true, image: 'https://static.skilling.com/instruments/GBPCAD.png', decimals: 4 },
    { symbol: 'AUD/CAD', price: 0.9842, change: '+0.46%', isPositive: true, image: 'https://static.skilling.com/instruments/AUDCAD.png', decimals: 4 },
    { symbol: 'NZD/CAD', price: 0.8107, change: '+0.50%', isPositive: true, image: 'https://static.skilling.com/instruments/NZDCAD.png', decimals: 4 },
    { symbol: 'CAD/JPY', price: 113.5299, change: '-0.68%', isPositive: false, image: 'https://static.skilling.com/instruments/CADJPY.png', decimals: 4 },
    { symbol: 'CHF/JPY', price: 200.6065, change: '-0.12%', isPositive: false, image: 'https://static.skilling.com/instruments/CHFJPY.png', decimals: 4 },
    { symbol: 'EUR/CHF', price: 0.9189, change: '-0.18%', isPositive: false, image: 'https://static.skilling.com/instruments/EURCHF.png', decimals: 4 },
    { symbol: 'GBP/CHF', price: 1.0719, change: '-0.24%', isPositive: false, image: 'https://static.skilling.com/instruments/GBPCHF.png', decimals: 4 },
    { symbol: 'AUD/CHF', price: 0.5569, change: '-0.09%', isPositive: false, image: 'https://static.skilling.com/instruments/AUDCHF.png', decimals: 4 },
    { symbol: 'NZD/CHF', price: 0.4588, change: '-0.06%', isPositive: false, image: 'https://static.skilling.com/instruments/NZDCHF.png', decimals: 4 },
    { symbol: 'CAD/CHF', price: 0.5659, change: '-0.55%', isPositive: false, image: 'https://static.skilling.com/instruments/CADCHF.png', decimals: 4 },
    { symbol: 'EUR/NZD', price: 2.0026, change: '-0.11%', isPositive: false, image: 'https://static.skilling.com/instruments/EURNZD.png', decimals: 4 },
    { symbol: 'GBP/NZD', price: 2.3359, change: '-0.16%', isPositive: false, image: 'https://static.skilling.com/instruments/GBPNZD.png', decimals: 4 },
    { symbol: 'ZAR/USD', price: 0.0000, change: '+0.00%', isPositive: true, image: 'https://responsive.fxempire.com/v7/_fx-ui-mfe_/currencies/production/zar-usd.svg', decimals: 4 },
    { symbol: 'RUB/USD', price: 0.0000, change: '+0.00%', isPositive: true, image: 'https://responsive.fxempire.com/v7/_fx-ui-mfe_/currencies/production/rub-usd.svg', decimals: 4 },
    { symbol: 'BTC/USD', price: 61594.38, change: '+0.07%', isPositive: true, image: 'https://static.skilling.com/instruments/BTCUSD.png', decimals: 2 },
    { symbol: 'ETH/USD', price: 1721.10, change: '+1.23%', isPositive: true, image: 'https://cdn-icons-png.flaticon.com/128/14446/14446159.png', decimals: 2 },
    { symbol: 'SOL/USD', price: 80.9332, change: '+0.27%', isPositive: true, image: 'https://static.skilling.com/instruments/SOLUSD.png', decimals: 4 },
    { symbol: 'XRP/USD', price: 1.0998, change: '+1.10%', isPositive: true, image: 'https://static.skilling.com/instruments/XRPUSD.png', decimals: 4 },
    { symbol: 'ADA/USD', price: 0.1674, change: '+3.65%', isPositive: true, image: 'https://static.skilling.com/instruments/ADAUSD.png', decimals: 4 },
    { symbol: 'DOGE/USD', price: 0.0749, change: '+1.02%', isPositive: true, image: 'https://static.skilling.com/instruments/DOGEUSD.png', decimals: 4 },
    { symbol: 'SHIB/USD', price: 0.0000, change: '-0.47%', isPositive: false, image: 'https://static.skilling.com/instruments/SHIBUSD.png', decimals: 4 },
    { symbol: 'LINK/USD', price: 7.7862, change: '+0.53%', isPositive: true, image: 'https://static.skilling.com/instruments/LINKUSD.png', decimals: 4 },
    { symbol: 'UNI/USD', price: 3.2092, change: '+0.94%', isPositive: true, image: 'https://static.skilling.com/instruments/UNIUSD.png', decimals: 4 },
    { symbol: 'QNT/USD', price: 67.6130, change: '+0.07%', isPositive: true, image: 'https://cdn-icons-png.flaticon.com/128/15301/15301746.png', decimals: 4 },
    { symbol: 'TRX/USD', price: 0.3196, change: '+0.66%', isPositive: true, image: 'https://static.skilling.com/instruments/TRXUSD.png', decimals: 4 },
    { symbol: 'BNB/USD', price: 562.1397, change: '+0.59%', isPositive: true, image: 'https://static.skilling.com/instruments/BNBUSD.png', decimals: 4 },
    { symbol: 'TON/USD', price: 1.5996, change: '-0.19%', isPositive: false, image: 'https://images.seeklogo.com/logo-png/44/1/toncoin-ton-logo-png_seeklogo-440335.png', decimals: 4 },
    { symbol: 'XAU/USD', price: 4188.52, change: '+1.84%', isPositive: true, image: 'https://static.skilling.com/instruments/XAUUSD.png', decimals: 2 },
    { symbol: 'NASDAQ', price: 20264.85, change: '+1.20%', isPositive: true, image: 'https://i.postimg.cc/Dw1ZfWD4/Nasdaq.png', decimals: 2 },
    { symbol: 'AAPL', price: 189.43, change: '+0.54%', isPositive: true, image: 'https://i.postimg.cc/G233LXwp/Apple.png', decimals: 2 },
    { symbol: 'NVIDIA', price: 884.55, change: '+2.14%', isPositive: true, image: stockLogos.nvda, decimals: 2 },
    { symbol: 'GOOG', price: 174.45, change: '+1.10%', isPositive: true, image: 'https://i.postimg.cc/VvcR00gK/Google.png', decimals: 2 },
    { symbol: 'MSFT', price: 412.33, change: '+0.88%', isPositive: true, image: stockLogos.msft, decimals: 2 },
    { symbol: 'AMZN', price: 178.22, change: '+1.35%', isPositive: true, image: stockLogos.amzn, decimals: 2 },
    { symbol: 'TSLA', price: 198.44, change: '-0.45%', isPositive: false, image: 'https://i.postimg.cc/HLNHmd2h/Tesla.png', decimals: 2 },
    { symbol: 'META', price: 489.12, change: '+1.75%', isPositive: true, image: stockLogos.meta, decimals: 2 },
    { symbol: 'SPCX', price: 104.50, change: '+3.20%', isPositive: true, image: stockLogos.spacex, decimals: 2 }
  ]);

  // Load the real gold price from the market-data function
  useEffect(() => {
    const loadGold = async () => {
      try {
        const r = await fetch('/api/market-data?symbol=XAU%2FUSD&interval=1day');
        const j = await r.json();
        const values = j.values || [];
        const last = parseFloat(values[0]?.close);
        const prevClose = parseFloat(values[1]?.close);
        if (!(last > 1000)) return;
        const pct = prevClose > 0 ? ((last - prevClose) / prevClose) * 100 : 0;
        setPrices(prev => prev.map(item => item.symbol === 'XAU/USD'
          ? { ...item, price: last, change: `${pct >= 0 ? '+' : ''}${pct.toFixed(2)}%`, isPositive: pct >= 0 }
          : item));
      } catch {
        // keep the existing value
      }
    };
    loadGold();
    const id = setInterval(loadGold, 60000);
    return () => clearInterval(id);
  }, []);

  // Simulate small price movements
  useEffect(() => {
    const interval = setInterval(() => {
      setPrices(prev => prev.map(item => {
        if (item.price === 0) return item; // Keep zero prices static as specified
        const movement = (Math.random() - 0.5) * 0.0006;
        const newPrice = item.price * (1 + movement);
        return {
          ...item,
          price: newPrice
        };
      }));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Concatenate for seamless marquee loop
  const tickerItems = [...prices, ...prices];

  return (
    <div className="fixed bottom-0 left-0 right-0 w-full bg-bg-base/40 backdrop-blur-xl border-t border-white/5 h-12 overflow-hidden z-50 flex items-center">
      {/* Edge Fades */}
      <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-bg-base/90 to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-bg-base/90 to-transparent z-10 pointer-events-none" />
      
      <motion.div 
        className="flex whitespace-nowrap gap-16 px-16"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ 
          duration: 90, 
          repeat: Infinity, 
          ease: "linear" 
        }}
      >
        {tickerItems.map((item, idx) => (
          <div key={`${item.symbol}-${idx}`} className="flex items-center gap-3">
            <img 
              className="w-5 h-5 rounded-full object-cover" 
              alt={item.symbol} 
              referrerPolicy="no-referrer" 
              src={item.image} 
            />
            <div className="flex flex-col">
              <span className="text-[9px] text-gray-400 font-mono tracking-wider">{item.symbol}</span>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-text-main font-mono">
                  {item.price.toLocaleString(undefined, { 
                    minimumFractionDigits: item.decimals,
                    maximumFractionDigits: item.decimals
                  })}
                </span>
                <span className={`text-xs font-bold font-mono ${item.isPositive ? 'text-green-400' : 'text-red-400'}`}>
                  {item.change}
                </span>
              </div>
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default PriceTicker;
