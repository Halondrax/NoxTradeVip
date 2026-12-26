import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Zap, BarChart3, Globe2, Layers, Cpu } from 'lucide-react';

export default function ServiceOverview() {
  const features = [
    {
      icon: <Zap className="w-5 h-5 text-primary" />,
      title: "Real-Time Execution",
      desc: "Instantaneous signal processing with <50ms latency across global markets."
    },
    {
      icon: <Layers className="w-5 h-5 text-primary" />,
      title: "SMC/ICT Framework",
      desc: "Proprietary algorithms identifying institutional liquidity and order blocks."
    },
    {
      icon: <Cpu className="w-5 h-5 text-primary" />,
      title: "Neural Bias Engine",
      desc: "AI-driven market sentiment analysis filtered through volume profiles."
    }
  ];

  return (
    <section className="py-24 px-6 sm:px-12 bg-bg-surface/30 border-y border-border-subtle relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.02] pointer-events-none">
        <div className="grid grid-cols-12 h-full w-full">
           {Array.from({ length: 48 }).map((_, i) => <div key={i} className="border-r border-b border-white" />)}
        </div>
      </div>

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold uppercase tracking-[0.3em] mb-8">
            <ShieldCheck className="w-3 h-3" /> NOX_ASTRA_Elite_Standard
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-text-main mb-8 leading-[1.1] tracking-tight">
            Translucent Quantitative <br /><span className="text-primary italic font-serif">Intelligence.</span>
          </h2>
          <p className="text-lg text-text-muted mb-10 leading-relaxed max-w-xl font-medium">
            NOX ASTRA provides retail traders with the same high-frequency quantitative tools used by major hedge funds. Our transparent terminal monitors institutional footprint, order flow imbalances, and macro-economic correlations in real-time.
          </p>

          <div className="grid sm:grid-cols-3 gap-6 mb-12">
            {features.map((f, i) => (
              <div key={i} className="space-y-4 group">
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-primary/20 group-hover:border-primary/50 transition-all duration-500 shadow-xl">
                  {f.icon}
                </div>
                <h4 className="text-[10px] font-black text-text-main uppercase tracking-[0.2em]">{f.title}</h4>
                <p className="text-[10px] text-text-dim leading-relaxed font-medium">{f.desc}</p>
              </div>
            ))}
          </div>


        </div>

        <div className="relative">
          <div className="aspect-square bg-gradient-to-tr from-primary/30 to-accent-buy/20 rounded-[4rem] blur-[100px] opacity-40 absolute -inset-20" />
          <div className="relative glass-card rounded-[3rem] p-10 shadow-2xl overflow-hidden border-white/20">
             <div className="flex items-center gap-4 mb-10">
                <div className="flex gap-2">
                   <div className="w-4 h-4 rounded-full bg-white/5 border border-white/10" />
                   <div className="w-4 h-4 rounded-full bg-white/5 border border-white/10" />
                   <div className="w-4 h-4 rounded-full bg-white/5 border border-white/10" />
                </div>
                <div className="h-px flex-1 bg-white/10" />
                <span className="text-[10px] font-mono text-text-dim uppercase tracking-[0.3em] font-bold">NOX_ASTRA_OS_v4.2</span>
             </div>
             
             <div className="space-y-6">
                {[
                  { label: "Institutional Liquidity", value: 92, color: "bg-primary" },
                  { label: "Algorithm Stability", value: 99, color: "bg-accent-buy" },
                  { label: "Market Volatility", value: 45, color: "bg-accent-wait" }
                ].map((s, i) => (
                  <div key={i} className="space-y-2">
                    <div className="flex justify-between items-end">
                      <span className="text-[10px] font-mono text-text-muted uppercase tracking-widest">{s.label}</span>
                      <span className="text-xs font-mono font-bold text-text-main">{s.value}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-bg-surface rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${s.value}%` }}
                        viewport={{ once: true }}
                        className={`h-full ${s.color}`}
                      />
                    </div>
                  </div>
                ))}
             </div>

             <div className="mt-12 p-6 bg-primary/5 border border-primary/20 rounded-3xl">
                <div className="flex items-center gap-4 mb-4">
                   <BarChart3 className="w-6 h-6 text-primary" />
                   <h4 className="text-sm font-bold text-text-main uppercase tracking-widest">Active Bias: Bullish</h4>
                </div>
                <p className="text-[10px] text-text-muted font-mono leading-relaxed">
                  The terminal has detected significant buy-side order flow at critical 4H support levels. Institutional long positions are increasing across G10 currencies.
                </p>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}
