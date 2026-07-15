"use client";

import { motion } from "framer-motion";
import { Cpu, Zap, ActivitySquare } from "lucide-react";
import { useEffect, useState } from "react";

export default function AIPredictionPanel() {
  const [analyzing, setAnalyzing] = useState(true);

  useEffect(() => {
    // Simulate initial analysis
    const timer = setTimeout(() => {
      setAnalyzing(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="glass-panel p-6 rounded-xl border border-[var(--color-neon-purple)] shadow-[0_0_20px_rgba(157,0,255,0.1)] h-full flex flex-col relative overflow-hidden">
      {/* Background Pulse Effect */}
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-20 -right-20 w-64 h-64 bg-[var(--color-neon-purple)] rounded-full blur-[80px] pointer-events-none"
      />

      <div className="flex items-center gap-3 mb-6 relative z-10">
        <div className="relative">
          <Cpu className="w-8 h-8 text-[var(--color-neon-purple)] relative z-10" />
          {analyzing && (
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="absolute inset-[-4px] border-2 border-[var(--color-neon-cyan)] border-t-transparent rounded-full"
            />
          )}
        </div>
        <div>
          <h3 className="text-xl font-bold text-white tracking-wide">Nexus Engine</h3>
          <p className="text-xs text-[var(--color-neon-cyan)] font-mono flex items-center gap-1">
            {analyzing ? (
              <>
                <motion.span animate={{ opacity: [1, 0.5, 1] }} transition={{ duration: 1.5, repeat: Infinity }}>
                  ANALYZING MARKET DATA...
                </motion.span>
              </>
            ) : (
              <>
                <Zap className="w-3 h-3" />
                SYSTEM OPTIMAL
              </>
            )}
          </p>
        </div>
      </div>

      <div className="flex-grow flex flex-col justify-center relative z-10 space-y-6">
        <div>
          <p className="text-sm text-gray-400 mb-2">Global Market Sentiment</p>
          <div className="flex items-center justify-between">
            <span className="text-3xl font-black text-[var(--color-neon-green)] tracking-widest drop-shadow-[0_0_8px_rgba(0,255,102,0.6)]">BULLISH</span>
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <motion.div 
                  key={i}
                  initial={{ height: 10 }}
                  animate={{ height: analyzing ? [10, 20 + Math.random() * 20, 10] : (i === 4 ? 15 : 25 + i * 5) }}
                  transition={{ duration: analyzing ? 0.5 : 1, repeat: analyzing ? Infinity : 0, delay: i * 0.1 }}
                  className="w-2 bg-[var(--color-neon-green)] rounded-t-sm shadow-[0_0_5px_var(--color-neon-green)]"
                />
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-[rgba(255,255,255,0.03)] p-3 rounded-lg border border-[rgba(255,255,255,0.05)]">
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-300 flex items-center gap-1"><ActivitySquare className="w-4 h-4 text-[var(--color-neon-pink)]"/> Volatility Index</span>
              <span className="text-white font-mono">High (78%)</span>
            </div>
            <div className="h-1 w-full bg-[#111] rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: "78%" }}
                transition={{ duration: 1.5, delay: 0.5 }}
                className="h-full bg-[var(--color-neon-pink)] shadow-[0_0_8px_var(--color-neon-pink)]"
              />
            </div>
          </div>

          <div className="bg-[rgba(255,255,255,0.03)] p-3 rounded-lg border border-[rgba(255,255,255,0.05)]">
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-300">24h Volume Prediction</span>
              <span className="text-[var(--color-neon-cyan)] font-mono">+12.4%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
