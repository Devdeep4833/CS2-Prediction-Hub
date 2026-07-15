"use client";

import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, AlertTriangle, ShieldCheck, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCurrency } from "@/context/CurrencyContext";

export interface MarketItem {
  id: string;
  name: string;
  weapon: string;
  image: string;
  price: number;
  predictionPercent: number;
  trend: "up" | "down";
  recommendation: "Buy Now" | "Hold" | "Sell" | "High Risk" | "Good Investment";
  confidence: number;
}

import Link from "next/link";

export default function MarketCard({ item, index = 0 }: { item: MarketItem; index?: number }) {
  const isPositive = item.trend === "up";
  const { convertPrice } = useCurrency();
  
  const getRecommendationIcon = () => {
    switch (item.recommendation) {
      case "Buy Now": return <TrendingUp className="w-4 h-4 text-[var(--color-neon-cyan)]" />;
      case "Hold": return <Clock className="w-4 h-4 text-gray-400" />;
      case "Sell": return <TrendingDown className="w-4 h-4 text-[var(--color-neon-red)]" />;
      case "High Risk": return <AlertTriangle className="w-4 h-4 text-[var(--color-neon-pink)]" />;
      case "Good Investment": return <ShieldCheck className="w-4 h-4 text-[var(--color-neon-green)]" />;
    }
  };

  const getRecommendationColor = () => {
    switch (item.recommendation) {
      case "Buy Now": return "text-[var(--color-neon-cyan)] border-[var(--color-neon-cyan)] bg-[rgba(0,243,255,0.05)]";
      case "Hold": return "text-gray-300 border-gray-600 bg-[rgba(255,255,255,0.05)]";
      case "Sell": return "text-[var(--color-neon-red)] border-[var(--color-neon-red)] bg-[rgba(255,0,60,0.05)]";
      case "High Risk": return "text-[var(--color-neon-pink)] border-[var(--color-neon-pink)] bg-[rgba(255,0,234,0.05)]";
      case "Good Investment": return "text-[var(--color-neon-green)] border-[var(--color-neon-green)] bg-[rgba(0,255,102,0.05)]";
    }
  };

  return (
    <Link href={`/item/${item.id}`} className="block h-full">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        whileHover={{ y: -5, scale: 1.02 }}
        className="glass-panel p-5 rounded-xl border border-[rgba(255,255,255,0.05)] hover:border-[rgba(255,255,255,0.2)] transition-all flex flex-col relative overflow-hidden group shadow-[0_4px_20px_rgba(0,0,0,0.5)] h-full cursor-pointer"
      >
        {/* Glow effect on hover */}
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-neon-cyan)] to-[var(--color-neon-purple)] opacity-0 group-hover:opacity-[0.05] transition-opacity duration-500 pointer-events-none" />
        
        <div className="flex justify-between items-start mb-4 relative z-10">
          <div className="flex-1 min-w-0">
            <h3 className="text-xs text-[var(--color-neon-cyan)] font-bold uppercase tracking-[0.2em] mb-1">{item.weapon}</h3>
            <h2 className="text-lg font-bold text-white leading-tight group-hover:text-[var(--color-neon-cyan)] transition-colors">{item.name}</h2>
          </div>
          <div className={cn(
            "px-2 py-1 rounded border flex items-center gap-1 text-xs font-bold shrink-0",
            getRecommendationColor()
          )}>
            {getRecommendationIcon()}
            {item.recommendation}
          </div>
        </div>

        <div className="relative h-32 w-full mb-4 flex items-center justify-center bg-[rgba(0,0,0,0.2)] rounded-lg border border-[rgba(255,255,255,0.02)]">
          {/* Placeholder image, fallback styling if image doesn't exist */}
          <div className="absolute inset-0 bg-radial-gradient from-[rgba(255,255,255,0.1)] to-transparent opacity-50" />
          <img 
            src={item.image || "https://placehold.co/200x150/111/333?text=Skin"} 
            alt={item.name} 
            className="max-h-24 object-contain drop-shadow-[0_10px_10px_rgba(0,0,0,0.5)] transform group-hover:scale-110 transition-transform duration-500" 
          />
        </div>

        <div className="flex justify-between items-end mb-4 relative z-10">
          <div>
            <p className="text-xs text-gray-400 mb-1">Current Price</p>
            <p className="text-2xl font-bold font-mono">{convertPrice(item.price)}</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-400 mb-1">AI Prediction</p>
            <p className={cn(
              "text-lg font-bold flex items-center justify-end gap-1",
              isPositive ? "text-[var(--color-neon-green)]" : "text-[var(--color-neon-red)]"
            )}>
              {isPositive ? "+" : "-"}{item.predictionPercent}%
              {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
            </p>
          </div>
        </div>

        {/* Confidence Bar */}
        <div className="mt-auto relative z-10">
          <div className="flex justify-between text-xs mb-1">
            <span className="text-gray-400">AI Confidence</span>
            <span className="text-gray-200 font-bold">{item.confidence}%</span>
          </div>
          <div className="h-1.5 w-full bg-[#111] rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${item.confidence}%` }}
              transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
              className={cn(
                "h-full rounded-full",
                item.confidence > 80 ? "bg-[var(--color-neon-cyan)] shadow-[0_0_10px_var(--color-neon-cyan)]" : 
                item.confidence > 60 ? "bg-[var(--color-neon-purple)] shadow-[0_0_10px_var(--color-neon-purple)]" : 
                "bg-gray-500"
              )}
            />
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
