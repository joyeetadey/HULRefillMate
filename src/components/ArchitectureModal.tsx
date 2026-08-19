import React from 'react';
import { X, Layers, ArrowDown, Cpu, ShieldCheck, CheckCircle2, RefreshCw } from 'lucide-react';

interface ArchitectureModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ArchitectureModal: React.FC<ArchitectureModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <div
        id="architecture-modal-container"
        className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-4xl overflow-hidden flex flex-col max-h-[90vh] animate-in fade-in zoom-in-95 duration-200"
      >
        {/* Header */}
        <div className="bg-[#120182] text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-white/10 text-sky-300">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold tracking-tight">
                RefillMate Autonomous Agent Architecture
              </h2>
              <p className="text-xs text-sky-200">
                HUL Techtonic Operating Model: Sense → Infer → Predict → Reason → Decide → Negotiate → Act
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

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Paradigm Comparison Table */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
              1. Operating Model Comparison
            </h3>
            <div className="overflow-x-auto border border-slate-200 rounded-xl">
              <table className="w-full text-xs text-left">
                <thead className="bg-slate-100 text-slate-700 font-bold uppercase text-[10px]">
                  <tr>
                    <th className="p-3">Dimension</th>
                    <th className="p-3 text-slate-500">Conventional Replenishment App</th>
                    <th className="p-3 text-[#001489] bg-blue-50/70">RefillMate Autonomous Agent</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <td className="p-3 font-semibold text-slate-900">Usage Tracking</td>
                    <td className="p-3 text-slate-600">Manual user entry or fixed calendar assumptions</td>
                    <td className="p-3 font-semibold text-[#001489] bg-blue-50/30">
                      Ambient inference from acoustic & power telemetry
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-slate-900">Dosage Sizing</td>
                    <td className="p-3 text-slate-600">Generic bottle label dosage (42ml)</td>
                    <td className="p-3 font-semibold text-[#001489] bg-blue-50/30">
                      Dynamic water hardness (TDS) chemical adaptation (-19%)
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-slate-900">Refill Quantity</td>
                    <td className="p-3 text-slate-600">Forces 1,000ml rigid plastic bottle purchase</td>
                    <td className="p-3 font-semibold text-[#001489] bg-blue-50/30">
                      Right-sized 680ml bulk pouch/kiosk dispense (0 surplus)
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-slate-900">Procurement Node</td>
                    <td className="p-3 text-slate-600">Static single vendor listing</td>
                    <td className="p-3 font-semibold text-[#001489] bg-blue-50/30">
                      Multi-criteria station scoring (Price, Distance, Wait, Route)
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-slate-900">Timing & Action</td>
                    <td className="p-3 text-slate-600">Interruptive push notification ("Buy detergent")</td>
                    <td className="p-3 font-semibold text-[#001489] bg-blue-50/30">
                      Opportunistic calendar route alignment (200m Gym detour) + Autonomous act
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Architecture Pipeline Flow */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
              2. Agentic Micro-Services Pipeline
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                <span className="font-mono text-[10px] text-slate-400 font-bold block mb-1">
                  LAYER 01
                </span>
                <strong className="text-slate-900 text-sm block mb-1">Signal & Inference</strong>
                <p className="text-slate-600 leading-snug">
                  Captures acoustic washing machine signatures and updates remaining fluid volume
                  without explicit user prompts.
                </p>
              </div>

              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                <span className="font-mono text-[10px] text-slate-400 font-bold block mb-1">
                  LAYER 02
                </span>
                <strong className="text-slate-900 text-sm block mb-1">Contextual Reasoning</strong>
                <p className="text-slate-600 leading-snug">
                  Combines municipal water TDS (280 ppm) with calendar commute events to establish
                  depletion trajectory.
                </p>
              </div>

              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                <span className="font-mono text-[10px] text-slate-400 font-bold block mb-1">
                  LAYER 03
                </span>
                <strong className="text-slate-900 text-sm block mb-1">Station Negotiation</strong>
                <p className="text-slate-600 leading-snug">
                  Evaluates HUL Smart Kiosks, GreenMart, and EcoKirana on composite utility (Price,
                  Wait, Detour).
                </p>
              </div>

              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                <span className="font-mono text-[10px] text-slate-400 font-bold block mb-1">
                  LAYER 04
                </span>
                <strong className="text-slate-900 text-sm block mb-1">Autonomous Action</strong>
                <p className="text-slate-600 leading-snug">
                  Executes smart locker reservations, issues digital QR passes, and enforces user
                  autonomy boundaries.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-slate-50 px-6 py-3 border-t border-slate-200 flex items-center justify-between">
          <span className="text-xs text-slate-500 font-medium">
            HUL Techtonic • Autonomous Commerce AI
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-[#005DA4] hover:bg-[#004a85] text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
          >
            Close Overview
          </button>
        </div>
      </div>
    </div>
  );
};
