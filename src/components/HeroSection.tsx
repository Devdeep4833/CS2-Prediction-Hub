"use client";

import { motion } from "framer-motion";
import { ArrowRight, Activity } from "lucide-react";
import Link from "next/link";

export default function HeroSection() {
  return (
    <div className="relative overflow-hidden w-full min-h-[80vh] flex items-center justify-center">
      {/* Background glowing orbs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[var(--color-neon-cyan)] opacity-[0.03] blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute top-1/2 left-[30%] -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[var(--color-neon-purple)] opacity-[0.04] blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--color-neon-cyan)] bg-[rgba(0,243,255,0.05)] text-[var(--color-neon-cyan)] text-sm font-medium mb-6 shadow-[0_0_10px_rgba(0,243,255,0.2)]"
        >
          <Activity className="w-4 h-4" />
          <span>Live Market Analysis v2.4</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6"
          style={{ fontFamily: "var(--font-outfit)" }}
        >
          <span className="text-white drop-shadow-md">Counter Strike 2</span>
          <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-[var(--color-neon-cyan)] via-[var(--color-neon-purple)] to-[var(--color-neon-pink)] drop-shadow-[0_0_15px_rgba(157,0,255,0.4)]">
            Prediction Hub
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-lg md:text-xl text-gray-400 max-w-2xl mb-10"
        >
          Leverage cutting-edge AI to predict CS2 in-game item price trends. Make smarter investments with real-time analytics, confidence scores, and smart recommendations.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <Link href="/predictions" className="flex items-center justify-center gap-2 bg-gradient-to-r from-[var(--color-neon-purple)] to-[var(--color-neon-cyan)] text-white px-8 py-4 rounded-lg font-bold text-lg hover:shadow-[0_0_25px_rgba(0,243,255,0.6)] transition-all transform hover:-translate-y-1">
            Explore Predictions <ArrowRight className="w-5 h-5" />
          </Link>
          <button className="flex items-center justify-center gap-2 bg-transparent border border-[rgba(255,255,255,0.2)] text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-[rgba(255,255,255,0.05)] hover:border-[var(--color-neon-pink)] hover:shadow-[0_0_15px_rgba(255,0,234,0.3)] transition-all">
            Track Market
          </button>
        </motion.div>
      </div>

      {/* Floating abstract elements */}
      <motion.div 
        animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }} 
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[20%] left-[10%] w-24 h-24 border border-[var(--color-neon-cyan)] rounded-lg opacity-20 transform rotate-12 pointer-events-none hidden md:block"
      />
      <motion.div 
        animate={{ y: [0, 30, 0], rotate: [0, -10, 0] }} 
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[20%] right-[10%] w-32 h-32 border-2 border-[var(--color-neon-pink)] rounded-full opacity-10 pointer-events-none hidden md:block"
      />
    </div>
  );
}
