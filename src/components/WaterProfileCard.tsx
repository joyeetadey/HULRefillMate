import React from 'react';
import { Waves, Sliders, CheckCircle2, ShieldAlert, Sparkles, PackageCheck, Search, Droplets } from 'lucide-react';
import { WaterProfile } from '../types';

interface WaterProfileCardProps {
  waterProfile: WaterProfile;
  onChangePpm: (newPpm: number) => void;
  recommendedRefillMl: number;
  onOpenWaterScraper?: () => void;
}

export const WaterProfileCard: React.FC<WaterProfileCardProps> = ({
  waterProfile,
  onChangePpm,
  recommendedRefillMl,
  onOpenWaterScraper,
}) => {
  const standardBottleMl = 1000;
  const surplusAvoidedMl = standardBottleMl - recommendedRefillMl;

  return (
    <div
      id="water-profile-card"
      className="bg-white rounded-xl border border-slate-200 shadow-xs p-5 flex flex-col justify-between"
    >
      <div>
        {/* Deep Indigo Highlight Box */}
        <div className="bg-[#120182] rounded-xl shadow-md p-4 text-white mb-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xs font-bold opacity-60 uppercase tracking-widest">
              Water Profile
            </h3>
            {onOpenWaterScraper && (
              <button
                onClick={onOpenWaterScraper}
                className="flex items-center gap-1 text-[11px] font-bold text-sky-200 bg-white/10 hover:bg-white/20 px-2 py-0.5 rounded border border-white/20 transition-colors cursor-pointer"
                title="Fetch municipal water hardness data via live scraper"
              >
                <Search className="w-3 h-3 text-sky-300" />
                <span>Scrape TDS</span>
              </button>
            )}
          </div>
          <div className="flex items-end justify-between">
            <div>
              <p className="text-2xl font-bold">
                {waterProfile.hardnessPpm} <span className="text-xs font-normal opacity-70">ppm</span>
              </p>
              <p className="text-[10px] uppercase font-semibold text-sky-300">
                {waterProfile.hardnessCategory} Detected
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs font-medium opacity-80">Surfactant Optimization</p>
              <p className="text-lg font-bold text-green-400">
                -{waterProfile.reductionPercent}% <span className="text-[10px] font-normal">ml/wash</span>
              </p>
            </div>
          </div>
        </div>

        {/* Interactive Hardness Slider */}
        <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-200 mb-4">
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="font-semibold text-slate-700 flex items-center gap-1">
              <Sliders className="w-3.5 h-3.5 text-slate-500" />
              Adjust Local TDS Hardness
            </span>
            <span className="font-bold text-[#005DA4] text-xs">
              {waterProfile.hardnessPpm} ppm
            </span>
          </div>

          <input
            id="slider-water-hardness"
            type="range"
            min="60"
            max="450"
            step="10"
            value={waterProfile.hardnessPpm}
            onChange={(e) => onChangePpm(Number(e.target.value))}
            className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#005DA4]"
          />

          <div className="flex justify-between text-[10px] text-slate-400 mt-1 font-medium">
            <span>Soft (80)</span>
            <span>Moderate (200)</span>
            <span>Hard (300)</span>
            <span>Very Hard (450)</span>
          </div>
        </div>

        {/* Dosage Comparison Meter */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="p-3 rounded-lg border border-slate-200 bg-slate-50/50 text-center">
            <span className="text-[10px] uppercase font-bold text-slate-400 block mb-0.5">
              Standard Package Dose
            </span>
            <span className="text-lg font-extrabold text-slate-400 line-through">
              {waterProfile.standardDoseMl} ml
            </span>
            <span className="text-[10px] text-slate-400 block mt-0.5">Generic bottle label</span>
          </div>

          <div className="p-3 rounded-lg border border-sky-300 bg-sky-50/70 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-[#005DA4] text-white text-[9px] font-bold px-1.5 py-0.5 rounded-bl">
              -{waterProfile.reductionPercent}%
            </div>
            <span className="text-[10px] uppercase font-bold text-[#005DA4] block mb-0.5">
              RefillMate Calibrated
            </span>
            <span className="text-lg font-extrabold text-[#005DA4]">
              {waterProfile.adjustedDoseMl} ml
            </span>
            <span className="text-[10px] text-sky-800 font-semibold block mt-0.5">
              Zero excess surfactant
            </span>
          </div>
        </div>

        {/* Refill Quantity Optimization (Stage 4) */}
        <div className="border border-slate-200 bg-slate-50/70 rounded-xl p-3.5">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-1.5">
              <PackageCheck className="w-4 h-4 text-[#005DA4]" />
              <span className="text-xs font-bold text-slate-800 uppercase tracking-wide">
                Refill Quantity Sizing
              </span>
            </div>
            <span className="text-xs font-mono font-bold text-[#005DA4] bg-white px-2 py-0.5 rounded border border-slate-200">
              Optimal: {recommendedRefillMl} ml
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center text-xs">
            <div className="bg-white p-2 rounded border border-slate-200">
              <span className="text-[10px] text-slate-400 block">Calculated Need</span>
              <span className="font-bold text-slate-800">{recommendedRefillMl} ml</span>
            </div>
            <div className="bg-white p-2 rounded border border-slate-200">
              <span className="text-[10px] text-slate-400 block">Rigid Bottle</span>
              <span className="font-bold text-slate-400">{standardBottleMl} ml</span>
            </div>
            <div className="bg-green-50 p-2 rounded border border-green-200">
              <span className="text-[10px] text-green-700 block">Surplus Avoided</span>
              <span className="font-bold text-green-800">+{surplusAvoidedMl} ml</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] text-slate-500 flex items-center justify-between">
        <span>Water source: {waterProfile.cityArea}</span>
        <span className="text-[#005DA4] font-semibold">
          ~{waterProfile.annualSurfactantSavedGrams}g chemical runoff saved/yr
        </span>
      </div>
    </div>
  );
};
