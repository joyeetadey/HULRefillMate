import React from 'react';
import { Eye, ShieldCheck, Sparkles, Check, ChevronRight, RefreshCw } from 'lucide-react';
import { AgentDecision } from '../types';

interface DecisionTraceCardProps {
  decision: AgentDecision;
  isAiLoading: boolean;
  onRefreshEvaluation: () => void;
}

export const DecisionTraceCard: React.FC<DecisionTraceCardProps> = ({
  decision,
  isAiLoading,
  onRefreshEvaluation,
}) => {
  return (
    <div
      id="decision-trace-card"
      className="bg-white rounded-xl border border-slate-200 shadow-xs p-5 flex flex-col justify-between"
    >
      <div>
        {/* Header with AI status & re-evaluate */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
          <div>
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest">
              Agent Activity & Decision Trace
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">Auditable Multi-Layer Reasoning</p>
          </div>

          <button
            id="btn-reevaluate-agent"
            onClick={onRefreshEvaluation}
            disabled={isAiLoading}
            className="flex items-center gap-1.5 text-xs font-bold text-[#005DA4] bg-sky-50 hover:bg-sky-100 px-3 py-1.5 rounded-lg border border-sky-200 transition-all cursor-pointer"
            title="Re-run reasoning through Gemini 3.7 Flash decision model"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isAiLoading ? 'animate-spin' : ''}`} />
            <span>{isAiLoading ? 'Reasoning...' : 'Re-Evaluate Agent'}</span>
          </button>
        </div>

        {/* Timeline Tracing Items */}
        <div className="space-y-3 mb-4">
          <div className="flex gap-3">
            <div className="flex flex-col items-center">
              <div className="w-2 h-2 rounded-full bg-[#005DA4] mb-1"></div>
              <div className="w-0.5 flex-1 bg-slate-200"></div>
            </div>
            <div className="pb-1">
              <p className="text-[10px] text-slate-400 font-mono">19:42:03 — SENSE</p>
              <p className="text-xs font-semibold text-slate-800">Wash cycle detected via acoustic signature.</p>
              <p className="text-[11px] text-slate-500">Confidence: 94% • Duration: 52m</p>
            </div>
          </div>

          <div className="flex gap-3">
            <div className="flex flex-col items-center">
              <div className="w-2 h-2 rounded-full bg-[#00ADEF] mb-1"></div>
              <div className="w-0.5 flex-1 bg-slate-200"></div>
            </div>
            <div className="pb-1">
              <p className="text-[10px] text-slate-400 font-mono">19:42:05 — INFER & REASON</p>
              <p className="text-xs font-semibold text-[#005DA4]">Usage calibrated: 280ppm water hardness.</p>
              <p className="text-[11px] text-slate-500">Dose reduced to 34ml (-19% surfactant).</p>
            </div>
          </div>

          <div className="flex gap-3">
            <div className="flex flex-col items-center">
              <div className="w-2 h-2 rounded-full bg-emerald-500 mb-1"></div>
              <div className="w-0.5 flex-1 bg-slate-200"></div>
            </div>
            <div className="pb-1">
              <p className="text-[10px] text-slate-400 font-mono">19:42:10 — PREDICT & NEGOTIATE</p>
              <p className="text-xs font-semibold text-slate-800">Optimal refill window: Thursday 17:00 – 19:00</p>
              <p className="text-[11px] text-slate-500">EcoKirana station selected (200m detour off Gym route).</p>
            </div>
          </div>
        </div>

        {/* Natural Language Agent Brief & Logic Reasoning Box */}
        <div className="bg-slate-50 p-4 rounded-lg border border-dashed border-slate-300 mb-3">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
            Logic Reasoning & Brief
          </p>
          <p className="text-xs leading-relaxed italic text-slate-700 font-medium">
            "{decision.agentBrief}"
          </p>
        </div>

        {/* Multi-Constraint Station Tradeoff Details */}
        <div className="bg-slate-50/80 p-3 rounded-lg border border-slate-200 text-xs text-slate-600">
          <span className="font-bold text-slate-800 block mb-1">Multi-Constraint Tradeoff Rationale:</span>
          <p className="leading-relaxed text-[11px]">{decision.selectionRationale}</p>
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
        <span>Evaluated: {decision.lastEvaluatedAt}</span>
        <span className="flex items-center gap-1 text-slate-600 font-medium">
          <ShieldCheck className="w-3.5 h-3.5 text-[#005DA4]" />
          Zero Hidden Bias • 100% Auditable
        </span>
      </div>
    </div>
  );
};
