import React from 'react';
import { Droplet, Calendar, TrendingDown, CheckCircle, AlertCircle, Clock, Camera, Sparkles } from 'lucide-react';
import { HouseholdState } from '../types';

interface DetergentStatusCardProps {
  household: HouseholdState;
  adjustedDoseMl: number;
  onOpenBottleScanner?: () => void;
}

export const DetergentStatusCard: React.FC<DetergentStatusCardProps> = ({
  household,
  adjustedDoseMl,
  onOpenBottleScanner,
}) => {
  const percent = Math.min(100, Math.max(0, household.percentRemaining));

  // Determine color status based on remaining stock
  const isCritical = percent <= 20;
  const isWarning = percent > 20 && percent <= 40;

  const estimatedWashes = Math.max(1, Math.floor(household.currentStockMl / adjustedDoseMl));

  return (
    <div
      id="detergent-status-card"
      className="bg-white rounded-xl border border-slate-200 shadow-xs p-5 flex flex-col justify-between"
    >
      <div>
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
          <div>
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest">
              Supply Inventory
            </h3>
            <p className="text-xs font-medium text-slate-700 mt-0.5">{household.productName}</p>
          </div>

          <div className="flex items-center gap-2">
            {onOpenBottleScanner && (
              <button
                onClick={onOpenBottleScanner}
                className="flex items-center gap-1 text-[11px] font-bold text-[#005DA4] bg-sky-50 hover:bg-sky-100 px-2 py-1 rounded-md border border-sky-200 transition-colors cursor-pointer"
                title="Use Multimodal Gemini Vision to inspect fluid gauge"
              >
                <Camera className="w-3 h-3 text-[#005DA4]" />
                <span>Scan Photo</span>
              </button>
            )}
            <span
              className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                isCritical
                  ? 'bg-rose-100 text-rose-800 border border-rose-200'
                  : isWarning
                  ? 'bg-amber-100 text-amber-900 border border-amber-200'
                  : 'bg-sky-100 text-[#005DA4] border border-sky-200'
              }`}
            >
              {isCritical ? 'Critically Low' : isWarning ? 'Refill Approaching' : 'Optimal'}
            </span>
          </div>
        </div>

        {/* Canister Fluid Gauge & Key Indicator */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center mb-4">
          {/* Visual Dispenser Fluid Bottle Vial */}
          <div className="sm:col-span-5 flex flex-col items-center justify-center py-2">
            <div className="relative w-32 h-44 bg-slate-100 rounded-2xl border-4 border-slate-200 overflow-hidden shadow-inner flex flex-col justify-end">
              {/* Animated Liquid Level in #00ADEF */}
              <div
                id="canister-fluid-level"
                className="w-full bg-[#00ADEF] transition-all duration-1000 relative"
                style={{ height: `${percent}%` }}
              >
                {/* Surface ripple */}
                <div className="absolute top-0 left-0 w-full h-3 bg-white/20"></div>
              </div>

              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-3xl font-black text-slate-800 tracking-tight drop-shadow-xs">
                  {percent}%
                </span>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                  Remaining
                </span>
              </div>
            </div>

            <div className="text-center mt-2 flex items-center justify-center gap-1.5">
              <span className="text-sm font-extrabold text-slate-900">
                {household.currentStockMl} ml
              </span>
              <span className="text-xs text-slate-400 font-normal"> / {household.maxCapacityMl}ml</span>
            </div>
          </div>

          {/* Core Prediction Box */}
          <div className="sm:col-span-7 flex flex-col justify-between space-y-3 bg-slate-50 rounded-xl p-4 border border-slate-200">
            <div className="flex justify-between items-center text-sm pb-2 border-b border-slate-200/70">
              <span className="text-slate-500 font-medium">Predicted Depletion</span>
              <span className="font-bold text-red-500 underline decoration-2">
                ~{household.depletionDays} Days
              </span>
            </div>

            <div className="flex justify-between items-center text-sm pb-2 border-b border-slate-200/70">
              <span className="text-slate-500 font-medium">Est. Cycles Left</span>
              <span className="font-bold text-slate-900">{estimatedWashes} Washes</span>
            </div>

            <div className="flex justify-between items-center text-xs text-slate-500 pt-0.5">
              <span>Confidence Level</span>
              <span className="font-bold text-[#005DA4]">{household.confidence}% Statistical Match</span>
            </div>

            <div className="bg-white rounded-lg p-2.5 border border-slate-200 text-xs space-y-1">
              <div className="flex items-center justify-between text-slate-600">
                <span>Wash pace:</span>
                <span className="font-bold text-slate-800">{household.avgCyclesPerWeek} loads/wk</span>
              </div>
              <div className="flex items-center justify-between text-slate-600">
                <span>Last ambient signal:</span>
                <span className="font-medium text-slate-700 flex items-center gap-1">
                  <Clock className="w-3 h-3 text-slate-400" />
                  {household.lastCycleTimestamp}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Household Usage Model Breakdown */}
        <div className="border-t border-slate-100 pt-3">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2">
            Usage Model Parameters
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs">
            <div className="bg-slate-50 p-2 rounded-lg border border-slate-200">
              <span className="text-[10px] text-slate-500 block">Weekly Frequency</span>
              <span className="font-bold text-slate-800 text-sm">{household.avgCyclesPerWeek}</span>
              <span className="text-[10px] text-slate-400 block">loads/wk</span>
            </div>

            <div className="bg-slate-50 p-2 rounded-lg border border-slate-200">
              <span className="text-[10px] text-slate-500 block">Optimized Dose</span>
              <span className="font-bold text-emerald-700 text-sm">{adjustedDoseMl} ml</span>
              <span className="text-[10px] text-slate-400 block">vs 42ml std</span>
            </div>

            <div className="bg-slate-50 p-2 rounded-lg border border-slate-200">
              <span className="text-[10px] text-slate-500 block">Depletion Rate</span>
              <span className="font-bold text-slate-800 text-sm">
                {Math.round((adjustedDoseMl * household.avgCyclesPerWeek) / 7)} ml/d
              </span>
              <span className="text-[10px] text-slate-400 block">burn pace</span>
            </div>

            <div className="bg-slate-50 p-2 rounded-lg border border-slate-200">
              <span className="text-[10px] text-slate-500 block">Refill Window</span>
              <span className="font-bold text-[#005DA4] text-sm">Thursday</span>
              <span className="text-[10px] text-slate-400 block">recommended</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
