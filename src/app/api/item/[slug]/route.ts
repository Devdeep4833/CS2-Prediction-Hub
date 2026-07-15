import { NextResponse } from "next/server";
import { parseSkinName, slugify } from "@/lib/skinUtils";

async function fetchSteamPage(searchQuery: string, start: number) {
  const steamUrl = `https://steamcommunity.com/market/search/render/?query=${encodeURIComponent(searchQuery)}&start=${start}&count=10&search_descriptions=0&sort_column=popular&sort_dir=desc&appid=730&norender=1&currency=1`;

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

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  
  if (!slug) {
    return NextResponse.json({ error: "Missing item slug" }, { status: 400 });
  }

  // Convert slug to search query by replacing dashes with spaces
  const searchQuery = slug.replace(/-/g, " ");

  try {
    // Steam caps search results to 10 items per page.
    // Fetch 5 pages in parallel (total 50 items) to guarantee we cover all wear conditions and StatTrak versions
    // even if other related items (stickers, capsules) clutter the search results.
    const pageOffsets = [0, 10, 20, 30, 40];
    const pageResults = await Promise.all(
      pageOffsets.map(start => fetchSteamPage(searchQuery, start))
    );

    const recommendations = ["Buy Now", "Hold", "Sell", "High Risk", "Good Investment"];
    
    let baseName = "";
    let weapon = "Unknown";
    let category = "Weapon Skin";
    let image = "";

    const variants: any[] = [];
    const statTrakVariants: any[] = [];
    const seenIds = new Set<string>();
    
    let rawItemsCount = 0;
    let filteredSlugCount = 0;

    // Process results from all fetched pages
    for (const data of pageResults) {
      if (!data.results) continue;
      rawItemsCount += data.results.length;

      for (const item of data.results) {
        // Prevent duplicate processing
        if (seenIds.has(item.hash_name)) {
          continue;
        }
        seenIds.add(item.hash_name);

        // Always parse hash_name (standard English name) to ensure reliable slug matching
        const parsed = parseSkinName(item.hash_name || item.name);
        const itemSlug = slugify(parsed.baseName);

        if (itemSlug !== slug) {
          continue;
        }
        filteredSlugCount++;

        // Set base info from the first matching variant
        if (!baseName) {
          baseName = parsed.baseName;
          weapon = item.name.split(" |")[0] || "Unknown";
          if (item.name.includes("Music Kit")) category = "Music Kit";
          else if (item.name.includes("Charm")) category = "Charm";
          else if (item.name.includes("Agent")) category = "Agent";
          
          image = item.asset_description?.icon_url 
            ? `https://community.akamai.steamstatic.com/economy/image/${item.asset_description.icon_url}/360fx360f` 
            : "/images/cs2_charm.png";
        }

        const priceInUSD = item.sell_price / 100;
        
        // Consistent prediction using name hash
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
        
        const iconUrl = item.asset_description?.icon_url 
          ? `https://community.akamai.steamstatic.com/economy/image/${item.asset_description.icon_url}/360fx360f` 
          : "/images/cs2_charm.png";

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

        if (parsed.isStatTrak) {
          statTrakVariants.push(variant);
        } else {
          variants.push(variant);
        }
      }
    }

    console.log(`[API Details Audit] Slug: "${slug}"`);
    console.log(` -> Raw records fetched: ${rawItemsCount}`);
    console.log(` -> Filtered matching slug: ${filteredSlugCount}`);
    console.log(` -> Standard grouped: ${variants.length}`);
    console.log(` -> StatTrak grouped: ${statTrakVariants.length}`);

    if (!baseName) {
      return NextResponse.json({ error: "Skin not found" }, { status: 404 });
    }

    // Sort variants by wear order: FN, MW, FT, WW, BS
    const wearOrder = ["Factory New", "Minimal Wear", "Field-Tested", "Well-Worn", "Battle-Scarred", "Standard"];
    const sortFn = (a: any, b: any) => wearOrder.indexOf(a.wear) - wearOrder.indexOf(b.wear);
    
    variants.sort(sortFn);
    statTrakVariants.sort(sortFn);

    return NextResponse.json({
      success: true,
      baseName,
      weapon,
      category,
      image,
      variants,
      statTrakVariants
    });

  } catch (error: any) {
    console.error("Error in item details API:", error);
    if (error.message === "RATE_LIMIT") {
      return NextResponse.json({ error: "Steam API Rate Limit Exceeded. Please wait a moment." }, { status: 429 });
    }
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
