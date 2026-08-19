import React from 'react';
import { Sparkles, Camera, Droplets, Zap, Layers, RefreshCw } from 'lucide-react';

interface HeaderProps {
  productName: string;
  onSelectProduct: (name: string) => void;
  onOpenArchitecture: () => void;
  onOpenSimulator: () => void;
  onOpenBottleScanner: () => void;
  onOpenWaterScraper: () => void;
  onOpenWashHabits: () => void;
  isAiPowered: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  productName,
  onSelectProduct,
  onOpenArchitecture,
  onOpenSimulator,
  onOpenBottleScanner,
  onOpenWaterScraper,
  onOpenWashHabits,
  isAiPowered,
}) => {
  const products = [
    'Surf Excel Matic Top Load Liquid',
    'Surf Excel Matic Front Load Concentrated',
    'Comfort Eco-Active Conditioner',
    'Rin Smart Enzyme Liquid',
  ];

  return (
    <header
      id="main-header"
      className="bg-[#005DA4] text-white border-b border-[#004a85] shadow-md sticky top-0 z-40"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col md:flex-row items-center justify-between gap-3">
        {/* Brand & Identity */}
        <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-start">
          <div className="flex items-center gap-3">
            {/* HUL Crest / Circular Logo Container */}
            <div
              id="hul-logo-container"
              className="w-9 h-9 bg-white rounded-lg flex items-center justify-center shadow-xs"
            >
              <div className="w-5 h-5 border-3 border-[#005DA4] rounded-full border-t-transparent animate-spin-slow"></div>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="text-lg font-bold tracking-tight text-white font-sans uppercase">
                  RefillMate
                </span>
                <span className="text-[10px] font-semibold text-white/90 bg-white/20 px-2 py-0.5 rounded uppercase tracking-wider">
                  by HUL
                </span>
              </div>
              <p className="text-[11px] text-white/80 font-medium">
                Autonomous Commerce Agent v2.4
              </p>
            </div>
          </div>

          {/* Household ID & Sync */}
          <div className="hidden lg:flex items-center gap-4 pl-4 border-l border-white/20 text-right">
            <div>
              <p className="text-xs font-medium text-white">Household ID: MH-4001</p>
              <p className="text-[10px] text-white/70 italic">Live Multi-Modal Agent</p>
            </div>
          </div>
        </div>

        {/* Middle: Formulation Switcher */}
        <div className="flex items-center gap-2 w-full md:w-auto justify-center md:justify-start">
          <label
            htmlFor="product-selector"
            className="text-xs text-white/90 font-medium whitespace-nowrap hidden xl:inline"
          >
            Formulation:
          </label>
          <select
            id="product-selector"
            value={productName}
            onChange={(e) => onSelectProduct(e.target.value)}
            aria-label="Select Detergent Formulation"
            className="w-full md:w-auto bg-[#004a85] border border-white/20 text-xs text-white rounded-md px-2.5 py-1.5 font-medium focus:outline-none focus:ring-2 focus:ring-sky-300 transition-all cursor-pointer"
          >
            {products.map((prod) => (
              <option key={prod} value={prod} className="bg-[#005DA4] text-white">
                {prod}
              </option>
            ))}
          </select>
        </div>

        {/* Right Action Tools & Multi-modal triggers */}
        <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto justify-end">
          {/* 1. Click to Scan Bottle Image */}
          <button
            id="btn-scan-bottle"
            onClick={onOpenBottleScanner}
            className="flex items-center gap-1.5 bg-white/15 hover:bg-white/25 text-white text-xs font-semibold px-2.5 py-1.5 rounded-md border border-white/25 transition-all cursor-pointer active:scale-95 shadow-xs"
            title="Upload or capture detergent bottle image"
          >
            <Camera className="w-3.5 h-3.5 text-sky-200" />
            <span>Scan Bottle</span>
          </button>

          {/* 2. Water Scraper */}
          <button
            id="btn-water-scraper"
            onClick={onOpenWaterScraper}
            className="flex items-center gap-1.5 bg-white/15 hover:bg-white/25 text-white text-xs font-semibold px-2.5 py-1.5 rounded-md border border-white/25 transition-all cursor-pointer active:scale-95 shadow-xs"
            title="Fetch municipal water hardness TDS"
          >
            <Droplets className="w-3.5 h-3.5 text-sky-300" />
            <span>Water Scraper</span>
          </button>

          {/* 3. Wash Habits */}
          <button
            id="btn-wash-habits"
            onClick={onOpenWashHabits}
            className="flex items-center gap-1.5 bg-white/15 hover:bg-white/25 text-white text-xs font-semibold px-2.5 py-1.5 rounded-md border border-white/25 transition-all cursor-pointer active:scale-95 shadow-xs"
            title="Configure wash loads & teach habit memory"
          >
            <Zap className="w-3.5 h-3.5 text-amber-300" />
            <span>Habits & Learning</span>
          </button>

          {/* 4. What If Simulator */}
          <button
            id="btn-open-whatif"
            onClick={onOpenSimulator}
            className="flex items-center gap-1.5 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold px-2.5 py-1.5 rounded-md border border-white/20 transition-all cursor-pointer active:scale-95"
            title="Open Interactive Scenario Matrix"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span className="hidden sm:inline">"What If?"</span>
          </button>

          {/* 5. Architecture */}
          <button
            id="btn-open-arch"
            onClick={onOpenArchitecture}
            className="hidden sm:flex items-center gap-1 bg-white/10 hover:bg-white/20 text-white text-xs font-medium px-2 py-1.5 rounded-md border border-white/20 transition-all cursor-pointer"
            title="View Agent Architecture Blueprint"
          >
            <Layers className="w-3.5 h-3.5 text-sky-200" />
          </button>

          {/* Agent Active Pill */}
          <div
            id="agent-active-badge"
            className="flex items-center gap-1.5 bg-white/10 border border-white/20 text-white text-xs font-semibold px-2.5 py-1 rounded-full shadow-xs"
          >
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
            <span className="uppercase tracking-wider text-[10px]">Active</span>
            {isAiPowered && (
              <span className="bg-sky-400/30 text-[9px] text-sky-100 px-1 py-0.2 rounded font-mono">
                AI
              </span>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
