"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Crosshair, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCurrency } from "@/context/CurrencyContext";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

const currencies = ["USD", "EUR", "INR", "GBP", "JPY", "AUD"] as const;

interface CategoryGroup {
  name: string;
  href?: string;
  items?: string[];
}

const categoryGroups: CategoryGroup[] = [
  { name: "All", href: "/predictions?category=All" },
  {
    name: "Skins",
    items: [
      "Pistol", "SMG", "Rifle", "Sniper", "Shotgun", "Mashinegun", "Knife", "Glove"
    ]
  },
  { name: "Crate", href: "/predictions?category=Crates" },
  { name: "Capsule", href: "/predictions?category=Capsules" },
  { name: "Sticker", href: "/predictions?category=Stickers" },
  { name: "Charm", href: "/predictions?category=Charms" }
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { currency, setCurrency } = useCurrency();
  const [isCurrencyDropdownOpen, setIsCurrencyDropdownOpen] = useState(false);
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [activeSubMenu, setActiveSubMenu] = useState<string | null>(null);
  const [isMobileSkinsOpen, setIsMobileSkinsOpen] = useState(false);

  const pathname = usePathname();
  const searchParams = useSearchParams();
  const activeCategory = searchParams?.get("category") || "Category";

  const categoryRef = useRef<HTMLDivElement>(null);
  const currencyRef = useRef<HTMLDivElement>(null);
  const mobileCurrencyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (categoryRef.current && !categoryRef.current.contains(event.target as Node)) {
        setIsCategoryOpen(false);
        setActiveSubMenu(null);
      }
      if (currencyRef.current && !currencyRef.current.contains(event.target as Node)) {
        setIsCurrencyDropdownOpen(false);
      }
      if (mobileCurrencyRef.current && !mobileCurrencyRef.current.contains(event.target as Node)) {
        setIsCurrencyDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="fixed top-0 w-full z-50 glass-panel border-b border-[rgba(0,243,255,0.2)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
            <Crosshair className="text-[var(--color-neon-cyan)] w-8 h-8 drop-shadow-[0_0_8px_rgba(0,243,255,0.8)]" />
            <span className="font-bold text-xl tracking-wider text-white neon-text-cyan hidden sm:block">
              CS2 <span className="text-gray-300">PREDICT</span>
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-300 hover:text-[var(--color-neon-cyan)] transition-colors text-sm uppercase tracking-widest font-semibold">Home</Link>
            <Link href="/predictions" className="text-gray-300 hover:text-[var(--color-neon-cyan)] transition-colors text-sm uppercase tracking-widest font-semibold">Explore</Link>

            {pathname === "/predictions" ? (
              <div className="relative" ref={categoryRef}>
                <button
                  onClick={() => setIsCategoryOpen(!isCategoryOpen)}
                  className="flex items-center gap-1 text-[var(--color-neon-cyan)] hover:text-white transition-colors text-sm uppercase tracking-widest font-semibold"
                >
                  {activeCategory === "All" ? "Category" : activeCategory} <ChevronDown className="w-4 h-4" />
                </button>

                <AnimatePresence>
                  {isCategoryOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute right-0 mt-2 w-48 rounded-md shadow-lg py-1 bg-[#0f172a] border border-[var(--color-neon-cyan)] neon-border-cyan overflow-visible"
                      onMouseLeave={() => setActiveSubMenu(null)}
                    >
                      {categoryGroups.map(group => (
                        <div key={group.name} className="relative">
                          {group.items ? (
                            <div
                              onMouseEnter={() => setActiveSubMenu(group.name)}
                              className="flex items-center justify-between w-full px-4 py-2 text-sm text-gray-300 hover:bg-[rgba(0,243,255,0.1)] hover:text-[var(--color-neon-cyan)] transition-colors cursor-pointer"
                            >
                              {group.name}
                              <ChevronDown className="w-4 h-4 -rotate-90" />

                              <AnimatePresence>
                                {activeSubMenu === group.name && (
                                  <motion.div
                                    initial={{ opacity: 0, x: 10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 10 }}
                                    className="absolute left-full top-0 ml-1 w-48 rounded-md shadow-lg py-1 bg-[#0f172a] border border-[var(--color-neon-cyan)] neon-border-cyan"
                                  >
                                    {group.items.map(item => (
                                      <Link
                                        key={item}
                                        href={`/predictions?category=${encodeURIComponent(item)}`}
                                        onClick={() => {
                                          setIsCategoryOpen(false);
                                          setActiveSubMenu(null);
                                        }}
                                        className="block w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-[rgba(0,243,255,0.1)] hover:text-[var(--color-neon-cyan)] transition-colors"
                                      >
                                        {item}
                                      </Link>
                                    ))}
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>
                          ) : (
                            <Link
                              href={group.href || "#"}
                              onClick={() => setIsCategoryOpen(false)}
                              onMouseEnter={() => setActiveSubMenu(null)}
                              className="block w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-[rgba(0,243,255,0.1)] hover:text-[var(--color-neon-cyan)] transition-colors"
                            >
                              {group.name}
                            </Link>
                          )}
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link href="/predictions" className="text-gray-300 hover:text-[var(--color-neon-cyan)] transition-colors text-sm uppercase tracking-widest font-semibold">Market</Link>
            )}

            {/* Currency Selector */}
            <div className="relative" ref={currencyRef}>
              <button
                onClick={() => setIsCurrencyDropdownOpen(!isCurrencyDropdownOpen)}
                className="flex items-center gap-1 text-gray-300 hover:text-white transition-colors bg-[rgba(255,255,255,0.05)] px-3 py-1 rounded-md border border-[rgba(255,255,255,0.1)]"
              >
                {currency} <ChevronDown className="w-4 h-4" />
              </button>

              <AnimatePresence>
                {isCurrencyDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 mt-2 w-24 rounded-md shadow-lg py-1 bg-[#0f172a] border border-[var(--color-neon-cyan)] neon-border-cyan"
                  >
                    {currencies.map(c => (
                      <button
                        key={c}
                        onClick={() => {
                          setCurrency(c);
                          setIsCurrencyDropdownOpen(false);
                        }}
                        className="block w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-[rgba(0,243,255,0.1)] hover:text-white transition-colors"
                      >
                        {c}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button className="bg-transparent border border-[var(--color-neon-purple)] text-[var(--color-neon-purple)] px-4 py-2 rounded-md font-semibold tracking-wide hover:bg-[var(--color-neon-purple)] hover:text-white transition-all shadow-[0_0_15px_rgba(157,0,255,0.3)] hover:shadow-[0_0_20px_rgba(157,0,255,0.6)]">
              Sign In
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-4">
            {/* Currency Selector Mobile */}
            <div className="relative" ref={mobileCurrencyRef}>
              <button
                onClick={() => setIsCurrencyDropdownOpen(!isCurrencyDropdownOpen)}
                className="flex items-center gap-1 text-gray-300 hover:text-white transition-colors bg-[rgba(255,255,255,0.05)] px-2 py-1 rounded-md border border-[rgba(255,255,255,0.1)] text-sm"
              >
                {currency} <ChevronDown className="w-3 h-3" />
              </button>

              <AnimatePresence>
                {isCurrencyDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 mt-2 w-24 rounded-md shadow-lg py-1 bg-[#0f172a] border border-[var(--color-neon-cyan)] neon-border-cyan"
                  >
                    {currencies.map(c => (
                      <button
                        key={c}
                        onClick={() => {
                          setCurrency(c);
                          setIsCurrencyDropdownOpen(false);
                        }}
                        className="block w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-[rgba(0,243,255,0.1)] hover:text-white transition-colors"
                      >
                        {c}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-white focus:outline-none"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden glass-panel border-b border-[rgba(0,243,255,0.2)]"
          >
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <Link href="/" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-[rgba(0,243,255,0.1)] hover:text-[var(--color-neon-cyan)]">Home</Link>
              <Link href="/predictions" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:bg-[rgba(0,243,255,0.1)] hover:text-[var(--color-neon-cyan)]">Explore</Link>

              {pathname === "/predictions" ? (
                <>
                  <div className="px-3 py-2 text-sm font-semibold text-[var(--color-neon-cyan)] uppercase tracking-widest border-t border-[rgba(255,255,255,0.05)] mt-2">Categories</div>
                  <div className="space-y-1">
                    {categoryGroups.map(group => (
                      <div key={group.name}>
                        {group.items ? (
                          <>
                            <button
                              onClick={() => setIsMobileSkinsOpen(!isMobileSkinsOpen)}
                              className="flex items-center justify-between w-full px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:bg-[rgba(0,243,255,0.1)] hover:text-[var(--color-neon-cyan)]"
                            >
                              {group.name}
                              <ChevronDown className={cn("w-5 h-5 transition-transform", isMobileSkinsOpen && "rotate-180")} />
                            </button>
                            <AnimatePresence>
                              {isMobileSkinsOpen && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: "auto", opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  className="pl-6 overflow-hidden"
                                >
                                  {group.items.map(item => (
                                    <Link
                                      key={item}
                                      href={`/predictions?category=${encodeURIComponent(item)}`}
                                      onClick={() => setIsOpen(false)}
                                      className={`block px-3 py-2 rounded-md text-sm font-medium ${activeCategory === item ? 'text-[var(--color-neon-cyan)]' : 'text-gray-400'} hover:bg-[rgba(0,243,255,0.1)] hover:text-white`}
                                    >
                                      {item}
                                    </Link>
                                  ))}
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </>
                        ) : (
                          <Link
                            href={group.href || "#"}
                            onClick={() => setIsOpen(false)}
                            className={`block px-3 py-2 rounded-md text-base font-medium ${activeCategory === group.name ? 'text-[var(--color-neon-cyan)]' : 'text-gray-300'} hover:bg-[rgba(0,243,255,0.1)] hover:text-[var(--color-neon-cyan)]`}
                          >
                            {group.name}
                          </Link>
                        )}
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <Link href="/predictions" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:bg-[rgba(0,243,255,0.1)] hover:text-[var(--color-neon-cyan)]">Market</Link>
              )}
              <button className="mt-4 w-full bg-transparent border border-[var(--color-neon-purple)] text-[var(--color-neon-purple)] px-4 py-2 rounded-md font-semibold tracking-wide hover:bg-[var(--color-neon-purple)] hover:text-white transition-all">
                Sign In
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
