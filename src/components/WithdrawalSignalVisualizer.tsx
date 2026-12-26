import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Shield, 
  Hash, 
  Zap, 
  ArrowRightLeft, 
  Lock, 
  Unlock,
  Activity,
  AlertCircle
} from 'lucide-react';

export default function WithdrawalSignalVisualizer() {
  const [isActive, setIsActive] = useState(false);
  const [logs, setLogs] = useState<{ id: number, msg: string, type: 'info' | 'success' | 'alert' }[]>([
    { id: 1, msg: "System idle. Monitoring network packets...", type: 'info' }
  ]);

  const triggerWithdrawal = () => {
    const isFunded = localStorage.getItem('glassi_is_funded') === 'true';

    if (!isFunded) {
      const errorLog: { id: number, msg: string, type: 'info' | 'success' | 'alert' } = { 
        id: Date.now(), 
        msg: "CRITICAL: No funds detected. Signal remains dormant.", 
        type: 'alert' 
      };
      setLogs(prev => [errorLog, ...prev].slice(0, 5));
      return;
    }

    setIsActive(true);
    const newLog: { id: number, msg: string, type: 'info' | 'success' | 'alert' } = { 
      id: Date.now(), 
      msg: "WITHDRAWAL_REQUEST detected. Activating Hash Signal...", 
      type: 'alert' 
    };
    setLogs(prev => [newLog, ...prev].slice(0, 5));
    
    setTimeout(() => {
      const successLog: { id: number, msg: string, type: 'info' | 'success' | 'alert' } = { 
        id: Date.now() + 1, 
        msg: "Signal broadcast successful. Hash remains unaltered.", 
        type: 'success' 
      };
      setLogs(prev => [successLog, ...prev].slice(0, 5));
    }, 2000);

    setTimeout(() => setIsActive(false), 15000);
  };

  const hashValue = "0x7d...f3a9";

  return (
    <div className="w-full max-w-4xl mx-auto p-8 rounded-[3rem] glass-card overflow-hidden">
      <div className="flex flex-col md:flex-row gap-12">
        {/* Visualizer Area */}
        <div className="flex-1 flex flex-col items-center">
          <div className="relative mb-8">
            {/* Outer Ring */}
            <motion.div 
              animate={{ rotate: isActive ? 360 : 0 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              className={`w-64 h-64 rounded-full border-2 border-dashed flex items-center justify-center transition-colors duration-500 ${
                isActive ? 'border-primary' : 'border-white/10'
              }`}
            >
              {/* Inner Core */}
              <div className={`w-48 h-48 rounded-full flex items-center justify-center transition-all duration-500 bg-white/5 border border-white/10 ${
                isActive ? 'shadow-[0_0_50px_rgba(242,125,38,0.3)] border-primary' : ''
              }`}>
                <div className="text-center">
                  <motion.div
                    animate={{ scale: isActive ? [1, 1.2, 1] : 1 }}
                    transition={{ duration: 0.5, repeat: isActive ? Infinity : 0 }}
                    className={`mb-2 mx-auto w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${
                      isActive ? 'bg-primary text-white' : 'bg-white/10 text-white/30'
                    }`}
                  >
                    {isActive ? <Zap className="w-6 h-6" /> : <Lock className="w-6 h-6" />}
                  </motion.div>
                  <div className={`text-[10px] font-mono uppercase tracking-[0.3em] font-bold ${isActive ? 'text-primary' : 'text-text-dim'}`}>
                    {isActive ? 'Signal_Active' : 'Signal_Passive'}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Pulse Effect */}
            <AnimatePresence>
              {isActive && (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1.5, opacity: 0.2 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="absolute inset-0 bg-primary rounded-full -z-10"
                />
              )}
            </AnimatePresence>
          </div>

          <div className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-center">
            <div className="text-[10px] font-mono text-text-dim uppercase tracking-widest mb-1">withdrawal_indicator_hash</div>
            <div className={`text-sm font-mono font-bold transition-colors ${isActive ? 'text-white' : 'text-white/40'}`}>
              {hashValue}
            </div>
          </div>
        </div>

        {/* Logic & Logs Area */}
        <div className="md:w-80 flex flex-col justify-between">
          <div>
            <h3 className="text-xl font-bold text-white mb-4">Protocol Analytics</h3>
            <p className="text-xs text-text-dim mb-8 leading-relaxed">
              The hash functions strictly as a withdrawal signal. It only "works" or activates when a user initiates a withdrawal; otherwise, it remains in a passive, unlinked state for all other users.
            </p>

            <div className="space-y-3 mb-8">
              {logs.map(log => (
                <motion.div 
                  key={log.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-start gap-3"
                >
                  <div className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${
                    log.type === 'success' ? 'bg-accent-buy' : log.type === 'alert' ? 'bg-primary' : 'bg-white/20'
                  }`} />
                  <p className="text-[10px] font-mono text-text-muted leading-tight">{log.msg}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <button 
            onClick={triggerWithdrawal}
            disabled={isActive}
            className={`w-full py-4 rounded-xl font-black text-[10px] uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 ${
              isActive 
              ? 'bg-white/5 text-white/20 cursor-wait' 
              : 'bg-primary text-white shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.98]'
            }`}
          >
            <ArrowRightLeft className="w-3 h-3" />
            Simulate Withdrawal
          </button>
        </div>
      </div>

      {/* Logic Explained */}
      <div className="mt-12 pt-8 border-t border-white/5 grid grid-cols-1 sm:grid-cols-2 gap-8">
        <div className="flex gap-4">
          <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
             <Unlock className="w-5 h-5 text-text-dim" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-1 font-mono">Signal Trigger</h4>
            <p className="text-[10px] text-text-muted leading-relaxed">Activation occurs ONLY on withdrawal. If a user does not withdraw money, the signal remains dormant and does not perform any function for them.</p>
          </div>
        </div>
        <div className="flex gap-4">
          <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
             <Shield className="w-5 h-5 text-text-dim" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-1 font-mono">Immutable Hash</h4>
            <p className="text-[10px] text-text-muted leading-relaxed">The hash is NEVER modified. It functions as a persistent, unalterable indicator that only signals activity during fund removal events.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
