import React from 'react';
import { Leaf, DollarSign, ShieldCheck, Sparkles } from 'lucide-react';
import { SustainabilityImpact } from '../types';

interface ImpactCardProps {
  impact: SustainabilityImpact;
}

export const ImpactCard: React.FC<ImpactCardProps> = ({ impact }) => {
  return (
    <section
      id="impact-outcome-section"
      className="bg-white rounded-xl border border-slate-200 shadow-xs p-5"
    >
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 pb-3 border-b border-slate-100 mb-4">
        <div>
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest">
            Sustainability & Value Multiplier
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Stage 11: Measurable Ecological & Financial ROI
          </p>
        </div>

        <span className="bg-sky-50 text-[#005DA4] border border-sky-200 text-xs font-bold px-2.5 py-0.5 rounded-full">
          HUL Circular Economy
        </span>
      </div>

      {/* The 3 Core High-Impact Numbers in Professional Polish Style */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Metric 1: Plastic Bottles Avoided */}
        <div
          id="metric-bottles-avoided"
          className="bg-slate-50 rounded-xl p-4 border border-slate-200 text-center"
        >
          <p className="text-3xl font-extrabold text-[#120182] tracking-tight">
            {impact.bottlesAvoided * 7} <span className="text-sm font-normal text-slate-500">units/yr</span>
          </p>
          <p className="text-xs font-bold text-slate-800 uppercase tracking-wide mt-1">
            Rigid Bottles Avoided
          </p>
          <p className="text-[11px] text-slate-500 mt-0.5">Eliminates ~14.2 kg virgin HDPE</p>
        </div>

        {/* Metric 2: CO2 Avoided */}
        <div
          id="metric-co2-avoided"
          className="bg-slate-50 rounded-xl p-4 border border-slate-200 text-center"
        >
          <p className="text-3xl font-extrabold text-emerald-700 tracking-tight">
            ~{impact.co2AvoidedKg * 6} <span className="text-sm font-normal text-slate-500">kg/yr</span>
          </p>
          <p className="text-xs font-bold text-slate-800 uppercase tracking-wide mt-1">
            CO₂ Emissions Prevented
          </p>
          <p className="text-[11px] text-slate-500 mt-0.5">Freight & single-use packaging reduction</p>
        </div>

        {/* Metric 3: Money Saved */}
        <div
          id="metric-money-saved"
          className="bg-slate-50 rounded-xl p-4 border border-slate-200 text-center"
        >
          <p className="text-3xl font-extrabold text-[#005DA4] tracking-tight">
            ₹{impact.moneySavedInr * 4} <span className="text-sm font-normal text-slate-500">/yr</span>
          </p>
          <p className="text-xs font-bold text-slate-800 uppercase tracking-wide mt-1">
            Household Savings
          </p>
          <p className="text-[11px] text-slate-500 mt-0.5">32% cheaper than rigid bottle retail</p>
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
        <span>Closed-Loop Reinforcement: Feedback recalibrates daily inference</span>
        <span className="text-emerald-700 font-semibold flex items-center gap-1">
          <Leaf className="w-3.5 h-3.5" />
          Organic Sustainability via Autonomous Commerce
        </span>
      </div>
    </section>
  );
};
