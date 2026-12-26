import React from 'react';
import { motion } from 'motion/react';

interface ContentPageProps {
  title: string;
  category: string;
}

const ContentPage: React.FC<ContentPageProps> = ({ title, category }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto py-20 px-6"
    >
      <div className="mb-8">
        <span className="text-primary text-[10px] font-bold uppercase tracking-[0.4em] block mb-2">{category}</span>
        <h1 className="text-4xl sm:text-5xl font-bold text-text-main">{title}</h1>
      </div>
      
      <div className="prose prose-invert max-w-none text-text-muted space-y-6 leading-relaxed">
        <p className="text-lg">
          Welcome to the {title} page for Signal. We are dedicated to providing the most advanced quantitative intelligence and professional trading tools.
        </p>
        
        <section className="space-y-4 pt-4">
          <h2 className="text-2xl font-bold text-text-main">Empowering Modern Traders</h2>
          <p>
            Signal is at the forefront of financial technology, bridging the gap between institutional-grade quantitative analysis and individual traders. Our mission is to democratize high-frequency data and strategic intelligence through proprietary GLO-TECH™ visualization and live execution terminals.
          </p>
        </section>

        <section className="space-y-4 pt-4">
          <h2 className="text-2xl font-bold text-text-main">Our Commitment</h2>
          <p>
            Whether it's the {title} or our core trading engine, we prioritize security, speed, and accuracy above all else. Our infrastructure is engineered to handle massive data throughput while maintaining the lowest possible latency for our verified users.
          </p>
        </section>

        <div className="bg-bg-surface p-8 rounded-2xl border border-border-subtle mt-12">
          <h3 className="text-xl font-bold text-text-main mb-2">Need more information?</h3>
          <p className="text-sm mb-6">Our dedicated support team is available 24/7 to assist you with any inquiries regarding {title.toLowerCase()} or our platform.</p>
          <a 
            href="#" 
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white dark:text-black rounded-xl font-bold text-sm hover:scale-105 transition-transform"
          >
            Contact Support
          </a>
        </div>
      </div>
    </motion.div>
  );
};

export default ContentPage;
