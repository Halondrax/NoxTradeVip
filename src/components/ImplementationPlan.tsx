import React from 'react';
import { motion } from 'motion/react';
import { 
  Code2, 
  Cpu, 
  Globe, 
  ShieldCheck, 
  Zap, 
  Layers, 
  Database, 
  Lock,
  ArrowRight,
  RefreshCw
} from 'lucide-react';

import WithdrawalSignalVisualizer from './WithdrawalSignalVisualizer';

export default function ImplementationPlan() {
  const specs = [
    {
      title: "Data Architecture",
      icon: <Database className="w-5 h-5" />,
      details: [
        "WebSocket feed integration for <20ms tick data",
        "Multi-provider failover (TwelveData, Binance, Finnhub)",
        "Server-side caching for 24h historical continuity",
        "Redundant quantitative bias computation engines"
      ]
    },
    {
      title: "Security & Payments",
      icon: <ShieldCheck className="w-5 h-5" />,
      details: [
        "AES-256 encrypted transaction hash verification",
        "Multi-chain QR payment gateway (TRC20, BEP20, SOL)",
        "Zero-trust execution locks on manual buy/sell",
        "Cold-storage address rotation protocol"
      ]
    },
    {
      title: "Withdrawal Hash Signaling",
      icon: <RefreshCw className="w-5 h-5" />,
      details: [
        "Persistent unalterable hash (Never modified after creation)",
        "Dormant state for all non-withdrawing network participants",
        "Activation ONLY during fund removal events (The Signal)",
        "Zero-functionality impact for users who do not withdraw"
      ]
    },
    {
      title: "UI/UX Framework",
      icon: <Layers className="w-5 h-5" />,
      details: [
        "React 19 + Vite 6 for optimized HMR and bundle size",
        "Tailwind CSS 4.0 'Glass-Morphic' design system",
        "Framer Motion engine for 60fps micro-interactions",
        "Responsive bento-grid layout for cross-device utility"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-bg-base pt-32 pb-20 px-6 sm:px-12">
      <div className="max-w-5xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold uppercase tracking-widest mb-6">
            <Code2 className="w-3 h-3" /> System_Documentation
          </div>
          <h1 className="text-4xl sm:text-6xl font-black text-text-main mb-6 leading-tight">
            NOX ASTRA <span className="text-primary italic font-serif">Implementation</span> & Architectural Roadmap.
          </h1>
          <p className="text-xl text-text-muted max-w-2xl leading-relaxed">
            A comprehensive technical blueprint of the NOX ASTRA Signal Terminal, detailing infrastructure, security protocols, and the withdrawal signaling ecosystem.
          </p>
        </motion.div>

        <div className="grid gap-8 mb-20">
          {specs.map((spec, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-bg-surface border border-border-subtle rounded-3xl p-8 hover:border-primary/30 transition-all group"
            >
              <div className="flex flex-col md:flex-row gap-8">
                <div className="md:w-64">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform">
                    {spec.icon}
                  </div>
                  <h3 className="text-lg font-bold text-text-main mb-2 uppercase tracking-wide">{spec.title}</h3>
                </div>
                <div className="flex-1 grid sm:grid-cols-2 gap-4">
                  {spec.details.map((detail, j) => (
                    <div key={j} className="flex items-start gap-3">
                      <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                      <p className="text-sm text-text-muted leading-relaxed">{detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black text-white uppercase tracking-tight mb-4 italic font-serif">Protocol Demonstration</h2>
            <p className="text-text-muted max-w-xl mx-auto">Live interactive simulation of the Withdrawal Signaling Hash system logic.</p>
          </div>
          <WithdrawalSignalVisualizer />
        </motion.div>

        {/* Integration Call to Action */}
        <div className="bg-gradient-to-br from-primary to-accent-buy rounded-[2.5rem] p-12 text-white relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-3xl font-black mb-4 uppercase tracking-tight">Ready for Deployment?</h2>
            <p className="text-white/80 max-w-xl mb-8 font-medium">
              The terminal is engineered for seamless API integration. Activate the institutional payment gateway to unlock high-fidelity quantitative processing.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="px-8 py-4 bg-white text-primary rounded-2xl font-black text-sm uppercase tracking-widest flex items-center gap-2 hover:shadow-xl transition-all active:scale-95">
                ACCESS_GATEWAY <ArrowRight className="w-4 h-4" />
              </button>
              <button className="px-8 py-4 bg-transparent border-2 border-white/30 text-white rounded-2xl font-black text-sm uppercase tracking-widest hover:border-white transition-all">
                VIEW_DOCS
              </button>
            </div>
          </div>
          <Zap className="absolute -right-20 -bottom-20 w-80 h-80 text-white/10 rotate-12" />
        </div>
      </div>
    </div>
  );
}
