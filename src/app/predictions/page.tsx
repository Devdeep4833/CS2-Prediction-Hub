import PredictionsExplorer from "@/components/PredictionsExplorer";

export const metadata = {
  title: "Explore Predictions | CS2 Prediction Hub",
  description: "Browse AI predictions for all CS2 items including weapon skins, charms, music kits, and agents.",
};

export default function PredictionsPage() {
  return (
    <div className="flex flex-col min-h-screen pb-20">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full space-y-8">
        <div className="flex flex-col gap-2">
          <h1 className="text-4xl md:text-5xl font-bold text-white tracking-wide" style={{ fontFamily: "var(--font-outfit)" }}>
            Explore <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-neon-cyan)] to-[var(--color-neon-purple)]">Market</span>
          </h1>
          <p className="text-gray-400 max-w-2xl">
            Browse our complete database of AI-powered price predictions for Counter-Strike 2 items. Use the filters below to find exactly what you're looking for.
          </p>
        </div>
        
        <PredictionsExplorer />
      </main>
    </div>
  );
}
