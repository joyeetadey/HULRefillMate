import React from 'react';
import { X, Sparkles, Sliders, Zap, Shield, Droplets, Check, ArrowRight } from 'lucide-react';
import { ScenarioPreset, AutonomyMode } from '../types';
import { SCENARIO_PRESETS } from '../utils/presets';

interface WhatIfSimulatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  activePresetId: string;
  onSelectPreset: (preset: ScenarioPreset) => void;
  currentPpm: number;
  onChangePpm: (val: number) => void;
  currentStockPercent: number;
  onChangeStockPercent: (val: number) => void;
  weeklyCycles: number;
  onChangeWeeklyCycles: (val: number) => void;
  autonomy: AutonomyMode;
  onChangeAutonomy: (val: AutonomyMode) => void;
}

export const WhatIfSimulatorModal: React.FC<WhatIfSimulatorModalProps> = ({
  isOpen,
  onClose,
  activePresetId,
  onSelectPreset,
  currentPpm,
  onChangePpm,
  currentStockPercent,
  onChangeStockPercent,
  weeklyCycles,
  onChangeWeeklyCycles,
  autonomy,
  onChangeAutonomy,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <div
        id="what-if-modal-container"
        className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-3xl overflow-hidden flex flex-col max-h-[90vh] animate-in fade-in zoom-in-95 duration-200"
      >
        {/* Modal Header */}
        <div className="bg-[#120182] text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-white/10 text-sky-300">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold tracking-tight">
                "What If?" Interactive Agent Simulator
              </h2>
              <p className="text-xs text-sky-200">
                Stress-test real-time agent adaptability under variable household constraints
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-sky-200 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Quick Scenario Presets */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                1. Select a Pre-Packaged Demo Scenario
              </span>
              <span className="text-[11px] text-slate-400">One-click live reconfiguration</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SCENARIO_PRESETS.map((preset) => {
                const isSelected = preset.id === activePresetId;
                return (
                  <button
                    key={preset.id}
                    onClick={() => {
                      onSelectPreset(preset);
                      onClose();
                    }}
                    className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? 'bg-sky-50 border-[#005DA4] shadow-xs ring-1 ring-[#005DA4]'
                        : 'bg-white hover:bg-slate-50 border-slate-200'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 mb-1.5">
                      <span className="font-bold text-xs text-slate-900">{preset.name}</span>
                      {isSelected && (
                        <span className="bg-[#005DA4] text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
                          Active
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-500 mb-2">{preset.subtitle}</p>
                    <p className="text-xs text-slate-700 leading-snug font-medium">
                      {preset.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Granular Sliders */}
          <div className="border-t border-slate-200 pt-5">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-3">
              2. Or Granularly Tweak Any Variable
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
              {/* Stock % */}
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-semibold text-slate-700">Detergent Stock:</span>
                  <span className="font-bold text-[#005DA4]">{currentStockPercent}%</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="95"
                  step="5"
                  value={currentStockPercent}
                  onChange={(e) => onChangeStockPercent(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#005DA4]"
                />
              </div>

              {/* Water PPM */}
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-semibold text-slate-700">Water Hardness:</span>
                  <span className="font-bold text-[#005DA4]">{currentPpm} ppm</span>
                </div>
                <input
                  type="range"
                  min="60"
                  max="450"
                  step="10"
                  value={currentPpm}
                  onChange={(e) => onChangePpm(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#005DA4]"
                />
              </div>

              {/* Weekly Frequency */}
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-semibold text-slate-700">Wash Frequency:</span>
                  <span className="font-bold text-[#005DA4]">{weeklyCycles} loads/wk</span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="14"
                  step="1"
                  value={weeklyCycles}
                  onChange={(e) => onChangeWeeklyCycles(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#005DA4]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="bg-slate-50 px-6 py-3 border-t border-slate-200 flex items-center justify-between">
          <span className="text-xs text-slate-500">
            Changes immediately propagate through the inference loop
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-[#005DA4] hover:bg-[#004a85] text-white text-xs font-bold rounded-lg transition-colors cursor-pointer shadow-xs"
          >
            Apply & Inspect Decision
          </button>
        </div>
      </div>
    </div>
  );
};
