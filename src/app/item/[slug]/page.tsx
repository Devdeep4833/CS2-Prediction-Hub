"use client";

import { use, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle, 
  ShieldCheck, 
  Clock, 
  ChevronDown, 
  ChevronLeft, 
  Loader2,
  Sparkles,
  Award
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useCurrency } from "@/context/CurrencyContext";

interface Variant {
  id: string;
  name: string;
  wear: string;
  isStatTrak: boolean;
  price: number;
  predictionPercent: number;
  trend: "up" | "down";
  recommendation: "Buy Now" | "Hold" | "Sell" | "High Risk" | "Good Investment";
  confidence: number;
  image: string;
}

interface SkinData {
  baseName: string;
  weapon: string;
  category: string;
  image: string;
  variants: Variant[];
  statTrakVariants: Variant[];
}

export default function ItemDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const router = useRouter();
  const { convertPrice } = useCurrency();

  const [data, setData] = useState<SkinData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showStatTrak, setShowStatTrak] = useState(false);

  useEffect(() => {
    async function fetchDetails() {
      setIsLoading(true);
      setError(null);
      try {
        const res = await fetch(`/api/item/${slug}`);
        if (!res.ok) {
          if (res.status === 404) {
            throw new Error("Skin details not found.");
          }
          throw new Error("Failed to fetch skin details.");
        }
        const json = await res.json();
        if (json.error) {
          throw new Error(json.error);
        }
        console.log(`[Frontend Details Audit] Loaded data for: "${json.baseName}"`);
        console.log(` -> Standard variants received: ${json.variants?.length || 0}`);
        console.log(` -> StatTrak variants received: ${json.statTrakVariants?.length || 0}`);
        setData(json);
      } catch (err: any) {
        console.error("Error loading item details:", err);
        setError(err.message || "Failed to load skin data.");
      } finally {
        setIsLoading(false);
      }
    }

    if (slug) {
      fetchDetails();
    }
  }, [slug]);

  const getRecommendationIcon = (recommendation: string) => {
    switch (recommendation) {
      case "Buy Now": return <TrendingUp className="w-4 h-4 text-[var(--color-neon-cyan)]" />;
      case "Hold": return <Clock className="w-4 h-4 text-gray-400" />;
      case "Sell": return <TrendingDown className="w-4 h-4 text-[var(--color-neon-red)]" />;
      case "High Risk": return <AlertTriangle className="w-4 h-4 text-[var(--color-neon-pink)]" />;
      case "Good Investment": return <ShieldCheck className="w-4 h-4 text-[var(--color-neon-green)]" />;
      default: return null;
    }
  };

  const getRecommendationColor = (recommendation: string) => {
    switch (recommendation) {
      case "Buy Now": return "text-[var(--color-neon-cyan)] border-[var(--color-neon-cyan)] bg-[rgba(0,243,255,0.05)]";
      case "Hold": return "text-gray-300 border-gray-600 bg-[rgba(255,255,255,0.05)]";
      case "Sell": return "text-[var(--color-neon-red)] border-[var(--color-neon-red)] bg-[rgba(255,0,60,0.05)]";
      case "High Risk": return "text-[var(--color-neon-pink)] border-[var(--color-neon-pink)] bg-[rgba(255,0,234,0.05)]";
      case "Good Investment": return "text-[var(--color-neon-green)] border-[var(--color-neon-green)] bg-[rgba(0,255,102,0.05)]";
      default: return "";
    }
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[80vh]">
        <Loader2 className="w-12 h-12 text-[var(--color-neon-cyan)] animate-spin mb-4" />
        <p className="text-white font-mono animate-pulse">Running Nexus Analysis on {slug.replace(/-/g, ' ').toUpperCase()}...</p>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[80vh] text-[var(--color-neon-red)] px-4">
        <AlertTriangle className="w-16 h-16 mb-4 opacity-50" />
        <h3 className="text-xl font-bold mb-2">Error Loading Details</h3>
        <p className="text-center max-w-md mb-6">{error || "Could not retrieve details."}</p>
        <button 
          onClick={() => router.push("/predictions")}
          className="flex items-center gap-2 px-6 py-3 bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] rounded-lg text-white hover:text-[var(--color-neon-cyan)] hover:border-[var(--color-neon-cyan)] transition-colors"
        >
          <ChevronLeft className="w-4 h-4" /> Back to Predictions
        </button>
      </div>
    );
  }

  console.log(`[Frontend Render Audit] Rendering standard: ${data.variants.length}, StatTrak: ${data.statTrakVariants.length}`);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-12">
      {/* Back Button */}
      <button 
        onClick={() => router.back()}
        className="flex items-center gap-2 text-gray-400 hover:text-[var(--color-neon-cyan)] transition-colors group cursor-pointer text-sm font-semibold tracking-wider uppercase"
      >
        <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        Back
      </button>

      {/* Hero Header Section */}
      <div className="glass-panel p-8 rounded-2xl border border-[rgba(255,255,255,0.05)] relative overflow-hidden flex flex-col md:flex-row items-center gap-8 shadow-[0_8px_30px_rgba(0,0,0,0.7)]">
        {/* Glow effect behind image */}
        <div className="absolute top-1/2 left-1/2 md:left-1/4 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-gradient-to-br from-[var(--color-neon-cyan)] to-[var(--color-neon-purple)] rounded-full blur-[100px] opacity-15 pointer-events-none" />
        
        {/* Skin Image */}
        <div className="relative w-64 h-64 md:w-80 md:h-80 flex items-center justify-center bg-[rgba(0,0,0,0.3)] rounded-2xl border border-[rgba(255,255,255,0.02)] shrink-0 overflow-hidden">
          <div className="absolute inset-0 bg-radial-gradient from-[rgba(255,255,255,0.1)] to-transparent opacity-30" />
          <motion.img 
            initial={{ scale: 0.9, y: 10 }}
            animate={{ 
              scale: 1, 
              y: [0, -10, 0],
            }}
            transition={{
              scale: { duration: 0.5 },
              y: { duration: 6, repeat: Infinity, ease: "easeInOut" }
            }}
            src={data.image} 
            alt={data.baseName} 
            className="max-h-52 md:max-h-64 object-contain drop-shadow-[0_15px_15px_rgba(0,0,0,0.7)] animate-float"
          />
        </div>

        {/* Skin Info */}
        <div className="flex-1 w-full text-center md:text-left space-y-6 relative z-10">
          <div>
            <span className="text-xs text-[var(--color-neon-cyan)] font-bold uppercase tracking-[0.25em] block mb-2">{data.weapon} | {data.category}</span>
            <h1 className="text-4xl md:text-5xl font-black text-white leading-tight font-outfit" style={{ fontFamily: "var(--font-outfit)" }}>{data.baseName}</h1>
          </div>

          <p className="text-gray-400 max-w-xl text-sm leading-relaxed">
            Market analytics and real-time AI projections for all variants of <strong className="text-white">{data.baseName}</strong>. Select conditions below to view comprehensive buy, hold, and sell signals.
          </p>

          <div className="flex flex-wrap gap-4 justify-center md:justify-start">
            <div className="glass-panel px-4 py-3 rounded-lg border border-[rgba(255,255,255,0.05)] text-center min-w-[120px]">
              <span className="text-[10px] text-gray-400 block uppercase tracking-wider mb-1">Standard Wears</span>
              <span className="text-xl font-bold font-mono text-white">{data.variants.length}</span>
            </div>
            <div className="glass-panel px-4 py-3 rounded-lg border border-[rgba(255,255,255,0.05)] text-center min-w-[120px]">
              <span className="text-[10px] text-gray-400 block uppercase tracking-wider mb-1">StatTrak™ Wears</span>
              <span className="text-xl font-bold font-mono text-[var(--color-neon-pink)]">{data.statTrakVariants.length}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Wear Variants Section */}
      <div className="space-y-6">
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="w-5 h-5 text-[var(--color-neon-cyan)]" />
          <h2 className="text-2xl font-bold text-white tracking-wide" style={{ fontFamily: "var(--font-outfit)" }}>Standard Wear Projections</h2>
        </div>

        <div className="space-y-4">
          {data.variants.map((variant, index) => {
            const isPositive = variant.trend === "up";
            return (
              <motion.div
                key={variant.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="glass-panel p-5 rounded-xl border border-[rgba(255,255,255,0.05)] hover:border-[rgba(255,255,255,0.15)] hover:bg-[rgba(255,255,255,0.01)] transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-6"
              >
                {/* Wear & Recommendation */}
                <div className="flex items-center justify-between lg:justify-start gap-4 lg:w-1/4">
                  <span className="text-lg font-bold text-white">{variant.wear}</span>
                  <div className={cn(
                    "px-2.5 py-1 rounded border flex items-center gap-1 text-xs font-bold shrink-0",
                    getRecommendationColor(variant.recommendation)
                  )}>
                    {getRecommendationIcon(variant.recommendation)}
                    {variant.recommendation}
                  </div>
                </div>

                {/* Price */}
                <div className="flex flex-col lg:w-1/6">
                  <span className="text-xs text-gray-400 uppercase tracking-wider mb-1">Current Price</span>
                  <span className="text-xl font-bold font-mono text-white">{convertPrice(variant.price)}</span>
                </div>

                {/* AI Prediction */}
                <div className="flex flex-col lg:w-1/6">
                  <span className="text-xs text-gray-400 uppercase tracking-wider mb-1">AI Prediction</span>
                  <span className={cn(
                    "text-lg font-bold flex items-center gap-1",
                    isPositive ? "text-[var(--color-neon-green)]" : "text-[var(--color-neon-red)]"
                  )}>
                    {isPositive ? "+" : "-"}{variant.predictionPercent}%
                    {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                  </span>
                </div>

                {/* AI Confidence */}
                <div className="flex flex-col flex-1">
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-gray-400">AI Confidence</span>
                    <span className="text-gray-200 font-bold">{variant.confidence}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-[#111] rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${variant.confidence}%` }}
                      transition={{ duration: 0.8, delay: 0.2 }}
                      className={cn(
                        "h-full rounded-full",
                        variant.confidence > 80 ? "bg-[var(--color-neon-cyan)] shadow-[0_0_10px_var(--color-neon-cyan)]" : 
                        variant.confidence > 60 ? "bg-[var(--color-neon-purple)] shadow-[0_0_10px_var(--color-neon-purple)]" : 
                        "bg-gray-500"
                      )}
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* StatTrak Toggle Button & Section */}
      {data.statTrakVariants && data.statTrakVariants.length > 0 && (
        <div className="space-y-6 pt-4 border-t border-[rgba(255,255,255,0.05)]">
          <div className="flex justify-center">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setShowStatTrak(!showStatTrak)}
              className={cn(
                "flex items-center gap-2 px-8 py-4 rounded-xl border font-bold text-sm tracking-wider uppercase transition-all shadow-[0_4px_20px_rgba(0,0,0,0.3)] cursor-pointer",
                showStatTrak 
                  ? "bg-[rgba(255,100,0,0.1)] border-[rgba(255,100,0,0.5)] text-[rgb(255,120,0)] shadow-[0_0_15px_rgba(255,100,0,0.2)]" 
                  : "bg-transparent border-[var(--color-neon-purple)] text-[var(--color-neon-purple)] hover:bg-[rgba(157,0,255,0.05)] hover:shadow-[0_0_15px_rgba(157,0,255,0.2)]"
              )}
            >
              <Award className="w-5 h-5 shrink-0" />
              {showStatTrak ? "Hide StatTrak™ Versions" : "View StatTrak™ Versions"}
              <ChevronDown className={cn("w-5 h-5 transition-transform duration-300", showStatTrak && "rotate-180")} />
            </motion.button>
          </div>

          {/* StatTrak Section */}
          <AnimatePresence initial={false}>
            {showStatTrak && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <div className="space-y-6 py-4">
                  <div className="flex items-center gap-2">
                    <Award className="w-5 h-5 text-[rgb(255,120,0)]" />
                    <h2 className="text-2xl font-bold text-[rgb(255,120,0)] tracking-wide font-outfit">StatTrak™ Projections</h2>
                  </div>

                  <div className="space-y-4">
                    {data.statTrakVariants.map((variant, index) => {
                      const isPositive = variant.trend === "up";
                      return (
                        <motion.div
                          key={variant.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3, delay: index * 0.05 }}
                          className="glass-panel p-5 rounded-xl border border-[rgba(255,100,0,0.1)] hover:border-[rgba(255,100,0,0.3)] hover:bg-[rgba(255,100,0,0.01)] transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-6"
                        >
                          {/* Wear & Recommendation */}
                          <div className="flex items-center justify-between lg:justify-start gap-4 lg:w-1/4">
                            <span className="text-lg font-bold text-[rgb(255,120,0)]">{variant.wear}</span>
                            <div className={cn(
                              "px-2.5 py-1 rounded border flex items-center gap-1 text-xs font-bold shrink-0",
                              getRecommendationColor(variant.recommendation)
                            )}>
                              {getRecommendationIcon(variant.recommendation)}
                              {variant.recommendation}
                            </div>
                          </div>

                          {/* Price */}
                          <div className="flex flex-col lg:w-1/6">
                            <span className="text-xs text-gray-400 uppercase tracking-wider mb-1">Current Price</span>
                            <span className="text-xl font-bold font-mono text-white">{convertPrice(variant.price)}</span>
                          </div>

                          {/* AI Prediction */}
                          <div className="flex flex-col lg:w-1/6">
                            <span className="text-xs text-gray-400 uppercase tracking-wider mb-1">AI Prediction</span>
                            <span className={cn(
                              "text-lg font-bold flex items-center gap-1",
                              isPositive ? "text-[var(--color-neon-green)]" : "text-[var(--color-neon-red)]"
                            )}>
                              {isPositive ? "+" : "-"}{variant.predictionPercent}%
                              {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                            </span>
                          </div>

                          {/* AI Confidence */}
                          <div className="flex flex-col flex-1">
                            <div className="flex justify-between text-xs mb-1.5">
                              <span className="text-gray-400">AI Confidence</span>
                              <span className="text-gray-200 font-bold">{variant.confidence}%</span>
                            </div>
                            <div className="h-1.5 w-full bg-[#111] rounded-full overflow-hidden">
                              <motion.div 
                                initial={{ width: 0 }}
                                animate={{ width: `${variant.confidence}%` }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                                className="h-full rounded-full bg-[rgb(255,100,0)] shadow-[0_0_10px_rgba(255,100,0,0.5)]"
                              />
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
