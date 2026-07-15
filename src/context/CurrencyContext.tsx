"use client";

import React, { createContext, useContext, useState } from "react";

type Currency = "USD" | "EUR" | "INR" | "GBP" | "JPY" | "AUD";

interface CurrencyContextType {
  currency: Currency;
  setCurrency: (c: Currency) => void;
  convertPrice: (priceInUSD: number) => string;
}

const rates: Record<Currency, { rate: number, symbol: string }> = {
  USD: { rate: 1, symbol: "$" },
  EUR: { rate: 0.92, symbol: "€" },
  INR: { rate: 83.50, symbol: "₹" },
  GBP: { rate: 0.79, symbol: "£" },
  JPY: { rate: 154.20, symbol: "¥" },
  AUD: { rate: 1.51, symbol: "A$" },
};

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrency] = useState<Currency>("USD");

  const convertPrice = (priceInUSD: number) => {
    const { rate, symbol } = rates[currency];
    const converted = priceInUSD * rate;
    
    // Format appropriately based on currency
    if (currency === "JPY") {
      return `${symbol}${Math.round(converted).toLocaleString()}`;
    }
    if (currency === "INR") {
      return `${symbol}${converted.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    }
    
    return `${symbol}${converted.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency, convertPrice }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const context = useContext(CurrencyContext);
  if (context === undefined) {
    throw new Error("useCurrency must be used within a CurrencyProvider");
  }
  return context;
}
