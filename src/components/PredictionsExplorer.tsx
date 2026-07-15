"use client";

import { useState, useMemo, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, SlidersHorizontal, ArrowUpDown, ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import { explorerItems, ItemCategory, ExplorerItem } from "@/lib/mockData";
import MarketCard from "@/components/MarketCard";
import { useSearchParams } from "next/navigation";

type SortOption = "A-Z" | "Price High-Low" | "Price Low-High" | "Prediction";

export default function PredictionsExplorer() {
  const searchParams = useSearchParams();
  const activeCategory = searchParams.get("category") || "All";
  
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("A-Z");
  const [isSortOpen, setIsSortOpen] = useState(false);
  const sortRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (sortRef.current && !sortRef.current.contains(event.target as Node)) {
        setIsSortOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  
  // Data state
  const [items, setItems] = useState<ExplorerItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const [totalCount, setTotalCount] = useState(0);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 24;

  const sortOptions: SortOption[] = ["A-Z", "Price High-Low", "Price Low-High", "Prediction"];
  const recommendations: ("Buy Now" | "Hold" | "Sell" | "High Risk" | "Good Investment")[] = ["Buy Now", "Hold", "Sell", "High Risk", "Good Investment"];

  // Fetch live skins from Steam API Proxy
  useEffect(() => {
    async function fetchSkins() {
      setIsLoading(true);
      setErrorMsg("");
      
      try {
        const res = await fetch(`/api/market?page=${currentPage}&query=${encodeURIComponent(searchQuery)}&category=${encodeURIComponent(activeCategory)}`);
        
        if (!res.ok) {
          if (res.status === 429) {
            throw new Error("Steam is rate limiting us right now. Please wait a few seconds before changing pages.");
          }
          throw new Error("Failed to fetch live market data.");
        }
        
        const data = await res.json();
        if (data.error) throw new Error(data.error);

        setItems(data.items || []);
        setTotalCount(data.total_count || 0);
      } catch (error: any) {
        console.error("Error fetching skins:", error);
        setErrorMsg(error.message || "Failed to load live skins.");
      } finally {
        setIsLoading(false);
      }
    }
    
    // Add a slight debounce to the search query so we don't hammer Steam while typing
    const timeoutId = setTimeout(() => {
      fetchSkins();
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [currentPage, searchQuery, activeCategory]);

  // Reset to page 1 when search or category changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, activeCategory]);

  const filteredAndSortedItems = useMemo(() => {
    let sortedItems = [...items];

    // Sort Items (Steam handles A-Z usually but we'll sort the current page just in case)
    sortedItems.sort((a, b) => {
      switch (sortBy) {
        case "A-Z":
          return a.name.localeCompare(b.name);
        case "Price High-Low":
          return b.price - a.price;
        case "Price Low-High":
          return a.price - b.price;
        case "Prediction":
          return b.predictionPercent - a.predictionPercent;
        default:
          return 0;
      }
    });

    return sortedItems;
  }, [items, sortBy]);

  // Pagination logic
  const totalPages = Math.ceil(totalCount / itemsPerPage);
  const paginatedItems = filteredAndSortedItems; // Items are already paginated by the API

  return (
    <div className="w-full space-y-8">
      {/* Controls Bar */}
      <div className="flex flex-col gap-4 glass-panel p-4 rounded-xl border border-[rgba(255,255,255,0.05)]">
        
        {/* Search & Sort */}
        <div className="flex gap-4 w-full justify-between items-center">
          <div className="relative flex-grow lg:flex-grow-0 lg:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search database..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-[#0f172a] border border-[rgba(255,255,255,0.1)] rounded-lg pl-9 pr-4 py-2 text-sm text-white focus:outline-none focus:border-[var(--color-neon-purple)] focus:shadow-[0_0_10px_rgba(157,0,255,0.2)] transition-all w-full lg:w-64"
            />
          </div>
          
          <div className="relative" ref={sortRef}>
            <button 
              onClick={() => setIsSortOpen(!isSortOpen)}
              className="flex items-center gap-2 bg-[#0f172a] border border-[rgba(255,255,255,0.1)] rounded-lg px-4 py-2 text-sm text-gray-300 hover:text-white hover:border-[var(--color-neon-purple)] transition-all h-full"
            >
              <ArrowUpDown className="w-4 h-4" /> 
              <span className="hidden sm:inline">Sort: </span>
              <span className="font-semibold text-white">{sortBy}</span>
            </button>

            <AnimatePresence>
              {isSortOpen && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute right-0 mt-2 w-48 rounded-lg shadow-xl py-2 bg-[#0f172a] border border-[var(--color-neon-purple)] neon-border-purple z-50"
                >
                  {sortOptions.map(option => (
                    <button
                      key={option}
                      onClick={() => {
                        setSortBy(option);
                        setIsSortOpen(false);
                      }}
                      className={`block w-full text-left px-4 py-2 text-sm transition-colors ${
                        sortBy === option ? "text-[var(--color-neon-cyan)] bg-[rgba(0,243,255,0.1)] font-bold" : "text-gray-300 hover:bg-[rgba(157,0,255,0.1)] hover:text-white"
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Results Meta */}
      <div className="flex justify-between items-center text-sm text-gray-400 px-2">
        <p>Showing Page <span className="font-bold text-white">{currentPage}</span> of <span className="font-bold text-white">{totalPages}</span> ({totalCount.toLocaleString()} items total on Steam Market)</p>
      </div>

      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-32">
          <Loader2 className="w-12 h-12 text-[var(--color-neon-cyan)] animate-spin mb-4" />
          <p className="text-white font-mono animate-pulse">Connecting to Steam Market Servers...</p>
        </div>
      ) : errorMsg ? (
        <div className="flex flex-col items-center justify-center py-20 text-[var(--color-neon-red)]">
          <SlidersHorizontal className="w-16 h-16 mb-4 opacity-50" />
          <h3 className="text-xl font-bold mb-2">Connection Error</h3>
          <p className="text-center max-w-md">{errorMsg}</p>
        </div>
      ) : paginatedItems.length > 0 ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            <AnimatePresence mode="popLayout">
              {paginatedItems.map((item, index) => (
                <motion.div
                  layout
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                >
                  <MarketCard item={item} index={0} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-4 mt-12 mb-8">
              <button 
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="flex items-center gap-2 px-4 py-2 bg-[#0f172a] border border-[rgba(255,255,255,0.1)] rounded-lg text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[rgba(255,255,255,0.05)] transition-colors"
              >
                <ChevronLeft className="w-4 h-4" /> Prev
              </button>
              
              <span className="text-gray-400 font-mono">
                Page <span className="text-white font-bold">{currentPage}</span> of {totalPages}
              </span>

              <button 
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="flex items-center gap-2 px-4 py-2 bg-[#0f172a] border border-[rgba(255,255,255,0.1)] rounded-lg text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[rgba(255,255,255,0.05)] transition-colors"
              >
                Next <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-gray-500">
          <SlidersHorizontal className="w-16 h-16 mb-4 opacity-50" />
          <h3 className="text-xl font-bold text-white mb-2">No items found</h3>
          <p>Try adjusting your search query or filters.</p>
        </div>
      )}
    </div>
  );
}
