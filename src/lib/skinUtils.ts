export interface ParsedSkin {
  baseName: string;
  wear: string | null;
  isStatTrak: boolean;
  isWeaponSkin: boolean;
}

export function parseSkinName(name: string): ParsedSkin {
  // Normalize whitespaces and non-breaking spaces (char code 160)
  const normalizedName = name.replace(/\s+/g, " ").trim();
  
  // Wear conditions: Factory New, Minimal Wear, Field-Tested, Well-Worn, Battle-Scarred
  const wearRegex = /\s*\((Factory New|Minimal Wear|Field-Tested|Well-Worn|Battle-Scarred)\)$/i;
  const match = normalizedName.match(wearRegex);
  
  let wear = match ? match[1] : null;
  let cleanName = normalizedName;
  if (match) {
    cleanName = normalizedName.replace(wearRegex, "").trim();
  }
  
  // Standardize wear casing to match the sorting array keys exactly
  if (wear) {
    const lower = wear.toLowerCase();
    if (lower === "factory new") wear = "Factory New";
    else if (lower === "minimal wear") wear = "Minimal Wear";
    else if (lower === "field-tested") wear = "Field-Tested";
    else if (lower === "well-worn") wear = "Well-Worn";
    else if (lower === "battle-scarred") wear = "Battle-Scarred";
  }
  
  // StatTrak check - handle case insensitivity and optional trademark symbol
  let isStatTrak = false;
  const statTrakRegex = /^StatTrak(™)?\s+/i;
  if (statTrakRegex.test(cleanName)) {
    isStatTrak = true;
    cleanName = cleanName.replace(statTrakRegex, "").trim();
  }
  
  return {
    baseName: cleanName,
    wear,
    isStatTrak,
    isWeaponSkin: !!wear || (normalizedName.includes(" | ") && !normalizedName.includes("Music Kit") && !normalizedName.includes("Charm"))
  };
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-|]/g, "") // remove non-word characters except space, dash, pipe
    .replace(/[\s|]+/g, "-")    // replace spaces and pipes with a single dash
    .replace(/^-+|-+$/g, "");   // trim leading/trailing dashes
}

export function getRepresentativeVariant<T extends { wear: string; isStatTrak: boolean }>(variants: T[]): T {
  const wearPriority: Record<string, number> = {
    "Factory New": 1,
    "Minimal Wear": 2,
    "Field-Tested": 3,
    "Well-Worn": 4,
    "Battle-Scarred": 5,
    "Standard": 6
  };
  
  return [...variants].sort((a, b) => {
    // Prefer non-StatTrak first
    if (a.isStatTrak !== b.isStatTrak) {
      return a.isStatTrak ? 1 : -1;
    }
    
    // Prefer higher quality wear (lower priority number)
    const pA = wearPriority[a.wear] || 10;
    const pB = wearPriority[b.wear] || 10;
    return pA - pB;
  })[0];
}
