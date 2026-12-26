import React, { useState, useEffect, useRef, useMemo } from 'react';
import { 
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useLocation
} from 'react-router-dom';
import { 
  Activity, 
  Clock, 
  Globe, 
  LayoutDashboard, 
  RefreshCw, 
  TrendingUp, 
  TrendingDown, 
  ChevronDown,
  Sun,
  Moon,
  Monitor,
  Send,
  Instagram,
  Youtube,
  Music,
  ArrowLeft,
  LogOut,
  ShieldCheck,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Loader from './components/Loader';
import SocialCard from './components/SocialCard';
import PriceTicker from './components/PriceTicker';
import { stockLogos } from './assets/stockLogos';
import TrustedLogos from './components/TrustedLogos';
import CandleLoader from './components/CandleLoader';
import AssetHighlights from './components/AssetHighlights';
import SignalButtons from './components/SignalButtons';
import ContentPage from './components/ContentPage';
import ServiceOverview from './components/ServiceOverview';
import SecuritySection from './components/SecuritySection';
import ImplementationPlan from './components/ImplementationPlan';

import { Candle, Signal, CardData, SymbolConfig } from './types';

const SYMBOLS: SymbolConfig[] = [
  {id:"XAU/USD", short:"XAU", type:"Commodity", jpy:false, logo: "https://s3-symbol-logo.tradingview.com/metal/gold--big.svg"},
  {id:"XAG/USD", short:"XAG", type:"Commodity", jpy:false, logo: "https://s3-symbol-logo.tradingview.com/metal/silver--big.svg"},
  {id:"CL/USD", short:"CL", type:"Commodity", jpy:false, logo: "https://s3-symbol-logo.tradingview.com/crude-oil--big.svg"},
  

  // --- CRYPTO (33) ---
  {id:"BTC/USD", short:"BTC", type:"Crypto", jpy:false, logo: "https://s3-symbol-logo.tradingview.com/crypto/XTVCBTC--big.svg"},
  {id:"XAUT/USD", short:"XAUT", type:"Crypto", jpy:false, logo: "https://s3-symbol-logo.tradingview.com/crypto/XTVCXAUT--big.svg"},
  {id:"ETH/USD", short:"ETH", type:"Crypto", jpy:false, logo: "https://s3-symbol-logo.tradingview.com/crypto/XTVCETH--big.svg"},
  {id:"SOL/USD", short:"SOL", type:"Crypto", jpy:false, logo: "https://s3-symbol-logo.tradingview.com/crypto/XTVCSOL--big.svg"},
  {id:"XRP/USD", short:"XRP", type:"Crypto", jpy:false, logo: "https://s3-symbol-logo.tradingview.com/crypto/XTVCXRP--big.svg"},
  {id:"BNB/USD", short:"BNB", type:"Crypto", jpy:false, logo: "https://s3-symbol-logo.tradingview.com/crypto/XTVCBNB--big.svg"},
  {id:"XLM/USD", short:"XLM", type:"Crypto", jpy:false, logo: "https://s3-symbol-logo.tradingview.com/crypto/XTVCXLM--big.svg"},
  {id:"DASH/USD", short:"DASH", type:"Crypto", jpy:false, logo: "https://s3-symbol-logo.tradingview.com/crypto/XTVCDASH--big.svg"},
  {id:"TRX/USD", short:"TRX", type:"Crypto", jpy:false, logo: "https://s3-symbol-logo.tradingview.com/crypto/XTVCTRX--big.svg"},
  {id:"DOGE/USD", short:"DOGE", type:"Crypto", jpy:false, logo: "https://s3-symbol-logo.tradingview.com/crypto/XTVCDOGE--big.svg"},
  {id:"LTC/USD", short:"LTC", type:"Crypto", jpy:false, logo: "https://s3-symbol-logo.tradingview.com/crypto/XTVCLTC--big.svg"},
  {id:"TON/USD", short:"TON", type:"Crypto", jpy:false, logo: "https://s3-symbol-logo.tradingview.com/crypto/XTVCTON--big.svg"},
  {id:"INJ/USD", short:"INJ", type:"Crypto", jpy:false, logo: "https://s3-symbol-logo.tradingview.com/crypto/XTVCINJ--big.svg"},
  {id:"UNI/USD", short:"UNI", type:"Crypto", jpy:false, logo: "https://s3-symbol-logo.tradingview.com/crypto/XTVCUNI--big.svg"},
  {id:"ICP/USD", short:"ICP", type:"Crypto", jpy:false, logo: "https://s3-symbol-logo.tradingview.com/crypto/XTVCICP--big.svg"},
  {id:"RAY/USD", short:"RAY", type:"Crypto", jpy:false, logo: "https://s3-symbol-logo.tradingview.com/crypto/XTVCRAY--big.svg"},
  {id:"POLYG/USD", short:"POLYG", type:"Crypto", jpy:false, logo: "https://s3-symbol-logo.tradingview.com/crypto/XTVCPOLYG--big.svg"},
  {id:"SUI/USD", short:"SUI", type:"Crypto", jpy:false, logo: "https://s3-symbol-logo.tradingview.com/crypto/XTVCSUI--big.svg"},
  {id:"AVAX/USD", short:"AVAX", type:"Crypto", jpy:false, logo: "https://s3-symbol-logo.tradingview.com/crypto/XTVCAVAX--big.svg"},
  {id:"ALGO/USD", short:"ALGO", type:"Crypto", jpy:false, logo: "https://s3-symbol-logo.tradingview.com/crypto/XTVCALGO--big.svg"},
  {id:"SHIB/USD", short:"SHIB", type:"Crypto", jpy:false, logo: "https://s3-symbol-logo.tradingview.com/crypto/XTVCSHIB--big.svg"},
  {id:"ADA/USD", short:"ADA", type:"Crypto", jpy:false, logo: "https://s3-symbol-logo.tradingview.com/crypto/XTVCADA--big.svg"},
  {id:"LINK/USD", short:"LINK", type:"Crypto", jpy:false, logo: "https://s3-symbol-logo.tradingview.com/crypto/XTVCLINK--big.svg"},
  {id:"QNT/USD", short:"QNT", type:"Crypto", jpy:false, logo: "https://s3-symbol-logo.tradingview.com/crypto/XTVCQNT--big.svg"},
  {id:"DOT/USD", short:"DOT", type:"Crypto", jpy:false, logo: "https://s3-symbol-logo.tradingview.com/crypto/XTVCDOT--big.svg"},
  {id:"QKC/USD", short:"QKC", type:"Crypto", jpy:false, logo: "https://s3-symbol-logo.tradingview.com/crypto/XTVCQKC--big.svg"},
  {id:"REP/USD", short:"REP", type:"Crypto", jpy:false, logo: "https://s3-symbol-logo.tradingview.com/crypto/XTVCREP--big.svg"},
  {id:"XEC/USD", short:"XEC", type:"Crypto", jpy:false, logo: "https://s3-symbol-logo.tradingview.com/crypto/XTVCXEC--big.svg"},
  {id:"NEAR/USD", short:"NEAR", type:"Crypto", jpy:false, logo: "https://s3-symbol-logo.tradingview.com/crypto/XTVCNEAR--big.svg"},
  {id:"JUPI/USD", short:"JUPI", type:"Crypto", jpy:false, logo: "https://s3-symbol-logo.tradingview.com/crypto/XTVCJUPI--big.svg"},
  {id:"PUMPF/USD", short:"PUMPF", type:"Crypto", jpy:false, logo: "https://s3-symbol-logo.tradingview.com/crypto/XTVCPUMPF--big.svg"},
  {id:"HYPEH/USD", short:"HYPEH", type:"Crypto", jpy:false, logo: "https://s3-symbol-logo.tradingview.com/crypto/XTVCHYPEH--big.svg"},
  {id:"APTO/USD", short:"APTO", type:"Crypto", jpy:false, logo: "https://s3-symbol-logo.tradingview.com/crypto/XTVCAPTO--big.svg"},

  // --- FOREX (30) ---
  {id:"EUR/USD", short:"EUR", type:"Forex", jpy:false, logo: "https://static.skilling.com/instruments/EURUSD.png"},
  {id:"USD/JPY", short:"JPY", type:"Forex", jpy:true, logo: "https://static.skilling.com/instruments/USDJPY.png"},
  {id:"GBP/USD", short:"GBP", type:"Forex", jpy:false, logo: "https://static.skilling.com/instruments/GBPUSD.png"},
  {id:"AUD/USD", short:"AUD", type:"Forex", jpy:false, logo: "https://static.skilling.com/instruments/AUDUSD.png"},
  {id:"USD/CAD", short:"CAD", type:"Forex", jpy:true, logo: "https://static.skilling.com/instruments/USDCAD.png"},
  {id:"USD/CHF", short:"CHF", type:"Forex", jpy:false, logo: "https://static.skilling.com/instruments/USDCHF.png"},
  {id:"NZD/USD", short:"NZD", type:"Forex", jpy:false, logo: "https://static.skilling.com/instruments/NZDUSD.png"},
  {id:"EUR/GBP", short:"EURGBP", type:"Forex", jpy:false, logo: "https://static.skilling.com/instruments/EURGBP.png"},
  {id:"EUR/JPY", short:"EURJPY", type:"Forex", jpy:true, logo: "https://static.skilling.com/instruments/EURJPY.png"},
  {id:"GBP/JPY", short:"GBPJPY", type:"Forex", jpy:true, logo: "https://static.skilling.com/instruments/GBPJPY.png"},
  {id:"AUD/JPY", short:"AUDJPY", type:"Forex", jpy:true, logo: "https://static.skilling.com/instruments/AUDJPY.png"},
  {id:"EUR/AUD", short:"EURAUD", type:"Forex", jpy:false, logo: "https://static.skilling.com/instruments/EURAUD.png"},
  {id:"EUR/CAD", short:"EURCAD", type:"Forex", jpy:true, logo: "https://static.skilling.com/instruments/EURCAD.png"},
  {id:"GBP/CAD", short:"GBPCAD", type:"Forex", jpy:true, logo: "https://static.skilling.com/instruments/GBPCAD.png"},
  {id:"AUD/CAD", short:"AUDCAD", type:"Forex", jpy:true, logo: "https://static.skilling.com/instruments/AUDCAD.png"},
  {id:"NZD/CAD", short:"NZDCAD", type:"Forex", jpy:true, logo: "https://static.skilling.com/instruments/NZDCAD.png"},
  {id:"CAD/JPY", short:"CADJPY", type:"Forex", jpy:true, logo: "https://static.skilling.com/instruments/CADJPY.png"},
  {id:"CHF/JPY", short:"CHFJPY", type:"Forex", jpy:true, logo: "https://static.skilling.com/instruments/CHFJPY.png"},
  {id:"EUR/CHF", short:"EURCHF", type:"Forex", jpy:false, logo: "https://static.skilling.com/instruments/EURCHF.png"},
  {id:"GBP/CHF", short:"GBPCHF", type:"Forex", jpy:false, logo: "https://static.skilling.com/instruments/GBPCHF.png"},
  {id:"AUD/CHF", short:"AUDCHF", type:"Forex", jpy:false, logo: "https://static.skilling.com/instruments/AUDCHF.png"},
  {id:"NZD/CHF", short:"NZDCHF", type:"Forex", jpy:false, logo: "https://static.skilling.com/instruments/NZDCHF.png"},
  {id:"CAD/CHF", short:"CADCHF", type:"Forex", jpy:false, logo: "https://static.skilling.com/instruments/CADCHF.png"},
  {id:"USD/ZAR", short:"ZAR", type:"Forex", jpy:true, logo: "https://static.skilling.com/instruments/USDZAR.png"},
  {id:"USD/MXN", short:"MXN", type:"Forex", jpy:true, logo: "https://static.skilling.com/instruments/USDMXN.png"},
  {id:"USD/SGD", short:"SGD", type:"Forex", jpy:true, logo: "https://static.skilling.com/instruments/USDSGD.png"},
  {id:"USD/HKD", short:"HKD", type:"Forex", jpy:true, logo: "https://static.skilling.com/instruments/USDHKD.png"},
  {id:"USD/RUB", short:"RUB", type:"Forex", jpy:true, logo: "https://static.skilling.com/instruments/USDRUB.png"},
  {id:"EUR/NZD", short:"EURNZD", type:"Forex", jpy:false, logo: "https://static.skilling.com/instruments/EURNZD.png"},
  {id:"GBP/NZD", short:"GBPNZD", type:"Forex", jpy:false, logo: "https://static.skilling.com/instruments/GBPNZD.png"},
  
  // --- NASDAQ (33) ---
  {id:"NASDAQ", short:"NASDAQ", type:"Stocks", jpy:false, logo: "https://s3-symbol-logo.tradingview.com/nasdaq--big.svg"},
  {id:"NVIDIA", short:"NVIDIA", type:"Stocks", jpy:false, logo: "https://s3-symbol-logo.tradingview.com/nvidia--big.svg"},
  {id:"TSLA", short:"TSLA", type:"Stocks", jpy:false, logo: "https://s3-symbol-logo.tradingview.com/tesla--big.svg"},
  {id:"AAPL", short:"AAPL", type:"Stocks", jpy:false, logo: "https://s3-symbol-logo.tradingview.com/apple--big.svg"},
  {id:"AMZN", short:"AMAZON", type:"Stocks", jpy:false, logo: "https://s3-symbol-logo.tradingview.com/amazon--big.svg"},
  {id:"MSFT", short:"MSFT", type:"Stocks", jpy:false, logo: "https://s3-symbol-logo.tradingview.com/microsoft--big.svg"},
  {id:"GOOG", short:"GOOGLE", type:"Stocks", jpy:false, logo: "https://s3-symbol-logo.tradingview.com/alphabet--big.svg"},
  {id:"META", short:"META", type:"Stocks", jpy:false, logo: "https://s3-symbol-logo.tradingview.com/meta-platforms--big.svg"},
  {id:"NFLX", short:"NFLX", type:"Stocks", jpy:false, logo: "https://s3-symbol-logo.tradingview.com/netflix--big.svg"},
  {id:"SPCX", short:"SPCX", type:"Stocks", jpy:false, logo: "https://s3-symbol-logo.tradingview.com/spacex--big.svg"},
  {id:"ANTH", short:"ANTH", type:"Stocks", jpy:false, logo: "https://s3-symbol-logo.tradingview.com/anthropic--big.svg"},
  {id:"MU", short:"MU", type:"Stocks", jpy:false, logo: "https://s3-symbol-logo.tradingview.com/micron-technology--big.svg"},
  {id:"AMD", short:"AMD", type:"Stocks", jpy:false, logo: "https://s3-symbol-logo.tradingview.com/advanced-micro-devices--big.svg"},
  {id:"PALT", short:"PALT", type:"Stocks", jpy:false, logo: "https://s3-symbol-logo.tradingview.com/palantir--big.svg"},
  {id:"BRCM", short:"BRCM", type:"Stocks", jpy:false, logo: "https://s3-symbol-logo.tradingview.com/broadcom--big.svg"},
  {id:"SNDK", short:"SNDK", type:"Stocks", jpy:false, logo: "https://s3-symbol-logo.tradingview.com/sandisk--big.svg"},
  {id:"CIBC", short:"CIBC", type:"Stocks", jpy:false, logo: "https://s3-symbol-logo.tradingview.com/strategy-cad-hedged-cibc-cdr--big.svg"},
  {id:"INTC", short:"INTC", type:"Stocks", jpy:false, logo: "https://s3-symbol-logo.tradingview.com/intel--big.svg"},
  {id:"ROBIN", short:"ROBIN", type:"Stocks", jpy:false, logo: "https://s3-symbol-logo.tradingview.com/robinhood--big.svg"},
  {id:"NEBI", short:"NEBI", type:"Stocks", jpy:false, logo: "https://s3-symbol-logo.tradingview.com/nebius-group-nv--big.svg"},
  {id:"COIN", short:"COIN", type:"Stocks", jpy:false, logo: "https://s3-symbol-logo.tradingview.com/coinbase--big.svg"},
  {id:"CORE", short:"CORE", type:"Stocks", jpy:false, logo: "https://s3-symbol-logo.tradingview.com/coreweave--big.svg"},
  {id:"CRWD", short:"CRWD", type:"Stocks", jpy:false, logo: "https://s3-symbol-logo.tradingview.com/crowdstrike--big.svg"},
  {id:"PANW", short:"PANW", type:"Stocks", jpy:false, logo: "https://s3-symbol-logo.tradingview.com/palo-alto-networks--big.svg"},
  {id:"DELL", short:"DELL", type:"Stocks", jpy:false, logo: "https://s3-symbol-logo.tradingview.com/dell--big.svg"},
  {id:"DIS", short:"DIS", type:"Stocks", jpy:false, logo: "https://s3-symbol-logo.tradingview.com/walt-disney--big.svg"},
  {id:"WMT", short:"WMT", type:"Stocks", jpy:false, logo: "https://s3-symbol-logo.tradingview.com/walmart--big.svg"},
  {id:"BABA", short:"BABA", type:"Stocks", jpy:false, logo: "https://s3-symbol-logo.tradingview.com/alibaba--big.svg"},
  {id:"NKE", short:"NKE", type:"Stocks", jpy:false, logo: "https://s3-symbol-logo.tradingview.com/nike--big.svg"},
  {id:"PYPL", short:"PYPL", type:"Stocks", jpy:false, logo: "https://s3-symbol-logo.tradingview.com/paypal--big.svg"},
  {id:"AXON", short:"AXON", type:"Stocks", jpy:false, logo: "https://s3-symbol-logo.tradingview.com/axon-enterprise--big.svg"},
  {id:"CAT", short:"CAT", type:"Stocks", jpy:false, logo: "https://s3-symbol-logo.tradingview.com/caterpillar--big.svg"},
  {id:"OPEN", short:"OPEN", type:"Stocks", jpy:false, logo: "https://s3-symbol-logo.tradingview.com/openai--big.svg"},
];

const TIMEZONES = [
  { name: 'UTC', tz: 'UTC', offset: 0 },
  { name: 'New York', tz: 'America/New_York', offset: -5 },
  { name: 'London', tz: 'Europe/London', offset: 0 },
  { name: 'Los Angeles', tz: 'America/Los_Angeles', offset: -8 },
  { name: 'Hong Kong', tz: 'Asia/Hong_Kong', offset: 8 },
  { name: 'Tokyo', tz: 'Asia/Tokyo', offset: 9 },
];

const TIMEFRAMES = [
  { label: '1M', value: '1min' },
  { label: '5M', value: '5min' },
  { label: '15M', value: '15min' },
  { label: '30M', value: '30min' },
  { label: '1H', value: '1h' },
  { label: '2H', value: '2h' },
  { label: '4H', value: '4h' },
  { label: '1D', value: '1day' },
];

function GlowImage({ src, label, style }: { src: string, label: string, style?: React.CSSProperties }) {
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative group/glow">
        <motion.img 
          whileHover={{ scale: 1.05 }}
          src={src} 
          className="glow-border w-16 h-16 sm:w-20 sm:h-20 object-contain p-5 bg-bg-base/50" 
          style={style}
          referrerPolicy="no-referrer"
        />
      </div>
      <span className="text-[8px] font-mono text-text-muted uppercase tracking-[0.1em] text-center">{label}</span>
    </div>
  );
}
export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function ContentPageModalTrigger({ title }: { title: string }) {
  return (
    <Link to={`/${title.toLowerCase().replace(/\s+/g, '-')}`} className="text-sm font-medium text-text-muted hover:text-white transition-colors">
      {title}
    </Link>
  );
}

function AppContent() {
  const [isOpening, setIsOpening] = useState(false);
  const [openingCountdown, setOpeningCountdown] = useState(0);
  // Persistence
  const [data, setData] = useState<Record<string, CardData>>(() => {
    const saved = localStorage.getItem('nox_astra_market_cache');
    return saved ? JSON.parse(saved) : {};
  });

  const [currentTf, setCurrentTf] = useState(() => localStorage.getItem('nox_astra_current_tf') || '5min');
  const [currentTz, setCurrentTz] = useState(() => {
    const saved = localStorage.getItem('nox_astra_current_tz');
    return saved ? JSON.parse(saved) : TIMEZONES[0];
  });

  const [showTzDropdown, setShowTzDropdown] = useState(false);
  const [lastUpdate, setLastUpdate] = useState<string>('');
  const [currentTime, setCurrentTime] = useState<string>('');
  const [theme, setTheme] = useState<'black' | 'white' | 'gray'>(() => (localStorage.getItem('nox_astra_theme') as any) || 'black');
  const [filterType, setFilterType] = useState('All');
  const [loadingSymbols, setLoadingSymbols] = useState<Record<string, boolean>>({});
  const [isGlobalSyncing, setIsGlobalSyncing] = useState(false);
  const [syncProgress, setSyncProgress] = useState(0);
  const [syncTotal, setSyncTotal] = useState(38);
  const [isFunded, setIsFunded] = useState(false);
  const [isTrialActive, setIsTrialActive] = useState(false);
  const [isTrialExpired, setIsTrialExpired] = useState(false);
  const [timeSinceShutdown, setTimeSinceShutdown] = useState(0);
  const [trialTimeRemaining, setTrialTimeRemaining] = useState(0);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const wasTrialActiveRef = useRef(false);
  const initialLoadStartedRef = useRef(false);
  const loadIdRef = useRef(0);

  // Sync persistence
  useEffect(() => {
    localStorage.setItem('nox_astra_market_cache', JSON.stringify(data));
  }, [data]);

  useEffect(() => {
    localStorage.setItem('nox_astra_current_tf', currentTf);
  }, [currentTf]);

  useEffect(() => {
    localStorage.setItem('nox_astra_current_tz', JSON.stringify(currentTz));
  }, [currentTz]);
  
  useEffect(() => {
    localStorage.setItem('nox_astra_theme', theme);
  }, [theme]);

  useEffect(() => {
    const checkFunding = () => {

      const funded = localStorage.getItem('nox_astra_funded') === 'true';
      setIsFunded(funded);
      if (funded) {
        setIsTrialActive(false);
        setIsTrialExpired(false);
        setTrialTimeRemaining(0);
      }
    };
    checkFunding();
    window.addEventListener('storage', checkFunding);
    const interval = setInterval(checkFunding, 2000);
    return () => {
      window.removeEventListener('storage', checkFunding);
      clearInterval(interval);
    };
  }, []);



  useEffect(() => {
    const checkTrial = () => {
      if (isFunded) {
        wasTrialActiveRef.current = false;
        return;
      }

      const startTimeRaw = localStorage.getItem('nox_astra_trial_start');
      if (startTimeRaw) {
        const startTime = parseInt(startTimeRaw, 10);
        const elapsed = (Date.now() - startTime) / 1000;
        const remaining = Math.max(0, 15 - elapsed);

        if (remaining > 0) {
          setIsTrialActive(true);
          setIsTrialExpired(false);
          setTrialTimeRemaining(Math.ceil(remaining));
          wasTrialActiveRef.current = true;
        } else {
          // If it was active and now it's not, and we haven't paid
          if (wasTrialActiveRef.current && !isFunded) {
             wasTrialActiveRef.current = false;
          }
          setIsTrialActive(false);
          setIsTrialExpired(true);
          setTimeSinceShutdown(Math.floor(elapsed - 15));
          setTrialTimeRemaining(0);
        }
      }
    };
    checkTrial();
    const interval = setInterval(checkTrial, 1000);
    return () => clearInterval(interval);
  }, [isFunded]);

  const startTrial = () => {
    if (!isFunded && !localStorage.getItem('nox_astra_trial_start')) {
      localStorage.setItem('nox_astra_trial_start', Date.now().toString());
      setIsTrialActive(true);
      setIsTrialExpired(false);
      setTrialTimeRemaining(15);
    }
  };

  const handleLoginClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsLoggingIn(true);
    setTimeout(() => {
      window.open('https://astra-noxvip-laghouat.netlify.app/', '_blank');
      setIsLoggingIn(false);
    }, 3000);
  };

  const handleFilterSelect = (type: string) => {
    setFilterType(type);
    startTrial();
  };

  const isMountedRef = useRef(true);
  const lastDailyUpdate = useRef<Record<string, number>>({});
  const dailyCache = useRef<Record<string, Candle[]>>({});

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const loadAll = async (forceTf?: string) => {
    const loadId = ++loadIdRef.current;
    const targetTf = forceTf || currentTf;
    setLastUpdate(prev => (prev.includes('READY') ? prev : 'FEED_SYNCING'));
    
    const filteredSymbols = SYMBOLS.filter(s => filterType === 'All' || s.type === filterType);
    setIsGlobalSyncing(true);
    setSyncProgress(0);
    setSyncTotal(filteredSymbols.length);
    const now = Date.now();

    const prioritySymbols = filteredSymbols.slice(0, 4);
    const remainingSymbols = filteredSymbols.slice(4);

    const loadSymbol = async (sym: SymbolConfig) => {
      if (loadIdRef.current !== loadId) return;
      setLoadingSymbols(prev => ({ ...prev, [sym.id]: true }));
      
      try {
        let d1Raw = dailyCache.current[sym.id];
        const isDailyTf = targetTf === '1day';
        const needsDaily = !isDailyTf && (!d1Raw || !lastDailyUpdate.current[sym.id] || (now - lastDailyUpdate.current[sym.id] > 3600000));
        
        let dfResponse: { values: Candle[], source: string, isRealTime: boolean } | null = null;
        let d1Response: { values: Candle[], source: string, isRealTime: boolean } | null = null;
        
        if (sym.type === 'Crypto') {
          if (needsDaily) {
            [dfResponse, d1Response] = await Promise.all([
              getContentSeries(sym.id, targetTf, sym.type),
              getContentSeries(sym.id, "1day", sym.type)
            ]);
            if (d1Response) {
              dailyCache.current[sym.id] = d1Response.values;
              lastDailyUpdate.current[sym.id] = now;
            }
          } else {
            dfResponse = await getContentSeries(sym.id, targetTf, sym.type);
            if (isDailyTf && dfResponse) {
              dailyCache.current[sym.id] = dfResponse.values;
              lastDailyUpdate.current[sym.id] = now;
            }
          }
        } else {
          dfResponse = await getContentSeries(sym.id, targetTf, sym.type);
          if (isDailyTf && dfResponse) {
            dailyCache.current[sym.id] = dfResponse.values;
            lastDailyUpdate.current[sym.id] = now;
          }
          
          if (needsDaily && loadIdRef.current === loadId) {
            await new Promise(r => setTimeout(r, 7500)); 
            if (loadIdRef.current === loadId) {
              d1Response = await getContentSeries(sym.id, "1day", sym.type);
              if (d1Response) {
                dailyCache.current[sym.id] = d1Response.values;
                lastDailyUpdate.current[sym.id] = now;
              }
            }
          }
        }

        if (loadIdRef.current !== loadId || !isMountedRef.current) return;

        setData(prevData => {
          const prev = prevData[sym.id];
          const finalDf = dfResponse?.values || prev?.df || null;
          const finalD1 = isDailyTf ? finalDf : (d1Response?.values || dailyCache.current[sym.id] || null);
          
          const bias = finalD1 ? calculateBias(finalD1) : (prev?.bias || "N/A");
    const signal = finalDf ? calculateSignal(finalDf, bias) : (prev?.signal || { sig: "NO DATA", entry: 0, tp: 0, tp2: 0, sl: 0 });
          const price = finalDf ? finalDf[finalDf.length - 1]?.close : null;
          
          let bid = null, ask = null, spread = null, change24h = null;
          if (price) {
            const spreadPips = sym.type === 'Forex' ? 0.00002 : sym.type === 'Crypto' ? price * 0.0005 : 0.05;
            bid = price - spreadPips / 2;
            ask = bid + spreadPips;
            spread = ask - bid;
            if (finalD1 && finalD1.length > 1) {
              const prevClose = finalD1[finalD1.length - 2].close;
              change24h = ((price - prevClose) / prevClose) * 100;
            }
          }

          const newData = {
            ...prevData,
            [sym.id]: {
              df: finalDf,
              bias,
              signal,
              bid: bid || prev?.bid || null,
              ask: ask || prev?.ask || null,
              spread: spread || prev?.spread || null,
              change24h: change24h || prev?.change24h || null,
              source: dfResponse?.source || prev?.source,
              isRealTime: dfResponse?.isRealTime ?? prev?.isRealTime
            }
          };
          return newData as Record<string, CardData>;
        });
      } catch (err) {
        console.error(`Error loading ${sym.id}:`, err);
      } finally {
        if (loadIdRef.current === loadId) {
          setLoadingSymbols(prev => ({ ...prev, [sym.id]: false }));
          setSyncProgress(curr => curr + 1);
        }
      }
    };

    // Load in Priority groups
    for (const sym of prioritySymbols) {
      if (loadIdRef.current !== loadId || !isMountedRef.current) break;
      await loadSymbol(sym);
      if (sym.type !== 'Crypto' && loadIdRef.current === loadId) {
        // Wait 8.5s between TwelveData calls (safe for 8 calls/min)
        await new Promise(r => setTimeout(r, 8500));
      }
    }

    for (const sym of remainingSymbols) {
      if (loadIdRef.current !== loadId || !isMountedRef.current) break;
      await loadSymbol(sym);
      if (sym.type !== 'Crypto' && loadIdRef.current === loadId) {
        await new Promise(r => setTimeout(r, 9000)); 
      }
    }
    
    if (loadIdRef.current === loadId) {
      setLastUpdate(`READY_${new Date().toTimeString().slice(0, 8)}`);
      setIsGlobalSyncing(false);
    }
  };

  useEffect(() => {
    isMountedRef.current = true;
    const tick = () => {
      const now = new Date();
      const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
      const target = new Date(utc + (3600000 * currentTz.offset));
      setCurrentTime(target.toTimeString().slice(0, 8));
    };
    tick();
    const clockInterval = setInterval(tick, 1000);
    
    let syncTimeout: NodeJS.Timeout;

    const runSync = async () => {
      if (!initialLoadStartedRef.current) {
        initialLoadStartedRef.current = true;
        
        // Start immediate load
        startTrial();
        // Load data in background
        loadAll();
      } else {
        await loadAll();
      }
      
      if (isMountedRef.current) {
        syncTimeout = setTimeout(runSync, 60000);
      }
    };
    runSync();

    return () => {
      isMountedRef.current = false;
      clearInterval(clockInterval);
      clearTimeout(syncTimeout);
    };
  }, [currentTz, currentTf, filterType]);

  const getSimulatedData = (sym: string, tf: string): { values: Candle[], source: string, isRealTime: boolean } => {
    const candles: Candle[] = [];
    const now = Date.now();
    const intervalMsMap: Record<string, number> = {
      '1min': 60000, '5min': 300000, '15min': 900000, '30min': 1800000, '1h': 3600000, '2h': 7200000, '4h': 14400000, '1day': 86400000
    };
    const ms = intervalMsMap[tf] || 300000;
    
    let price = 100;
    if (sym.includes('XAU')) price = 4000;
    else if (sym.includes('JPY')) price = 150;
    else if (sym.includes('EUR')) price = 1.1;
    else if (sym.includes('GBP')) price = 1.3;
    else if (sym.includes('BTC')) price = 65000;
    else if (sym.includes('NASDAQ')) price = 18000;
    else if (sym.includes('NVIDIA')) price = 900;
    else if (sym.includes('AAPL')) price = 180;
    
    for (let i = 99; i >= 0; i--) {
      const volatility = price * 0.002;
      const open = price;
      const close = price + (Math.random() - 0.5) * volatility;
      const high = Math.max(open, close) + Math.random() * volatility * 0.5;
      const low = Math.min(open, close) - Math.random() * volatility * 0.5;
      candles.push({
        datetime: new Date(now - i * ms).toISOString(),
        open, high, low, close
      });
      price = close;
    }
    return { values: candles, source: 'Simulated (Backend Offline)', isRealTime: false };
  };

  const getBinanceData = async (sym: string, tf: string): Promise<{ values: Candle[], source: string, isRealTime: boolean } | null> => {
    try {
      const symbol = sym.replace('/', '').replace('USD', 'USDT');
      const intervalMap: Record<string, string> = {
        '1min': '1m', '5min': '5m', '15min': '15m', '30min': '30m', '1h': '1h', '2h': '2h', '4h': '4h', '1day': '1d'
      };
      const interval = intervalMap[tf] || '5m';
      const url = `https://api.binance.com/api/v3/klines?symbol=${symbol}&interval=${interval}&limit=100`;
      const r = await window.fetch(url);
      const j = await r.json();
      if (!Array.isArray(j)) return null;
      return {
        values: j.map((v: any) => ({
          datetime: new Date(v[0]).toISOString(),
          open: +v[1],
          high: +v[2],
          low: +v[3],
          close: +v[4]
        })),
        source: 'Binance (Real-Time)',
        isRealTime: true
      };
    } catch {
      return null;
    }
  };

  const getContentSeries = async (sym: string, tf: string, type: string): Promise<{ values: Candle[], source: string, isRealTime: boolean } | null> => {
    if (type === 'Crypto') return getBinanceData(sym, tf);
    
    try {
      const url = `/api/market-data?symbol=${encodeURIComponent(sym)}&interval=${tf}`;
      const r = await window.fetch(url);
      if (!r.ok) return getSimulatedData(sym, tf);
      const j = await r.json();
      
      if (j.status === 'error' || !j.values?.length) return getSimulatedData(sym, tf);
      
      return {
        values: j.values.reverse().map((v: any) => ({
          datetime: v.datetime,
          open: +v.open,
          high: +v.high,
          low: +v.low,
          close: +v.close
        })),
        source: j.source || 'Verified Provider',
        isRealTime: !!j.isRealTime
      };
    } catch (e) {
      return getSimulatedData(sym, tf);
    }
  };

  const calculateBias = (d1: Candle[] | null): string => {
    if (!d1 || d1.length < 10) return "N/A";
    return d1[d1.length - 1].close > d1[d1.length - 10].close ? "BULLISH" : "BEARISH";
  };

  const formatPrice = (v: number | null | undefined, jpy: boolean, symbol?: string) => {
    if (!v) return "---";
    const isGold = symbol?.toUpperCase().includes('XAU') || symbol?.toUpperCase().includes('GOLD');
    if (isGold) return v.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    return jpy ? v.toFixed(3) : v.toFixed(5);
  };

  const calculateSignal = (df: Candle[] | null, bias: string): Signal => {
    if (!df || bias === "N/A" || df.length < 50) return { sig: "NO DATA", entry: 0, tp: 0, tp2: 0, sl: 0 };
    
    const p = df[df.length - 1].close;
    const prev = df[df.length - 2].close;
    
    // EMA Confirmation (Standard 50/200)
    let sum50 = 0, sum200 = 0;
    for (let i = 0; i < 50; i++) sum50 += df[df.length - 1 - i].close;
    for (let i = 0; i < Math.min(df.length, 200); i++) sum200 += df[df.length - 1 - i].close;
    const ema50 = sum50 / 50;
    const ema200 = sum200 / Math.min(df.length, 200);

    // ATR for SL Accuracy
    let rangeSum = 0;
    for (let i = df.length - 14; i < df.length; i++) {
      if (i <= 0) continue;
      const h = df[i].high;
      const l = df[i].low;
      const pc = df[i-1].close;
      const tr = Math.max(h - l, Math.abs(h - pc), Math.abs(l - pc));
      rangeSum += tr;
    }
    const atr = rangeSum / 14;
    const slDistance = atr * 2.5; // Institutional Buffer
    
    // Pattern: Trend Alignment + Momentum Shift
    const isAboveEma = p > ema50 && ema50 > ema200;
    const isBelowEma = p < ema50 && ema50 < ema200;
    
    if (bias === "BULLISH" && isAboveEma && p > prev) {
      const sl = p - slDistance;
      const risk = p - sl;
      return { 
        sig: "BUY", 
        entry: p,
        tp: p + (risk * 1.5), 
        tp2: p + (risk * 3.0),
        sl 
      };
    }
    
    if (bias === "BEARISH" && isBelowEma && p < prev) {
      const sl = p + slDistance;
      const risk = sl - p;
      return { 
        sig: "SELL", 
        entry: p,
        tp: p - (risk * 1.5), 
        tp2: p - (risk * 3.0),
        sl 
      };
    }
    
    return { sig: "WAIT", entry: 0, tp: 0, tp2: 0, sl: 0 };
  };

  const formatCardTime = (datetime: string | undefined) => {
    if (!datetime) return '--:--';
    const d = new Date(datetime);
    const utc = d.getTime() + (d.getTimezoneOffset() * 60000);
    const target = new Date(utc + (3600000 * currentTz.offset));
    return target.toTimeString().slice(0, 5);
  };

  const counts = Object.values(data).reduce((acc, curr) => {
    if (curr.signal?.sig === "BUY") acc.buy++;
    else if (curr.signal?.sig === "SELL") acc.sell++;
    else acc.wait++;
    return acc;
  }, { buy: 0, sell: 0, wait: 0 });

  return (
    <div className="min-h-screen bg-bg-base text-text-main font-sans selection:bg-primary/30 transition-colors duration-500 overflow-x-hidden">
      <ScrollToTop />
      {/* Top Floating Pill Header */}
      <header className="fixed top-0 left-0 right-0 h-20 border-b border-border-subtle glass-header z-50 px-6 sm:px-12 flex items-center justify-between">
        <div className="flex items-center gap-10">
          <Link className="flex items-center gap-3 hover:opacity-80 transition-opacity" to="/">
            <img 
              alt="NOX ASTRA SIGNAL Logo" 
              className="w-10 h-10 rounded-full border border-primary/30 object-cover shadow-lg shadow-primary/20" 
              referrerPolicy="no-referrer" 
              src="https://i.postimg.cc/tTDsDKzS/img-44.jpg"
            />
            <div className="leading-tight">
              <span className="text-lg font-bold tracking-tight uppercase block text-text-main">Nox Astra Signal</span>
            </div>
          </Link>
            <div className="h-6 w-px bg-border-subtle"></div>
            <div>
              <div className="text-[9px] font-mono text-text-dim uppercase tracking-widest mb-0.5">Terminal_Clock</div>
              <div className="text-sm font-mono font-medium tracking-wider">
                {currentTime} <span className="text-text-dim text-[10px]">{currentTz.name}</span>
              </div>
            </div>
            <div className="h-6 w-px bg-border-subtle"></div>
            <div>
              <div className="text-[9px] font-mono text-text-dim uppercase tracking-widest mb-0.5">Sync_Status</div>
              <div className="flex flex-col gap-1.5 min-w-[120px]">
                <div className="flex items-center gap-2">
                  <div className={`w-1.5 h-1.5 rounded-full shadow-[0_0_8px_var(--accent-buy)] ${isGlobalSyncing ? 'bg-primary animate-pulse' : 'bg-accent-buy'}`}></div>
                  <span className={`text-[9px] font-bold font-mono uppercase ${isGlobalSyncing ? 'text-primary' : 'text-accent-buy'}`}>
                    {isGlobalSyncing ? `Syncing (${syncProgress}/${syncTotal})` : 'Connected'}
                  </span>
                </div>
                {isGlobalSyncing && (
                  <div className="w-full h-1 bg-border-subtle rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-primary"
                      initial={{ width: 0 }}
                      animate={{ width: `${(syncProgress / syncTotal) * 100}%` }}
                      transition={{ type: "spring", bounce: 0, duration: 0.5 }}
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        
        <div className="flex items-center gap-4">
          <div className="flex bg-border-subtle/30 p-1 rounded-lg border border-border-subtle">
            <button 
              onClick={() => setTheme('white')}
              className={`p-2 rounded-md transition-all ${theme === 'white' ? 'bg-primary text-white shadow-md' : 'text-text-muted hover:text-text-main'}`} 
              title="Polar"
            >
              <Sun className="w-4 h-4" />
            </button>
            <button 
              onClick={() => setTheme('gray')}
              className={`p-2 rounded-md transition-all ${theme === 'gray' ? 'bg-primary text-white shadow-md' : 'text-text-muted hover:text-text-main'}`} 
              title="Titanium"
            >
              <Monitor className="w-4 h-4" />
            </button>
            <button 
              onClick={() => setTheme('black')}
              className={`p-2 rounded-md transition-all ${theme === 'black' ? 'bg-primary text-white shadow-md' : 'text-text-muted hover:text-text-main'}`} 
              title="Obsidian"
            >
              <Moon className="w-4 h-4" />
            </button>
          </div>

          <div className="relative">
            <button 
              onClick={() => setShowTzDropdown(!showTzDropdown)}
              className="hidden sm:flex items-center gap-2 px-4 h-10 bg-bg-surface border border-border-subtle rounded-lg hover:border-primary/50 transition-all font-medium text-xs text-text-muted"
            >
              <Globe className="w-4 h-4 text-primary" />
              {currentTz.name}
              <ChevronDown className={`w-3 h-3 transition-transform ${showTzDropdown ? 'rotate-180' : ''}`} />
            </button>

            <AnimatePresence>
              {showTzDropdown && (
                <motion.div 
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute top-full right-0 mt-2 bg-bg-surface border border-white/10 rounded-xl w-[180px] p-1 shadow-2xl z-[70] backdrop-blur-2xl"
                >
                  {TIMEZONES.map(tz => (
                    <button
                      key={tz.tz}
                      onClick={() => {
                        setCurrentTz(tz);
                        setShowTzDropdown(false);
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-[10px] transition-colors hover:bg-white/5 ${currentTz.tz === tz.tz ? 'text-primary bg-primary/10 font-bold' : 'text-text-muted'}`}
                    >
                      <span>{tz.name}</span>
                      <span className="opacity-40 font-mono">UT{tz.offset >= 0 ? `+${tz.offset}` : tz.offset}</span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <a href="https://astra-noxvip-laghouat.netlify.app/" className="flex items-center gap-2 px-4 h-10 bg-accent-sell text-white rounded-lg hover:bg-accent-sell/80 transition-all font-bold text-xs shadow-lg shadow-accent-sell/20">
            <LogOut className="w-4 h-4" />
            <span className="hidden md:inline">LOG_OUT</span>
          </a>
        </div>
      </header>


      {/* Scrollable Page Wrapper */}
      <main className="relative z-10 pt-20 flex flex-col min-h-screen">
        
        <Routes>
          <Route path="/" element={
            <>
              {/* Dynamic Hero Section */}
              <section className="px-6 sm:px-12 py-16 flex flex-col items-center text-center max-w-6xl mx-auto w-full">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="inline-flex items-center gap-2 px-3 py-1 rounded-full border text-[10px] font-bold uppercase tracking-widest mb-6 transition-colors bg-primary/10 border-primary/20 text-primary"
                >
                  <RefreshCw className="w-3 h-3 animate-spin-slow" />
                  Live Market Intelligence
                </motion.div>
                <h1 className="text-4xl sm:text-7xl font-bold tracking-tight text-white mb-6 leading-[1.05] drop-shadow-2xl">
                  Welcome Signal Trading <br />
                  <span className="text-primary italic font-serif">NOX ASTRA ICT SIGNAL</span>
                </h1>
                <p className="text-lg text-text-muted max-w-2xl mx-auto mb-10 leading-relaxed">
                  NOX ASTRA delivers a translucent, state-of-the-art terminal for institutional signals. Precision analytics meet a breathtaking glass-morphic interface.
                </p>

                <AssetHighlights />

                {/* Institutional Market Mockup View */}
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: "circOut" }}
                  className="w-full max-w-4xl mx-auto my-16 relative group"
                >
                  <div className="absolute -inset-1 bg-gradient-to-r from-primary/50 to-accent-buy/50 blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
                  <div className="relative bg-bg-surface border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
                    <img 
                      src="https://i.postimg.cc/QM0H1mwn/forex-market-display-bg-1780882739635.jpg" 
                      alt="Institutional Market Monitor" 
                      className="w-full h-auto object-cover opacity-80"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-bg-surface via-transparent to-transparent"></div>
                    <div className="absolute bottom-8 left-8 text-left">
                      <div className="text-[10px] font-mono text-primary font-bold uppercase tracking-[0.3em] mb-2">System_Monitor_Active</div>
                      <h3 className="text-xl font-bold text-white">Live Global Liquidity Map</h3>
                    </div>
                  </div>
                </motion.div>
                
                <div className="relative w-full flex flex-col items-center">
                  <SignalButtons onSelect={handleFilterSelect} activeType={filterType} />

                  <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 transition-all duration-700">
                    {[
                      { label: 'Buy Signals', value: counts.buy, color: 'var(--accent-buy)', icon: TrendingUp },
                      { label: 'Sell Signals', value: counts.sell, color: 'var(--accent-sell)', icon: TrendingDown },
                      { label: 'Market Bias', value: counts.buy > counts.sell ? 'Bullish' : 'Bearish', color: 'var(--primary)', icon: Activity },
                      { label: 'Data Sync', value: 'Live', color: 'var(--accent-buy)', icon: Globe },
                    ].map((stat, i) => (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 * i }}
                        key={stat.label}
                        className="bg-bg-surface p-6 rounded-2xl border border-border-subtle flex flex-col items-center justify-center text-center shadow-sm"
                      >
                        <div className="p-3 rounded-xl bg-bg-base border border-border-subtle mb-4">
                          <stat.icon className="w-6 h-6" style={{ color: stat.color }} />
                        </div>
                        <div className="text-2xl font-bold mb-1 font-mono tracking-tight" style={{ color: stat.color }}>{stat.value}</div>
                        <div className="text-xs text-text-muted font-medium uppercase tracking-wider">{stat.label}</div>
                      </motion.div>
                    ))}
                  </div>




                </div>
              </section>

              {/* Visual Intelligence Section */}
              <section className="px-6 sm:px-12 py-16 bg-bg-surface/30 border-y border-border-subtle overflow-hidden">
                <div className="max-w-7xl mx-auto">
                  <header className="mb-10 text-center">
                    <h3 className="text-primary text-[10px] font-bold uppercase tracking-[0.4em] mb-3">Visual_Intelligence</h3>
                    <h2 className="text-2xl font-bold text-text-main">Market Liquidity Visualizer</h2>
                    <p className="text-xs text-text-muted mt-2">Proprietary GLO-TECH™ filter clusters</p>
                  </header>
                  
                  <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-7 lg:grid-cols-9 xl:grid-cols-11 gap-6 justify-center">
                    {SYMBOLS.filter(s => filterType === 'All' || s.type === filterType).map((sym, index) => (
                      <GlowImage 
                        key={`glow-${sym.id}`}
                        label={sym.short}
                        src={sym.logo}
                        style={{ 
                          // @ts-ignore
                          '--l': '#cb997e7f, #ffe8d67f, #a5a58d7f, #6b705c7f, #cb997e7f',
                        }}
                      />
                    ))}
                  </div>
                </div>
              </section>

              <ServiceOverview />
              <SecuritySection />

              {/* Control Center & Stream */}
              <section className="bg-bg-surface/50 border-t border-border-subtle px-6 sm:px-12 py-12 flex-1 relative min-h-[600px]">
                <div className="max-w-7xl mx-auto transition-all duration-700">
                  <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
                    <div className="flex flex-col gap-2">
                      <h2 className="text-2xl font-bold text-text-main mb-2">Market Data Stream</h2>
                      <div className="flex items-center gap-3">
                        <span className="text-sm text-text-muted">Currently tracking 44 high-liquidity assets</span>
                        <div className="h-1 w-1 rounded-full bg-text-dim" />
                        <span className="text-sm font-mono text-primary font-bold">INTERVAL: {currentTf === '1min' ? '1M' : currentTf === '5min' ? '5M' : currentTf === '15min' ? '15M' : currentTf === '30min' ? '30M' : currentTf === '1h' ? '1H' : currentTf === '2h' ? '2H' : currentTf === '4h' ? '4H' : '1D'}</span>
                      </div>
                      {/* Trial Active indicator removed per request */}
                      {/* Status indicators removed per request */}
                    </div>
                    
                    <div className="flex flex-wrap items-center gap-3">
                      <div className="flex p-1 bg-bg-base border border-border-subtle rounded-xl">
                        {TIMEFRAMES.map(tf => (
                          <button
                            key={tf.value}
                            onClick={() => {
                              setCurrentTf(tf.value);
                              loadAll(tf.value);
                            }}
                            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${currentTf === tf.value ? 'bg-primary text-white shadow-lg' : 'text-text-muted hover:text-text-main'}`}
                          >
                            {tf.label}
                          </button>
                        ))}
                      </div>
                      <button 
                        onClick={() => loadAll()}
                        className="h-10 px-6 bg-text-main text-bg-surface rounded-xl font-bold text-xs flex items-center gap-2 hover:scale-105 active:scale-95 transition-all shadow-xl"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        FORCE_SYNC
                      </button>
                    </div>
                  </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {SYMBOLS.filter(s => filterType === 'All' || s.type === filterType).map((sym, i) => (
                          <WebsiteSymbolCard 
                            key={sym.id} 
                            sym={sym} 
                            data={data[sym.id]} 
                            index={i} 
                            currentTf={currentTf}
                            formatPrice={formatPrice}
                            formatCardTime={formatCardTime}
                            isLoading={loadingSymbols[sym.id]}
                          />
                        ))}
                      </div>
                </div>




              </section>

              {/* Social Media Connect Section */}
              <section className="py-20 flex flex-col items-center">
                <div className="text-center mb-12">
                  <CandleLoader />
                  <h3 className="text-primary text-[10px] font-bold uppercase tracking-[0.4em] mb-4 mt-8">Network_Access</h3>
                  <h2 className="text-3xl font-bold text-text-main">Join the Quant Community</h2>
                </div>
                <SocialCard />
              </section>

              <TrustedLogos />
            </>
          } />
          
          {/* Company Routes */}
          <Route path="/about" element={<ContentPage title="About Signal" category="Company" />} />
          <Route path="/newsroom" element={<ContentPage title="Newsroom" category="Company" />} />
          <Route path="/contact" element={<ContentPage title="Contact" category="Company" />} />
          <Route path="/careers" element={<ContentPage title="Careers" category="Company" />} />
          
          {/* Programs Routes */}
          <Route path="/trading-for-good" element={<ContentPage title="Trading for Good" category="Programs" />} />
          <Route path="/effect-house" element={<ContentPage title="Effect House" category="Programs" />} />
          <Route path="/developers" element={<ContentPage title="Developers" category="Programs" />} />
          <Route path="/advertise" element={<ContentPage title="Advertise" category="Programs" />} />
          
          {/* Resources Routes */}
          <Route path="/help-center" element={<ContentPage title="Help Center" category="Resources" />} />
          <Route path="/safety-center" element={<ContentPage title="Safety Center" category="Resources" />} />
          <Route path="/creator-academy" element={<ContentPage title="Creator Academy" category="Resources" />} />
          <Route path="/community-guidelines" element={<ContentPage title="Community Guidelines" category="Resources" />} />
          
          {/* Legal Routes */}
          <Route path="/cookies-policy" element={<ContentPage title="Cookies Policy" category="Legal" />} />
          <Route path="/privacy-policy" element={<ContentPage title="Privacy Policy" category="Legal" />} />
          <Route path="/ip-policy" element={<ContentPage title="IP Policy" category="Legal" />} />
          <Route path="/terms-of-service" element={<ContentPage title="Terms of Service" category="Legal" />} />
          <Route path="/roadmap" element={<ImplementationPlan />} />
        </Routes>

        {/* Global Footer */}
        <footer className="px-6 sm:px-12 py-20 border-t border-border-subtle bg-bg-base/50">
          <div className="max-w-7xl mx-auto w-full">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
              <div className="flex flex-col gap-6">
                <h4 className="text-white font-bold text-xs uppercase tracking-[0.2em] relative inline-block">
                  Company
                  <div className="absolute -bottom-2 left-0 w-8 h-[2px] bg-primary" />
                </h4>
                <ul className="flex flex-col gap-4">
                  <li><Link to="/about" className="text-text-dim hover:text-primary transition-colors text-xs font-medium">About NOX ASTRA</Link></li>
                  <li><Link to="/newsroom" className="text-text-dim hover:text-primary transition-colors text-xs font-medium">Newsroom</Link></li>
                  <li><Link to="/contact" className="text-text-dim hover:text-primary transition-colors text-xs font-medium">Contact</Link></li>
                  <li><Link to="/careers" className="text-text-dim hover:text-primary transition-colors text-xs font-medium">Careers</Link></li>
                </ul>
              </div>
              <div className="flex flex-col gap-6">
                <h4 className="text-white font-bold text-xs uppercase tracking-[0.2em] relative inline-block">
                  Programs
                  <div className="absolute -bottom-2 left-0 w-8 h-[2px] bg-primary" />
                </h4>
                <ul className="flex flex-col gap-4">
                  <li><Link to="/roadmap" className="text-text-dim hover:text-primary transition-colors text-xs font-medium">Roadmap & Specs</Link></li>
                  <li><Link to="/trading-for-good" className="text-text-dim hover:text-primary transition-colors text-xs font-medium">Trading for Good</Link></li>
                  <li><Link to="/effect-house" className="text-text-dim hover:text-primary transition-colors text-xs font-medium">Effect House</Link></li>
                  <li><Link to="/developers" className="text-text-dim hover:text-primary transition-colors text-xs font-medium">Developers</Link></li>
                </ul>
              </div>
              <div className="flex flex-col gap-6">
                <h4 className="text-white font-bold text-xs uppercase tracking-[0.2em] relative inline-block">
                  Resources
                  <div className="absolute -bottom-2 left-0 w-8 h-[2px] bg-primary" />
                </h4>
                <ul className="flex flex-col gap-4">
                  <li><Link to="/help-center" className="text-text-dim hover:text-primary transition-colors text-xs font-medium">Help Center</Link></li>
                  <li><Link to="/safety-center" className="text-text-dim hover:text-primary transition-colors text-xs font-medium">Safety Center</Link></li>
                  <li><Link to="/creator-academy" className="text-text-dim hover:text-primary transition-colors text-xs font-medium">Creator Academy</Link></li>
                  <li><Link to="/community-guidelines" className="text-text-dim hover:text-primary transition-colors text-xs font-medium">Community Guidelines</Link></li>
                </ul>
              </div>
              <div className="flex flex-col gap-6">
                <h4 className="text-white font-bold text-xs uppercase tracking-[0.2em] relative inline-block">
                  Legal
                  <div className="absolute -bottom-2 left-0 w-8 h-[2px] bg-primary" />
                </h4>
                <ul className="flex flex-col gap-4">
                  <li><Link to="/cookies-policy" className="text-text-dim hover:text-primary transition-colors text-xs font-medium">Cookies Policy</Link></li>
                  <li><Link to="/privacy-policy" className="text-text-dim hover:text-primary transition-colors text-xs font-medium">Privacy Policy</Link></li>
                  <li><Link to="/ip-policy" className="text-text-dim hover:text-primary transition-colors text-xs font-medium">IP Policy</Link></li>
                  <li><Link to="/terms-of-service" className="text-text-dim hover:text-primary transition-colors text-xs font-medium">Terms of Service</Link></li>
                </ul>
              </div>
            </div>
          </div>
        </footer>
      </main>

      <AnimatePresence>
        {(isOpening || isLoggingIn) && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black backdrop-blur-xl flex items-center justify-center p-6"
          >
            <div className="w-full max-w-2xl text-center">
              <Loader 
                text={isLoggingIn ? "Login" : "Opening Market..."} 
                countdown={isLoggingIn ? undefined : openingCountdown} 
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <PriceTicker />
    </div>
  );
}

function WebsiteSymbolCard({ 
  sym, 
  data, 
  index, 
  currentTf, 
  formatPrice, 
  formatCardTime,
  isLoading
}: { 
  sym: SymbolConfig, 
  data: CardData, 
  index: number, 
  currentTf: string,
  formatPrice: any,
  formatCardTime: any,
  isLoading?: boolean
}) {
  const price = data?.df ? data.df[data.df.length - 1].close : null;
  const sig = data?.signal?.sig || 'WAIT';
  const bias = data?.bias || 'N/A';

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.05 * index }}
      className="card-premium-wrapper min-h-[380px] group"
    >
      <div className="card-premium-glow" />
      <div className="card-premium-content">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-bg-base border border-border-subtle p-5 flex items-center justify-center overflow-hidden shadow-inner">
              <img src={sym.logo} alt={sym.short} className="w-full h-full object-contain" referrerPolicy="no-referrer" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h3 className="text-xl font-black italic tracking-tighter text-text-main group-hover:text-primary transition-colors">{sym.short}</h3>
                <span className={`px-2 py-0.5 rounded-md text-[8px] font-bold uppercase ${data?.change24h && data.change24h >= 0 ? 'bg-accent-buy/10 text-accent-buy' : 'bg-accent-sell/10 text-accent-sell'}`}>
                  {data?.change24h ? `${data.change24h > 0 ? '+' : ''}${data.change24h.toFixed(2)}%` : '0.00%'}
                </span>
              </div>
              <div className="text-[10px] font-mono text-text-muted uppercase tracking-widest flex items-center gap-2">
                {sym.id}
                <div className="w-1 h-1 rounded-full bg-border-strong" />
                {sym.type}
              </div>
            </div>
          </div>
          <div className="flex flex-col items-end">
            <div className={`p-2 rounded-lg border border-border-subtle transition-all duration-300 ${isLoading ? 'bg-primary/20 animate-pulse' : sig === 'BUY' ? 'bg-accent-buy text-white dark:text-black border-accent-buy shadow-lg shadow-accent-buy/20' : sig === 'SELL' ? 'bg-accent-sell text-white dark:text-black border-accent-sell shadow-lg shadow-accent-sell/20' : 'bg-transparent text-text-dim border-border-subtle'}`}>
              {isLoading ? <RefreshCw className="w-5 h-5 animate-spin" /> : sig === 'BUY' ? <TrendingUp className="w-5 h-5" /> : sig === 'SELL' ? <TrendingDown className="w-5 h-5" /> : <Clock className="w-5 h-5" />}
            </div>
            {data?.source && (
              <div className="mt-2 flex items-center gap-1.5 px-2 py-0.5 rounded-full border border-border-subtle bg-bg-base/30">
                <ShieldCheck className={`w-2.5 h-2.5 ${data.isRealTime ? 'text-accent-buy' : 'text-text-muted'}`} />
                <span className="text-[7px] font-bold font-mono uppercase tracking-widest text-text-dim truncate max-w-[60px]">
                  {data.isRealTime ? 'Verified' : 'Delayed'}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Main Stats Row */}
        <div className="mb-6">
          <div className="text-[32px] font-mono font-bold tracking-tighter text-text-main leading-none mb-2">
            {price ? formatPrice(price, sym.jpy, sym.id) : '---.----'}
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-bg-base/50 p-2 rounded-lg border border-border-subtle">
              <div className="text-[9px] font-mono text-text-dim uppercase mb-1">BID</div>
              <div className="text-xs font-mono font-bold text-text-main">{data?.bid ? formatPrice(data.bid, sym.jpy, sym.id) : '---'}</div>
            </div>
            <div className="bg-bg-base/50 p-2 rounded-lg border border-border-subtle">
              <div className="text-[9px] font-mono text-text-dim uppercase mb-1">ASK</div>
              <div className="text-xs font-mono font-bold text-text-main">{data?.ask ? formatPrice(data.ask, sym.jpy, sym.id) : '---'}</div>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between px-1">
            <div className="text-[10px] font-mono text-text-dim uppercase tracking-tighter">SPREAD: <span className="text-text-main font-bold">{data?.spread ? (sym.jpy ? (data.spread * 100).toFixed(1) : (data.spread * 10000).toFixed(1)) : '0.0'} PIPS</span></div>
            <div className="text-[10px] font-mono text-text-dim uppercase tracking-tighter">24H CHANGE: <span className={data?.change24h && data.change24h >= 0 ? 'text-accent-buy' : 'text-accent-sell'}>{data?.change24h ? `${data.change24h.toFixed(2)}%` : '---'}</span></div>
          </div>
        </div>

        <div className="h-4 w-full relative mb-4">
          {(!data?.df || data.df.length === 0) && !isLoading ? (
            <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-bg-base/80 backdrop-blur-[2px] rounded-xl border border-dashed border-border-subtle p-2 text-center">
              <span className="text-[8px] font-mono text-text-dim uppercase tracking-tighter">Market Data Link Failed</span>
            </div>
          ) : null}
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-2">
            {[
              { l: 'TP1', v: data?.signal?.tp, c: 'text-accent-buy' },
              { l: 'TP2', v: data?.signal?.tp2, c: 'text-accent-buy' },
              { l: 'SL', v: data?.signal?.sl, c: 'text-accent-sell' }
            ].map(lvl => (
              <div key={lvl.l} className="bg-bg-base p-2 rounded-lg border border-border-subtle flex flex-col items-center">
                <span className="text-[8px] font-bold text-text-dim uppercase mb-0.5">{lvl.l}</span>
                <span className={`text-[11px] font-mono font-bold truncate ${lvl.c}`}>{lvl.v ? formatPrice(lvl.v, sym.jpy, sym.id) : '---'}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between p-3 bg-bg-base rounded-xl border border-border-subtle group-hover:border-primary/30 transition-colors">
            <div className="flex flex-col">
              <span className="text-[8px] font-black text-text-dim uppercase tracking-widest mb-0.5">TREND_BIAS</span>
              <div className="flex items-center gap-1.5">
                <div className={`w-1.5 h-1.5 rounded-full ${bias === 'BULLISH' ? 'bg-accent-buy' : bias === 'BEARISH' ? 'bg-accent-sell' : 'bg-text-dim'}`} />
                <span className={`text-[11px] font-mono font-black ${bias === 'BULLISH' ? 'text-accent-buy' : bias === 'BEARISH' ? 'text-accent-sell' : 'text-text-muted'}`}>{bias}</span>
              </div>
            </div>
            <div className="flex flex-col items-end">
              <span className="text-[8px] font-black text-text-dim uppercase tracking-widest mb-0.5">MARKET_SIGNAL</span>
              <span className={`text-[11px] font-mono font-black uppercase ${sig === 'BUY' ? 'text-accent-buy' : sig === 'SELL' ? 'text-accent-sell' : 'text-accent-wait'}`}>{sig}</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
