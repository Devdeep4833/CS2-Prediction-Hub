import { NextResponse } from "next/server";
import { parseSkinName, slugify, getRepresentativeVariant } from "@/lib/skinUtils";

function detectCategory(name: string): string {
  const normalized = name.replace(/\s+/g, " ").trim();
  
  if (normalized.includes("Music Kit")) return "Music Kit";
  if (normalized.includes("Charm")) return "Charm";
  if (normalized.includes("Agent")) return "Agent";
  
  if (normalized.startsWith("★")) {
    if (normalized.includes("Glove") || normalized.includes("Wraps") || normalized.includes("Hand Wraps")) {
      return "Glove";
    }
    return "Knife";
  }
  
  if (normalized.startsWith("Sticker |")) {
    return "Sticker";
  }
  
  // Containers: Cases, Packages, Capsules
  if (!normalized.includes("|")) {
    if (normalized.includes("Case") || normalized.includes("Package") || normalized.includes("Box")) {
      return "Crate";
    }
    if (normalized.includes("Capsule")) {
      return "Capsule";
    }
  }
  
  return "Weapon Skin";
}

async function fetchSteamPage(steamQuery: string, start: number) {
  const steamUrl = `https://steamcommunity.com/market/search/render/?query=${encodeURIComponent(steamQuery)}&start=${start}&count=10&search_descriptions=0&sort_column=popular&sort_dir=desc&appid=730&norender=1&currency=1`;
  
  const response = await fetch(steamUrl, {
    headers: {
      "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
      "Accept": "application/json",
    },
    next: { revalidate: 60 },
  });

  if (!response.ok) {
    if (response.status === 429) {
      throw new Error("RATE_LIMIT");
    }
    throw new Error(`Steam API returned ${response.status}`);
  }

  const data = await response.json();
  if (!data.success) {
    throw new Error("Steam API returned success = false");
  }

  return data;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const page = parseInt(searchParams.get("page") || "1", 10);
  const rawQuery = searchParams.get("query") || "";
  const category = searchParams.get("category") || "All";

  // Add a random delay to avoid hitting rate limits too fast (optional but recommended for Steam API)
  await new Promise((resolve) => setTimeout(resolve, 500));

  // Map our categories to Steam-friendly search terms, stripping out pipe characters
  let steamQuery = rawQuery.replace(/\|/g, " ");
  if (category !== "All") {
    // Some categories like "Crates" are called "Case" on Steam
    let categoryMap: Record<string, string> = {
      "Crates": "Case",
      "Crate": "Case",
      "Capsules": "Capsule",
      "Capsule": "Capsule",
      "Stickers": "Sticker",
      "Sticker": "Sticker",
      "Charms": "Charm",
      "Charm": "Charm",
      "Gloves": "★ Glove",
      "Glove": "★ Glove",
      "Knives": "★",
      "Knife": "★ Knife",
      "Pistols": "Pistol",
      "Pistol": "Pistol",
      "SMG": "SMG",
      "Rifle": "Rifle",
      "Sniper": "Sniper Rifle",
      "Shotgun": "Shotgun",
      "Mashinegun": "Machinegun"
    };
    
    let steamCategory = categoryMap[category] || category;
    
    // If the user already typed something, just append the category term
    if (steamQuery.trim()) {
      steamQuery = `${steamQuery} ${steamCategory}`;
    } else {
      steamQuery = steamCategory;
    }
  }

  try {
    // Since Steam API limits results to 10 items per page with norender=1, 
    // we fetch 4 sequential pages (total 40 items) in parallel to get a solid list.
    const baseStart = (page - 1) * 40;
    const pageOffsets = [baseStart, baseStart + 10, baseStart + 20, baseStart + 30];

    const pageResults = await Promise.all(
      pageOffsets.map(startOffset => fetchSteamPage(steamQuery, startOffset))
    );

    // Combine all results and find max total_count
    const allResults: any[] = [];
    let totalSteamCount = 0;

    for (const data of pageResults) {
      if (data.results) {
        allResults.push(...data.results);
      }
      if (data.total_count) {
        totalSteamCount = Math.max(totalSteamCount, data.total_count);
      }
    }

    const recommendations = ["Buy Now", "Hold", "Sell", "High Risk", "Good Investment"];

    // Group items by base skin name (using slug)
    const groupedMap = new Map<string, any>();

    for (const item of allResults) {
      const priceInUSD = item.sell_price / 100;
      
      // Generate deterministic mock prediction based on hash name so it's consistent between searches
      let nameHash = 0;
      for (let i = 0; i < item.name.length; i++) {
        nameHash = (nameHash << 5) - nameHash + item.name.charCodeAt(i);
        nameHash |= 0;
      }
      const absHash = Math.abs(nameHash);
      
      const predictionPercent = Number((5 + (absHash % 200) / 10).toFixed(1));
      const trend = (absHash % 2 === 0) ? "up" : "down";
      const recommendation = recommendations[absHash % recommendations.length];
      const confidence = 60 + (absHash % 36);
      
      // Steam image URL format
      const iconUrl = item.asset_description?.icon_url 
        ? `https://community.akamai.steamstatic.com/economy/image/${item.asset_description.icon_url}/360fx360f` 
        : "/images/cs2_charm.png"; // fallback

      const detectedCat = detectCategory(item.name);
      
      // Enforce rigorous category filtering on the backend
      if (category !== "All") {
        const queryCategoryLower = category.toLowerCase();
        const detectedCatLower = detectedCat.toLowerCase();
        
        let matches = false;
        if (queryCategoryLower === "crate" || queryCategoryLower === "crates") {
          matches = (detectedCatLower === "crate");
        } else if (queryCategoryLower === "capsule" || queryCategoryLower === "capsules") {
          matches = (detectedCatLower === "capsule");
        } else if (queryCategoryLower === "sticker" || queryCategoryLower === "stickers") {
          matches = (detectedCatLower === "sticker");
        } else if (queryCategoryLower === "charm" || queryCategoryLower === "charms") {
          matches = (detectedCatLower === "charm");
        } else if (queryCategoryLower === "glove" || queryCategoryLower === "gloves") {
          matches = (detectedCatLower === "glove");
        } else if (queryCategoryLower === "knife" || queryCategoryLower === "knives") {
          matches = (detectedCatLower === "knife");
        } else if (queryCategoryLower === "weapon skin" || queryCategoryLower === "weapon skins" || queryCategoryLower === "skins") {
          matches = (detectedCatLower === "weapon skin");
        } else {
          // Check if weapon matches the selected category (e.g. Pistol, SMG, Rifle, Sniper, Shotgun, Mashinegun)
          const weaponLower = (item.name.split(" |")[0] || "").toLowerCase();
          
          if (queryCategoryLower === "pistol" || queryCategoryLower === "pistols") {
            matches = ["usp-s", "glock-18", "desert eagle", "five-seven", "tec-9", "p250", "dual berettas", "cz75-auto", "r8 revolver", "p2000"].some(p => weaponLower.includes(p));
          } else if (queryCategoryLower === "smg" || queryCategoryLower === "smgs") {
            matches = ["mac-10", "mp9", "mp7", "mp5-sd", "ump-45", "p90", "pp-bizon"].some(s => weaponLower.includes(s));
          } else if (queryCategoryLower === "rifle" || queryCategoryLower === "rifles") {
            matches = ["ak-47", "m4a4", "m4a1-s", "galil ar", "famas", "sg 553", "aug"].some(r => weaponLower.includes(r));
          } else if (queryCategoryLower === "sniper" || queryCategoryLower === "snipers") {
            matches = ["awp", "ssg 08", "scar-20", "g3sg1"].some(s => weaponLower.includes(s));
          } else if (queryCategoryLower === "shotgun" || queryCategoryLower === "shotguns") {
            matches = ["nova", "xm1014", "mag-7", "sawed-off"].some(s => weaponLower.includes(s));
          } else if (queryCategoryLower === "mashinegun" || queryCategoryLower === "machinegun" || queryCategoryLower === "machineguns") {
            matches = ["m249", "negev"].some(m => weaponLower.includes(m));
          }
        }
        
        if (!matches) {
          continue;
        }
      }

      const parsed = parseSkinName(item.name);
      const slug = slugify(parsed.baseName);
      const categoryVal = detectedCat;

      const variant = {
        id: item.hash_name,
        name: item.name,
        wear: parsed.wear || "Standard",
        isStatTrak: parsed.isStatTrak,
        price: priceInUSD,
        predictionPercent,
        trend,
        recommendation,
        confidence,
        image: iconUrl
      };

      if (!groupedMap.has(slug)) {
        groupedMap.set(slug, {
          id: slug,
          name: parsed.baseName,
          weapon: item.name.split(" |")[0] || "Unknown",
          category: categoryVal,
          variants: []
        });
      }

      groupedMap.get(slug).variants.push(variant);
    }

    // Convert grouped map to final ExplorerItem format using representative variants
    const items = Array.from(groupedMap.values()).map(group => {
      const rep = getRepresentativeVariant(group.variants);
      return {
        id: group.id, // the slug
        name: group.name, // base name
        weapon: group.weapon,
        category: group.category,
        image: rep.image,
        price: rep.price,
        predictionPercent: rep.predictionPercent,
        trend: rep.trend,
        recommendation: rep.recommendation,
        confidence: rep.confidence
      };
    });

    let totalCount = totalSteamCount;
    if (totalSteamCount > 40) {
      // Approximate number of unique skins
      totalCount = Math.ceil(totalSteamCount / 3.5);
    } else {
      totalCount = items.length;
    }

    return NextResponse.json({
      items,
      total_count: totalCount
    });

  } catch (error: any) {
    console.error("Steam API Proxy Error:", error);
    if (error.message === "RATE_LIMIT") {
      return NextResponse.json({ error: "Steam API Rate Limit Exceeded. Please wait a moment." }, { status: 429 });
    }
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

