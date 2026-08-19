import React from 'react';
import { Radio, Activity, Zap, CheckCircle2, ShieldCheck, ArrowRight, Volume2 } from 'lucide-react';
import { AutonomyMode, AmbientSignal } from '../types';

interface AgentLoopBannerProps {
  autonomy: AutonomyMode;
  onChangeAutonomy: (mode: AutonomyMode) => void;
  onSimulateWashSignal: () => void;
  isSimulating: boolean;
  lastSignal: AmbientSignal | null;
  activeStageIndex: number;
}

export const AgentLoopBanner: React.FC<AgentLoopBannerProps> = ({
  autonomy,
  onChangeAutonomy,
  onSimulateWashSignal,
  isSimulating,
  lastSignal,
  activeStageIndex,
}) => {
  const stages = [
    { name: 'Sense', desc: 'Audio / Power Telemetry' },
    { name: 'Infer', desc: 'Wash cycle detected' },
    { name: 'Predict', desc: '3-day depletion' },
    { name: 'Reason', desc: 'Water PPM adaptation' },
    { name: 'Decide', desc: '680ml exact refill' },
    { name: 'Negotiate', desc: 'Station Multi-score' },
    { name: 'Act', desc: 'Route reservation' },
    { name: 'Learn', desc: 'Usage recalibration' },
  ];

  return (
    <section id="agent-loop-section" className="bg-white border-b border-slate-200 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        {/* Top Control Grid: Autonomy Toggle & Ambient Simulation Trigger */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          {/* Autonomy Level Control */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 w-full lg:w-auto">
            <div className="flex items-center gap-1.5 text-slate-700 font-bold text-xs uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4 text-[#005DA4]" />
              <span>Calibrated Autonomy:</span>
            </div>

            <div
              id="autonomy-selector-group"
              className="inline-flex bg-slate-100 p-1 rounded-lg border border-slate-200 w-full sm:w-auto"
            >
              <button
                id="btn-autonomy-suggest"
                type="button"
                onClick={() => onChangeAutonomy('suggest')}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all flex items-center gap-1.5 flex-1 sm:flex-none justify-center cursor-pointer ${
                  autonomy === 'suggest'
                    ? 'bg-white text-slate-900 shadow-xs border border-slate-200 font-bold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <span>Suggest</span>
              </button>

              <button
                id="btn-autonomy-confirm"
                type="button"
                onClick={() => onChangeAutonomy('confirm')}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all flex items-center gap-1.5 flex-1 sm:flex-none justify-center cursor-pointer ${
                  autonomy === 'confirm'
                    ? 'bg-white text-[#005DA4] shadow-xs border border-sky-200 font-bold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <span>Confirm Before Refill</span>
              </button>

              <button
                id="btn-autonomy-auto"
                type="button"
                onClick={() => onChangeAutonomy('auto_refill')}
                className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-all flex items-center gap-1.5 flex-1 sm:flex-none justify-center cursor-pointer ${
                  autonomy === 'auto_refill'
                    ? 'bg-[#005DA4] text-white shadow-xs font-bold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-green-400"></span>
                <span>Auto-Refill (Autonomous)</span>
              </button>
            </div>

            <span className="text-[11px] text-slate-500 hidden xl:inline">
              {autonomy === 'auto_refill'
                ? '• Acts without asking for verified network refills < ₹100'
                : autonomy === 'confirm'
                ? '• Pre-negotiates route & waits for 1-click authorization'
                : '• Generates recommendations for manual review'}
            </span>
          </div>

          {/* Ambient Signal Trigger Simulator */}
          <div className="flex items-center gap-2 w-full lg:w-auto justify-end">
            <button
              id="btn-simulate-ambient-signal"
              onClick={onSimulateWashSignal}
              disabled={isSimulating}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold tracking-wide transition-all shadow-xs cursor-pointer ${
                isSimulating
                  ? 'bg-amber-500 text-white animate-pulse'
                  : 'bg-[#005DA4] hover:bg-[#004a85] text-white active:scale-95'
              }`}
              title="Inject a real-time washing machine acoustic frequency & vibration telemetry packet"
            >
              <Volume2 className="w-4 h-4 text-sky-200" />
              <span>{isSimulating ? 'Processing Acoustic Signal...' : '⚡ Simulate Ambient Wash Signal'}</span>
            </button>
          </div>
        </div>

        {/* Ambient Signal Live Flash Message */}
        {lastSignal && (
          <div
            id="ambient-signal-banner"
            className="mt-3 bg-sky-50 border border-sky-200 rounded-lg p-2.5 flex items-center justify-between text-xs text-sky-950 transition-all"
          >
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#00ADEF] animate-ping"></span>
              <span className="font-bold text-[#005DA4]">Acoustic Signal Captured:</span>
              <span>
                {lastSignal.description} ({Math.round(lastSignal.confidence * 100)}% acoustic motor signature match)
              </span>
            </div>
            <span className="font-mono text-[11px] text-sky-900 bg-white px-2 py-0.5 rounded font-bold border border-sky-200">
              Deducted: {lastSignal.volumeUsedMl}ml @ {lastSignal.timestamp}
            </span>
          </div>
        )}

        {/* Agentic Loop Interactive Pipeline Visual */}
        <div className="mt-4 pt-1">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-2 font-medium">
            <span className="flex items-center gap-1.5 text-[#005DA4] font-bold uppercase tracking-wider text-[11px]">
              <Activity className="w-3.5 h-3.5 text-[#005DA4]" />
              Agentic Processing Loop
            </span>
            <span className="text-[11px] text-slate-400">Continuous background observation without manual logging</span>
          </div>

          <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5">
            {stages.map((stage, idx) => {
              const isPast = idx < activeStageIndex;
              const isCurrent = idx === activeStageIndex;
              return (
                <div
                  key={stage.name}
                  id={`pipeline-step-${stage.name.toLowerCase()}`}
                  className={`p-2 rounded-lg border text-center transition-all ${
                    isCurrent
                      ? 'bg-sky-50 border-[#00ADEF] text-[#005DA4] shadow-xs ring-1 ring-[#00ADEF]'
                      : isPast
                      ? 'bg-slate-50 border-emerald-200 text-emerald-800'
                      : 'bg-slate-50/60 border-slate-200 text-slate-500'
                  }`}
                >
                  <div className="flex items-center justify-center gap-1">
                    {isPast && <CheckCircle2 className="w-3 h-3 text-emerald-600 inline" />}
                    {isCurrent && <span className="w-2 h-2 rounded-full bg-[#005DA4] animate-ping inline"></span>}
                    <span className="font-bold text-[11px] uppercase tracking-tight">{stage.name}</span>
                  </div>
                  <p className="text-[10px] truncate text-slate-500 mt-0.5">{stage.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
