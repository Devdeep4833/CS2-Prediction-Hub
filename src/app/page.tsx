"use client";

import HeroSection from "@/components/HeroSection";
import MarketCard, { MarketItem } from "@/components/MarketCard";
import InteractiveGraph from "@/components/InteractiveGraph";
import AIPredictionPanel from "@/components/AIPredictionPanel";
import TrendingList from "@/components/TrendingList";
import { Search, Filter } from "lucide-react";
import { motion } from "framer-motion";

import { useState, useEffect } from "react";

export default function Home() {
  const [items, setItems] = useState<MarketItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    async function fetchTrending() {
      setIsLoading(true);
      try {
        // Fetch most popular items for the homepage
        const res = await fetch(`/api/market?page=1&query=${encodeURIComponent(searchQuery)}`);
        const data = await res.json();
        setItems(data.items?.slice(0, 6) || []);
      } catch (error) {
        console.error("Failed to fetch trending items:", error);
      } finally {
        setIsLoading(false);
      }
    }
    
    const timeoutId = setTimeout(() => {
      fetchTrending();
    }, 500);
    
    return () => clearTimeout(timeoutId);
  }, [searchQuery]);
  return (
    <div className="flex flex-col min-h-screen pb-20">
      <HeroSection />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full space-y-12">
        {/* Market Overview Section */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-bold text-white tracking-wide" style={{ fontFamily: "var(--font-outfit)" }}>Market Overview</h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <InteractiveGraph />
            </div>
            <div className="grid grid-rows-2 gap-6 lg:col-span-1 h-full">
              <AIPredictionPanel />
              <TrendingList />
            </div>
          </div>
        </section>

        {/* AI Predictions Section */}
        <section>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <h2 className="text-3xl font-bold text-white tracking-wide" style={{ fontFamily: "var(--font-outfit)" }}>AI Predictions</h2>
            
            <div className="flex gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Search skins..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] rounded-md pl-9 pr-4 py-2 text-sm text-white focus:outline-none focus:border-[var(--color-neon-cyan)] focus:shadow-[0_0_10px_rgba(0,243,255,0.2)] transition-all w-full md:w-64"
                />
              </div>
            </div>
          </div>

          {isLoading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[var(--color-neon-cyan)] shadow-[0_0_15px_rgba(0,243,255,0.5)]"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {items.map((item, i) => (
                <MarketCard key={item.id} item={item} index={i} />
              ))}
            </div>
          )}
          
          <div className="flex justify-center mt-10">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-transparent border border-[var(--color-neon-cyan)] text-[var(--color-neon-cyan)] px-8 py-3 rounded-md font-bold tracking-widest uppercase hover:bg-[rgba(0,243,255,0.1)] hover:shadow-[0_0_20px_rgba(0,243,255,0.4)] transition-all"
            >
              Load More Predictions
            </motion.button>
          </div>
        </section>
      </main>
    </div>
  );
}
