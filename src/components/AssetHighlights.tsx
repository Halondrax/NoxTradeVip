import React from 'react';
import { motion } from 'motion/react';

export default function AssetHighlights() {
  return (
    <div className="asset-highlights-container mt-12 mb-8">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-12"
      >
        <p id="metal" className="highlight-text">FOREX</p>
		<p id="glass" className="highlight-text">STOCKS</p>
		<p id="glass" className="highlight-text">NASDAQ</p>
        <p id="plastic" className="highlight-text">CRYPTO</p>
      </motion.div>
    </div>
  );
}
