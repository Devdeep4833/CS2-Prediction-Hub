export type ItemCategory = "Weapon Skin" | "Charm" | "Music Kit" | "Agent";

export interface ExplorerItem {
  id: string;
  name: string;
  weapon: string; // Used as category display
  category: ItemCategory;
  image: string;
  price: number;
  predictionPercent: number;
  trend: "up" | "down";
  recommendation: "Buy Now" | "Hold" | "Sell" | "High Risk" | "Good Investment";
  confidence: number;
}

export const explorerItems: ExplorerItem[] = [
  { id: "w1", name: "AK-47 | Redline (Field-Tested)", weapon: "Rifle", category: "Weapon Skin", image: "/images/ak47_redline.png", price: 24.50, predictionPercent: 5.2, trend: "up", recommendation: "Buy Now", confidence: 85 },
  { id: "w2", name: "AK-47 | Fire Serpent", weapon: "Rifle", category: "Weapon Skin", image: "/images/ak47_fireserpent.png", price: 1120.50, predictionPercent: 8.4, trend: "up", recommendation: "Good Investment", confidence: 78 },
  { id: "w3", name: "AWP | Dragon Lore", weapon: "Sniper Rifle", category: "Weapon Skin", image: "/images/awp_dragonlore.png", price: 9250.00, predictionPercent: 15.2, trend: "up", recommendation: "Good Investment", confidence: 92 },
  { id: "w4", name: "AWP | Neo-Noir (Factory New)", weapon: "Sniper Rifle", category: "Weapon Skin", image: "/images/awp_neonoir.png", price: 42.10, predictionPercent: 8.4, trend: "down", recommendation: "Sell", confidence: 88 },
  { id: "w5", name: "Butterfly Knife | Fade", weapon: "Knife", category: "Weapon Skin", image: "/images/butterfly_fade.png", price: 2450.00, predictionPercent: 4.1, trend: "down", recommendation: "High Risk", confidence: 60 },
  { id: "w6", name: "Desert Eagle | Printstream", weapon: "Pistol", category: "Weapon Skin", image: "/images/deagle_printstream.png", price: 65.20, predictionPercent: 4.3, trend: "down", recommendation: "High Risk", confidence: 55 },
  { id: "w7", name: "Glock-18 | Fade (Factory New)", weapon: "Pistol", category: "Weapon Skin", image: "/images/glock_fade.png", price: 1550.00, predictionPercent: 3.8, trend: "up", recommendation: "Hold", confidence: 75 },
  { id: "w8", name: "Karambit | Doppler (Factory New)", weapon: "Knife", category: "Weapon Skin", image: "/images/karambit_doppler.png", price: 850.00, predictionPercent: 12.5, trend: "up", recommendation: "Good Investment", confidence: 82 },
  { id: "w9", name: "M4A4 | Asiimov (Field-Tested)", weapon: "Rifle", category: "Weapon Skin", image: "/images/m4a4_asiimov.png", price: 135.00, predictionPercent: 1.1, trend: "up", recommendation: "Hold", confidence: 65 },
  { id: "w10", name: "M4A4 | Howl", weapon: "Rifle", category: "Weapon Skin", image: "/images/m4a4_howl.png", price: 5300.00, predictionPercent: 2.1, trend: "up", recommendation: "Hold", confidence: 70 },
  
  // Charms
  { id: "c1", name: "Baby Howl Charm", weapon: "Charm", category: "Charm", image: "/images/cs2_charm.png", price: 55.00, predictionPercent: 10.5, trend: "up", recommendation: "Buy Now", confidence: 80 },
  { id: "c2", name: "Diamond Coin Charm", weapon: "Charm", category: "Charm", image: "/images/cs2_charm.png", price: 12.50, predictionPercent: 2.1, trend: "down", recommendation: "Hold", confidence: 60 },
  { id: "c3", name: "Tactical Skull Charm", weapon: "Charm", category: "Charm", image: "/images/cs2_charm.png", price: 8.90, predictionPercent: 5.5, trend: "up", recommendation: "Buy Now", confidence: 75 },
  { id: "c4", name: "Golden Chicken Charm", weapon: "Charm", category: "Charm", image: "/images/cs2_charm.png", price: 105.00, predictionPercent: 20.1, trend: "up", recommendation: "Good Investment", confidence: 95 },
  { id: "c5", name: "C4 Explosive Charm", weapon: "Charm", category: "Charm", image: "/images/cs2_charm.png", price: 15.00, predictionPercent: 1.2, trend: "down", recommendation: "Sell", confidence: 88 },
  
  // Music Kits
  { id: "m1", name: "Music Kit | AWOLNATION", weapon: "Music Kit", category: "Music Kit", image: "/images/cs2_musickit.png", price: 4.50, predictionPercent: 0.5, trend: "up", recommendation: "Hold", confidence: 50 },
  { id: "m2", name: "Music Kit | Beartooth", weapon: "Music Kit", category: "Music Kit", image: "/images/cs2_musickit.png", price: 3.20, predictionPercent: 1.1, trend: "down", recommendation: "Sell", confidence: 70 },
  { id: "m3", name: "Music Kit | Denzel Curry", weapon: "Music Kit", category: "Music Kit", image: "/images/cs2_musickit.png", price: 5.50, predictionPercent: 3.4, trend: "up", recommendation: "Buy Now", confidence: 82 },
  { id: "m4", name: "Music Kit | High Noon", weapon: "Music Kit", category: "Music Kit", image: "/images/cs2_musickit.png", price: 2.10, predictionPercent: 0.2, trend: "down", recommendation: "Hold", confidence: 40 },
  { id: "m5", name: "Music Kit | The Verkkars", weapon: "Music Kit", category: "Music Kit", image: "/images/cs2_musickit.png", price: 6.80, predictionPercent: 2.9, trend: "up", recommendation: "Buy Now", confidence: 76 },

  // Agents
  { id: "a1", name: "Sir Bloody Miami Darryl", weapon: "Agent", category: "Agent", image: "/images/cs2_agent.png", price: 15.50, predictionPercent: 4.5, trend: "up", recommendation: "Buy Now", confidence: 85 },
  { id: "a2", name: "Cmdr. Mae 'Dead Cold' Jamison", weapon: "Agent", category: "Agent", image: "/images/cs2_agent.png", price: 22.00, predictionPercent: 1.8, trend: "down", recommendation: "High Risk", confidence: 65 },
  { id: "a3", name: "Number K | The Professionals", weapon: "Agent", category: "Agent", image: "/images/cs2_agent.png", price: 35.50, predictionPercent: 7.2, trend: "up", recommendation: "Good Investment", confidence: 88 },
  { id: "a4", name: "Special Agent Ava | FBI", weapon: "Agent", category: "Agent", image: "/images/cs2_agent.png", price: 12.00, predictionPercent: 0.5, trend: "down", recommendation: "Sell", confidence: 90 },
  { id: "a5", name: "Kask | SWAT", weapon: "Agent", category: "Agent", image: "/images/cs2_agent.png", price: 8.50, predictionPercent: 1.1, trend: "up", recommendation: "Hold", confidence: 70 },
];
