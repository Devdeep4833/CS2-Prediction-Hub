"use client";

import { useState } from "react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { motion } from "framer-motion";
import { useCurrency } from "@/context/CurrencyContext";

const data = {
  "1D": [
    { time: "00:00", price: 1200 }, { time: "04:00", price: 1215 },
    { time: "08:00", price: 1190 }, { time: "12:00", price: 1240 },
    { time: "16:00", price: 1280 }, { time: "20:00", price: 1265 },
    { time: "24:00", price: 1290 }
  ],
  "1W": [
    { time: "Mon", price: 1150 }, { time: "Tue", price: 1180 },
    { time: "Wed", price: 1140 }, { time: "Thu", price: 1200 },
    { time: "Fri", price: 1250 }, { time: "Sat", price: 1280 },
    { time: "Sun", price: 1290 }
  ],
  "1M": [
    { time: "Week 1", price: 1050 }, { time: "Week 2", price: 1100 },
    { time: "Week 3", price: 1180 }, { time: "Week 4", price: 1290 }
  ]
};

export default function InteractiveGraph() {
  const [timeframe, setTimeframe] = useState<"1D" | "1W" | "1M">("1W");
  const { convertPrice } = useCurrency();

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
      className="glass-panel p-6 rounded-xl border border-[rgba(0,243,255,0.2)] shadow-[0_0_30px_rgba(0,243,255,0.05)] w-full"
    >
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            Market Index <span className="text-[var(--color-neon-cyan)] text-sm font-normal px-2 py-0.5 rounded bg-[rgba(0,243,255,0.1)]">LIVE</span>
          </h3>
          <p className="text-sm text-gray-400">Overall CS2 market trend</p>
        </div>
        
        <div className="flex gap-2">
          {(["1D", "1W", "1M"] as const).map((tf) => (
            <button
              key={tf}
              onClick={() => setTimeframe(tf)}
              className={`px-3 py-1 rounded text-sm font-semibold transition-all ${
                timeframe === tf 
                  ? "bg-[var(--color-neon-purple)] text-white shadow-[0_0_10px_var(--color-neon-purple)]" 
                  : "bg-[rgba(255,255,255,0.05)] text-gray-400 hover:text-white"
              }`}
            >
              {tf}
            </button>
          ))}
        </div>
      </div>

      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data[timeframe]} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-neon-cyan)" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="var(--color-neon-cyan)" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
            <XAxis 
              dataKey="time" 
              stroke="rgba(255,255,255,0.3)" 
              fontSize={12}
              tickLine={false}
              axisLine={false}
              dy={10}
            />
            <YAxis 
              stroke="rgba(255,255,255,0.3)" 
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => convertPrice(value).split('.')[0]} // Simplified tick formatting
              dx={-10}
            />
            <Tooltip 
              formatter={(value: any) => [convertPrice(Number(value) || 0), "Price"]}
              contentStyle={{ 
                backgroundColor: 'rgba(15, 23, 42, 0.9)', 
                border: '1px solid var(--color-neon-cyan)',
                borderRadius: '8px',
                boxShadow: '0 0 15px rgba(0, 243, 255, 0.2)'
              }}
              itemStyle={{ color: 'var(--color-neon-cyan)' }}
              labelStyle={{ color: '#fff', fontWeight: 'bold', marginBottom: '4px' }}
            />
            <Area 
              type="monotone" 
              dataKey="price" 
              stroke="var(--color-neon-cyan)" 
              strokeWidth={3}
              fillOpacity={1} 
              fill="url(#colorPrice)" 
              activeDot={{ r: 6, fill: "var(--color-neon-pink)", stroke: "#fff", strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
