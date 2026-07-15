import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { CurrencyProvider } from "@/context/CurrencyContext";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

export const metadata: Metadata = {
  title: "Counter Strike 2 Prediction Hub",
  description: "AI-powered CS2 skin market predictions and smart recommendations.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${outfit.variable} antialiased custom-scrollbar bg-[#050505] text-white min-h-screen flex flex-col`}
      >
        <CurrencyProvider>
          <Navbar />
          <main className="flex-grow pt-16">
            {children}
          </main>
        </CurrencyProvider>
      </body>
    </html>
  );
}
