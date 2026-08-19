import React, { useState } from 'react';
import {
  CheckCircle,
  QrCode,
  Lock,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  RefreshCw,
  Clock,
  MapPin,
  Check,
} from 'lucide-react';
import { AgentDecision, AutonomyMode } from '../types';

interface AutonomousActionCardProps {
  decision: AgentDecision;
  autonomy: AutonomyMode;
  onConfirmOrder: () => void;
  isConfirmedManually: boolean;
}

export const AutonomousActionCard: React.FC<AutonomousActionCardProps> = ({
  decision,
  autonomy,
  onConfirmOrder,
  isConfirmedManually,
}) => {
  const [showQrModal, setShowQrModal] = useState(false);

  const isAuto = autonomy === 'auto_refill';
  const isConfirmed = isAuto || isConfirmedManually;

  return (
    <div
      id="autonomous-action-card"
      className="bg-white rounded-xl border border-slate-200 shadow-xs p-5 flex flex-col justify-between"
    >
      <div>
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
          <div>
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest">
              Autonomous Action & Fulfillment
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">Execution & Kiosk Smart Locker Pass</p>
          </div>

          <span
            className={`text-xs font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1.5 ${
              isConfirmed
                ? 'bg-sky-50 text-[#005DA4] border border-sky-200'
                : 'bg-amber-100 text-amber-900 border border-amber-300'
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full ${
                isConfirmed ? 'bg-green-500' : 'bg-amber-500 animate-pulse'
              }`}
            ></span>
            {isConfirmed ? 'Order Confirmed ✓' : 'Awaiting 1-Click Approval'}
          </span>
        </div>

        {/* Dynamic Action State Content */}
        {isConfirmed ? (
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 mb-4">
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-xs font-semibold text-slate-500">Refill Reserved</p>
                <p className="text-xl font-bold text-[#120182]">
                  {decision.actionDetails.reservedVolumeMl} ml
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs font-semibold text-slate-500">Pickup Time</p>
                <p className="text-sm font-bold text-slate-800">{decision.actionDetails.pickupWindow}</p>
              </div>
            </div>

            {/* Ticket Details Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs bg-white rounded-lg p-3 border border-slate-200 mb-3">
              <div>
                <span className="text-[10px] text-slate-400 block uppercase font-bold">Node</span>
                <span className="font-bold text-slate-900 truncate block">EcoKirana</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block uppercase font-bold">Amount</span>
                <span className="font-mono font-bold text-slate-900">
                  ₹{decision.actionDetails.estimatedCostInr}
                </span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block uppercase font-bold">Locker PIN</span>
                <span className="font-mono font-bold text-[#005DA4] text-sm">
                  {decision.actionDetails.lockerCode}
                </span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block uppercase font-bold">Status</span>
                <span className="font-bold text-green-600">Reserved ✓</span>
              </div>
            </div>

            {/* Action Buttons in Professional Polish Design */}
            <div className="flex gap-2">
              <button
                id="btn-view-qr-ticket"
                onClick={() => setShowQrModal(!showQrModal)}
                className="flex-1 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5"
              >
                <QrCode className="w-3.5 h-3.5" />
                <span>{showQrModal ? 'Hide QR' : 'Review QR Ticket'}</span>
              </button>

              <button
                onClick={() => setShowQrModal(true)}
                className="flex-1 py-2 bg-[#005DA4] hover:bg-[#004a85] text-white rounded-lg text-xs font-bold transition-all cursor-pointer shadow-xs"
              >
                Dispenser Pass
              </button>
            </div>

            {/* Simulated Dispenser QR modal inline */}
            {showQrModal && (
              <div className="mt-3 p-3 bg-white rounded-lg border border-slate-200 text-center flex flex-col items-center animate-in fade-in duration-200">
                <div className="w-24 h-24 bg-slate-900 text-white flex items-center justify-center rounded-lg p-2 mb-2 font-mono text-[10px]">
                  <div className="grid grid-cols-4 gap-1 w-full h-full p-1 bg-white">
                    <div className="bg-slate-900"></div>
                    <div className="bg-slate-900"></div>
                    <div className="bg-white"></div>
                    <div className="bg-slate-900"></div>
                    <div className="bg-white"></div>
                    <div className="bg-slate-900"></div>
                    <div className="bg-slate-900"></div>
                    <div className="bg-white"></div>
                    <div className="bg-slate-900"></div>
                    <div className="bg-white"></div>
                    <div className="bg-slate-900"></div>
                    <div className="bg-slate-900"></div>
                    <div className="bg-slate-900"></div>
                    <div className="bg-slate-900"></div>
                    <div className="bg-white"></div>
                    <div className="bg-slate-900"></div>
                  </div>
                </div>
                <span className="font-mono text-xs font-bold text-slate-800">
                  {decision.actionDetails.qrToken}
                </span>
                <p className="text-[10px] text-slate-500 mt-0.5">
                  Scan at dispenser kiosk or enter PIN {decision.actionDetails.lockerCode}
                </p>
              </div>
            )}
          </div>
        ) : (
          /* Confirmation Required State */
          <div className="bg-sky-50 border border-sky-200 rounded-xl p-4 mb-4">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-4 h-4 text-[#005DA4]" />
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wide">
                Optimal Refill Package Prepared
              </h3>
            </div>
            <p className="text-xs text-slate-600 mb-3 leading-relaxed">
              Agent identified optimal timing for {decision.actionDetails.reservedVolumeMl}ml at EcoKirana (₹
              {decision.actionDetails.estimatedCostInr}) on Thursday 6:05 PM.
            </p>

            <div className="bg-white p-3 rounded-lg border border-sky-200 mb-3 text-xs flex items-center justify-between">
              <div>
                <span className="text-slate-500 block text-[11px]">Proposed Route</span>
                <span className="font-bold text-slate-800">Thursday 6:05 PM @ EcoKirana</span>
              </div>
              <span className="font-mono font-bold text-base text-[#005DA4]">
                ₹{decision.actionDetails.estimatedCostInr}
              </span>
            </div>

            <button
              id="btn-confirm-refill-action"
              onClick={onConfirmOrder}
              className="w-full py-2.5 bg-[#005DA4] hover:bg-[#004a85] text-white text-xs font-bold rounded-lg shadow-xs flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-98"
            >
              <Check className="w-4 h-4" />
              <span>Authorize & Pre-Reserve 680ml Refill</span>
            </button>
          </div>
        )}
      </div>

      <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
        <span>Payment: HUL Smart Refill Direct</span>
        <span className="text-[#005DA4] font-semibold">Autonomous safety cap: &lt; ₹100</span>
      </div>
    </div>
  );
};
