import React from 'react';
import { motion } from 'motion/react';

interface SignalButtonProps {
  label: string;
  onClick?: () => void;
}

const SignalButton: React.FC<SignalButtonProps> = ({ label, onClick }) => {
  return (
    <motion.div 
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="relative p-[3px] bg-linear-to-r from-[#03a9f4] to-[#f441a5] rounded-[0.9em] transition-all duration-400 ease-in-out group cursor-pointer" 
      onClick={onClick}
    >
      {/* Glow Effect */}
      <div className="absolute inset-0 m-auto rounded-[0.9em] -z-10 bg-linear-to-r from-[#03a9f4] to-[#f441a5] blur-0 transition-all duration-400 group-hover:blur-[1.2em] group-active:blur-[0.2em]" />
      
      <button className="button-reset w-full whitespace-nowrap text-[1.1rem] sm:text-[1.3rem] px-[0.8em] py-[0.6em] rounded-[0.5em] border-none bg-black text-white font-bold cursor-pointer shadow-[2px_2px_3px_#000000b4] flex items-center justify-center min-w-[160px]">
        {label}
      </button>
    </motion.div>
  );
};

interface SignalButtonsProps {
  onSelect: (type: string) => void;
  activeType: string;
}

const SignalButtons: React.FC<SignalButtonsProps> = ({ onSelect, activeType }) => {
  const buttons = [
    { label: 'FOREX', type: 'Forex' },
    { label: 'XAUUSD', type: 'Commodity' },
    { label: 'STOCKS', type: 'Stocks' },
    { label: 'SCRYPTO', type: 'Crypto' }
  ];

  return (
    <div className="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-8 mb-16 mt-4 px-4 w-full max-w-4xl mx-auto">
      {buttons.map((btn, index) => (
        <motion.div
          key={btn.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="w-full sm:w-auto"
        >
          <motion.div 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`relative p-[3px] rounded-[0.9em] transition-all duration-400 ease-in-out group cursor-pointer ${activeType === btn.type ? 'bg-linear-to-r from-primary to-[#f441a5]' : 'bg-linear-to-r from-[#03a9f4] to-[#f441a5]'}`} 
            onClick={() => onSelect(btn.type)}
          >
            {/* Glow Effect */}
            <div className={`absolute inset-0 m-auto rounded-[0.9em] -z-10 bg-linear-to-r from-[#03a9f4] to-[#f441a5] transition-all duration-400 ${activeType === btn.type ? 'blur-[1.2em]' : 'blur-0 group-hover:blur-[1.2em] group-active:blur-[0.2em]'}`} />
            
            <button className={`button-reset w-full whitespace-nowrap text-[1.1rem] sm:text-[1.3rem] px-[0.8em] py-[0.6em] rounded-[0.5em] border-none text-white font-bold cursor-pointer shadow-[2px_2px_3px_#000000b4] flex items-center justify-center min-w-[160px] transition-colors ${activeType === btn.type ? 'bg-zinc-900' : 'bg-black'}`}>
              {btn.label}
            </button>
          </motion.div>
        </motion.div>
      ))}
      {activeType !== 'All' && (
        <button 
          onClick={() => onSelect('All')}
          className="text-text-muted hover:text-primary text-xs font-mono uppercase tracking-widest transition-colors"
        >
          [ Show All Assets ]
        </button>
      )}
    </div>
  );
};

export default SignalButtons;
