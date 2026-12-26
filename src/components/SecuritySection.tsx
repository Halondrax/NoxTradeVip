import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Lock, Fingerprint, Activity, Terminal, Database, Server, RefreshCw, Cpu } from 'lucide-react';

const SecuritySection = () => {
  const securityCards = [
    {
      title: "GDPR/CCPA Compliance",
      icon: <ShieldCheck className="w-8 h-8 text-primary" />,
      description: "We maintain strict international privacy compliance standards to protect trader data and ensure transparent handling across global financial jurisdictions.",
      gradient: "from-blue-500/10 to-emerald-500/10"
    },
    {
      title: "Multi-Layer Encryption",
      icon: <Lock className="w-8 h-8 text-primary" />,
      description: "Trading activity, API connections, and account communications are secured using advanced AES-256 and TLS encryption layers.",
      gradient: "from-purple-500/10 to-blue-500/10"
    },
    {
      title: "Hardware Key Authentication",
      icon: <Fingerprint className="w-8 h-8 text-primary" />,
      description: "Enterprise-grade authentication including hardware security keys and multi-factor protection against unauthorized trading access.",
      gradient: "from-emerald-500/10 to-teal-500/10"
    }
  ];

  const trustIndicators = [
    { text: "Secure Trading Infrastructure", icon: <Server className="w-4 h-4" /> },
    { text: "Encrypted API Connections", icon: <Database className="w-4 h-4" /> },
    { text: "Real-Time Threat Monitoring", icon: <Activity className="w-4 h-4" /> },
    { text: "Institutional Security Standards", icon: <Terminal className="w-4 h-4" /> },
    { text: "AI Risk Protection", icon: <Cpu className="w-4 h-4" /> },
    { text: "Protected Trading Sessions", icon: <RefreshCw className="w-4 h-4" /> }
  ];

  return (
    <section className="relative py-24 px-6 overflow-hidden bg-bg-base">
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden opacity-20">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-500/10 blur-[120px] rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      {/* Candlestick Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none opacity-5">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: -100 }}
            transition={{ duration: 15 + i * 2, repeat: Infinity, ease: "linear", delay: i * 3 }}
            className="absolute flex flex-col items-center"
            style={{ 
              left: `${15 + i * 15}%`, 
              top: '80%'
            }}
          >
            <div className={`w-0.5 h-12 ${i % 2 === 0 ? 'bg-accent-buy' : 'bg-accent-sell'}`} />
            <div className={`w-3 h-8 rounded-sm ${i % 2 === 0 ? 'bg-accent-buy' : 'bg-accent-sell'}`} />
            <div className={`w-0.5 h-12 ${i % 2 === 0 ? 'bg-accent-buy' : 'bg-accent-sell'}`} />
          </motion.div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-[10px] font-bold uppercase tracking-[0.3em] text-primary mb-6"
          >
            <ShieldCheck className="w-3 h-3" />
            Security & Analytics Data Room
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight leading-[1.1]"
          >
            Our fundamental commitment to <br />
            <span className="text-primary italic font-serif">institutional-grade data sanitization.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-text-muted max-w-3xl mx-auto text-lg"
          >
            Advanced cybersecurity infrastructure engineered for secure forex, crypto, gold, and AI-powered trading operations.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {securityCards.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * i }}
              whileHover={{ y: -10 }}
              className={`relative group p-8 rounded-3xl border border-border-subtle bg-bg-surface/40 backdrop-blur-xl overflow-hidden glass-card`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${card.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              
              <div className="relative z-10">
                <div className="mb-6 p-4 rounded-2xl bg-bg-base border border-border-subtle w-fit group-hover:border-primary/50 transition-colors shadow-xl">
                  {card.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-4 group-hover:text-primary transition-colors">{card.title}</h3>
                <p className="text-text-muted leading-relaxed text-sm group-hover:text-text-main transition-colors">
                  {card.description}
                </p>
              </div>

              {/* Decorative Tech Lines */}
              <div className="absolute bottom-0 right-0 p-2 opacity-10 group-hover:opacity-30 transition-opacity">
                <div className="w-16 h-16 border-r-2 border-b-2 border-primary rounded-br-lg" />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {trustIndicators.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 + i * 0.1 }}
              className="flex items-center gap-3 px-4 py-3 rounded-xl border border-border-subtle bg-bg-surface/20 text-text-muted text-[10px] font-bold uppercase tracking-wider hover:border-primary/30 hover:text-primary transition-all cursor-default"
            >
              <span className="text-primary">{item.icon}</span>
              {item.text}
            </motion.div>
          ))}
        </div>

        {/* Global Protection Badge */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1 }}
          className="mt-16 pt-8 border-t border-border-subtle flex flex-col md:flex-row items-center justify-between gap-8"
        >
          <div className="flex items-center gap-6 grayscale opacity-50">
             {/* Mock Certifications / Indicators */}
             <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded bg-white/10 flex items-center justify-center font-black text-xs">A2</div>
                <span className="text-[10px] font-mono uppercase">Sanitization_Protocol</span>
             </div>
             <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded bg-white/10 flex items-center justify-center font-black text-xs">256</div>
                <span className="text-[10px] font-mono uppercase">AES_Layered</span>
             </div>
          </div>
          
          <div className="flex items-center gap-2 text-text-dim text-[10px] font-mono uppercase tracking-widest">
            <RefreshCw className="w-3 h-3 animate-spin-slow" />
            Active_Security_Engine: v4.2.0_MAX_BOT_SECURE
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SecuritySection;
