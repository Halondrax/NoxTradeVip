import os
import time
import pandas as pd
import numpy as np
from typing import Dict, List, Optional
from dataclasses import dataclass
from abc import ABC, abstractmethod

# --- Models ---

@dataclass
class Trade:
    symbol: str
    order_type: str  # 'BUY' or 'SELL'
    entry_price: float
    stop_loss: float
    take_profits: List[float]
    position_size: float
    timestamp: float
    status: str = 'OPEN'

# --- Risk Management Expert ---

class RiskManager:
    def __init__(self, daily_limit=0.03, max_risk_per_trade=0.01):
        self.daily_limit = daily_limit
        self.max_risk_per_trade = max_risk_per_trade
        self.daily_drawdown = 0.0
        
    def calculate_position_size(self, balance: float, entry: float, sl: float) -> float:
        risk_amount = balance * self.max_risk_per_trade
        sl_distance = abs(entry - sl)
        if sl_distance == 0: return 0
        return risk_amount / sl_distance

    def check_drawdown(self, equity: float, balance: float) -> bool:
        drawdown = (balance - equity) / balance
        return drawdown < self.daily_limit

# --- Technical Analysis Engine ---

class SignalGenerator:
    def calculate_indicators(self, df: pd.DataFrame):
        # RSI
        delta = df['close'].diff()
        gain = (delta.where(delta > 0, 0)).rolling(window=14).mean()
        loss = (-delta.where(delta < 0, 0)).rolling(window=14).mean()
        rs = gain / loss
        df['rsi'] = 100 - (100 / (1 + rs))
        
        # EMAs
        df['ema50'] = df['close'].ewm(span=50, adjust=False).mean()
        df['ema200'] = df['close'].ewm(span=200, adjust=False).mean()
        
        # ATR
        high_low = df['high'] - df['low']
        high_close = np.abs(df['high'] - df['close'].shift())
        low_close = np.abs(df['low'] - df['close'].shift())
        ranges = pd.concat([high_low, high_close, low_close], axis=1)
        true_range = np.max(ranges, axis=1)
        df['atr'] = true_range.rolling(14).mean()
        
        return df

    def get_signal(self, df: pd.DataFrame) -> Optional[Dict]:
        last = df.iloc[-1]
        
        # Bullish Entry: Price > EMA50 > EMA200 AND RSI < 70
        if last['close'] > last['ema50'] > last['ema200'] and last['rsi'] < 70:
            sl = last['close'] - (last['atr'] * 2)
            risk = last['close'] - sl
            return {
                'type': 'BUY',
                'entry': last['close'],
                'sl': sl,
                'tp': [last['close'] + (risk * 1.5), last['close'] + (risk * 2.5), last['close'] + (risk * 4.0)]
            }
            
        # Bearish Entry
        if last['close'] < last['ema50'] < last['ema200'] and last['rsi'] > 30:
            sl = last['close'] + (last['atr'] * 2)
            risk = sl - last['close']
            return {
                'type': 'SELL',
                'entry': last['close'],
                'sl': sl,
                'tp': [last['close'] - (risk * 1.5), last['close'] - (risk * 2.5), last['close'] - (risk * 4.0)]
            }
            
        return None

# --- Main Bot Execution Engine ---

class TradingBot:
    def __init__(self, api_key: str, secret: str, exchange: str = 'binance'):
        self.risk_manager = RiskManager()
        self.signal_gen = SignalGenerator()
        self.active_trades = []
        self.balance = 10000.0  # Initial Balance
        print(f"Bot Initialized on {exchange}...")

    def run_cycle(self, symbol: str, data: pd.DataFrame):
        print(f"Analyzing {symbol}...")
        df = self.signal_gen.calculate_indicators(data)
        signal = self.signal_gen.get_signal(df)
        
        if signal:
            pos_size = self.risk_manager.calculate_position_size(self.balance, signal['entry'], signal['sl'])
            trade = Trade(
                symbol=symbol,
                order_type=signal['type'],
                entry_price=signal['entry'],
                stop_loss=signal['sl'],
                take_profits=signal['tp'],
                position_size=pos_size,
                timestamp=time.time()
            )
            self.active_trades.append(trade)
            print(f"EXECUTED: {trade.order_type} on {trade.symbol} @ {trade.entry_price}")
            print(f"RISK: {self.risk_manager.max_risk_per_trade*100}% | SL: {trade.stop_loss} | TP: {trade.take_profits}")

# --- Sample Usage ---
if __name__ == "__main__":
    # In production, data would be fetched via CCXT or direct API
    sample_data = pd.DataFrame({
        'high': np.random.uniform(2300, 2400, 200),
        'low': np.random.uniform(2200, 2300, 200),
        'close': np.random.uniform(2250, 2350, 200)
    })
    
    bot = TradingBot("API_KEY", "SECRET")
    bot.run_cycle("XAU/USD", sample_data)
