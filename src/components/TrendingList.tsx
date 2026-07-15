"use client";

import { motion } from "framer-motion";
import { Flame, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { useCurrency } from "@/context/CurrencyContext";

import { useState, useEffect } from "react";

import Link from "next/link";

export default function TrendingList() {
  const [items, setItems] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { convertPrice } = useCurrency();

  useEffect(() => {
    async function fetchTrending() {
      try {
        // Fetch trending items (sorting by popular or price)
        const res = await fetch('/api/market?page=1&query=');
        const data = await res.json();
        setItems(data.items?.slice(0, 4) || []);
      } catch (error) {
        console.error("Failed to fetch trending:", error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchTrending();
  }, []);

  return (
    <div className="glass-panel p-6 rounded-xl border border-[rgba(255,255,255,0.05)] h-full">
      <div className="flex items-center gap-2 mb-6">
        <Flame className="w-6 h-6 text-[var(--color-neon-pink)] drop-shadow-[0_0_8px_rgba(255,0,234,0.6)]" />
        <h3 className="text-xl font-bold text-white tracking-wide">Trending Assets</h3>
      </div>

      <div className="space-y-4">
        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="h-12 w-full bg-[rgba(255,255,255,0.02)] animate-pulse rounded-lg" />
            ))}
          </div>
        ) : (
          items.map((item, index) => (
            <Link href={`/item/${item.id}`} key={item.id} className="block">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group flex items-center justify-between p-3 rounded-lg hover:bg-[rgba(255,255,255,0.03)] border border-transparent hover:border-[rgba(255,255,255,0.05)] transition-all cursor-pointer"
              >
              <div className="flex items-center gap-4">
                <div className="text-gray-500 font-mono text-sm w-4 group-hover:text-[var(--color-neon-cyan)] transition-colors">
                  0{index + 1}
                </div>
                <div className="w-12 h-8 bg-[rgba(0,0,0,0.3)] rounded flex items-center justify-center overflow-hidden border border-[rgba(255,255,255,0.05)]">
                  <img src={item.image} alt={item.name} className="w-full h-full object-contain opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all" />
                </div>
                <div>
                  <p className="text-white font-bold text-sm group-hover:text-[var(--color-neon-cyan)] transition-colors truncate max-w-[120px]">{item.name}</p>
                  <p className="text-xs text-gray-400">{item.recommendation || "Trending"}</p>
                </div>
              </div>

              <div className="text-right">
                <p className="text-white font-mono text-sm">{convertPrice(item.price)}</p>
                <p className={`text-xs font-bold flex items-center justify-end gap-0.5 ${item.trend === 'up' ? 'text-[var(--color-neon-green)]' : 'text-[var(--color-neon-red)]'}`}>
                  {item.trend === 'up' ? '+' : '-'}{item.predictionPercent}%
                  {item.trend === 'up' ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                </p>
              </div>
            </motion.div>
          </Link>
          ))
        )}
      </div>
      
      <button className="w-full mt-6 py-2 text-sm text-gray-400 hover:text-white border border-[rgba(255,255,255,0.1)] hover:border-[var(--color-neon-cyan)] rounded-md transition-all">
        View Full Market
      </button>
    </div>
  );
}
