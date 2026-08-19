import React from 'react';
import { Store, Navigation, Clock, CheckCircle2, Award, MapPin, Calendar } from 'lucide-react';
import { RefillStation, ScheduleContext } from '../types';

interface StationNegotiatorCardProps {
  stations: RefillStation[];
  schedule: ScheduleContext;
  selectedStationId: string;
  onSelectStation: (id: string) => void;
}

export const StationNegotiatorCard: React.FC<StationNegotiatorCardProps> = ({
  stations,
  schedule,
  selectedStationId,
  onSelectStation,
}) => {
  return (
    <div
      id="station-negotiator-card"
      className="bg-white rounded-xl border border-slate-200 shadow-xs p-5 flex flex-col justify-between"
    >
      <div>
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
          <div>
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest">
              Market Negotiation
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">Route-Aware Station Selection</p>
          </div>

          <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-sky-50 text-[#005DA4] border border-sky-200">
            3 Nodes Evaluated
          </span>
        </div>

        {/* Route-Aware Context Strip */}
        <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 mb-4 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-[#005DA4]" />
            <div>
              <span className="font-bold text-slate-800">{schedule.day} • {schedule.time}</span>
              <span className="text-slate-500 block text-[11px]">{schedule.event} ({schedule.location})</span>
            </div>
          </div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded border border-emerald-200">
            200m Detour
          </span>
        </div>

        {/* Station Cards in Market Negotiation Style */}
        <div className="space-y-2 mb-4">
          {stations.map((st) => {
            const isSelected = st.id === selectedStationId;
            const isBest = st.isRecommended;

            return (
              <div
                key={st.id}
                onClick={() => onSelectStation(st.id)}
                className={`p-3 rounded-lg flex justify-between items-center transition-all cursor-pointer ${
                  isSelected || isBest
                    ? 'border-2 border-[#00ADEF] bg-sky-50/80 shadow-xs'
                    : 'border border-slate-200 bg-white hover:bg-slate-50 opacity-75'
                }`}
              >
                <div>
                  <p className={`text-xs font-bold ${isSelected || isBest ? 'text-[#005DA4]' : 'text-slate-800'}`}>
                    {st.name}
                  </p>
                  <p className="text-[10px] text-slate-500">
                    {st.distanceKm}km • {st.waitMin}m wait {st.detourMeters ? `• ${st.detourMeters}m detour` : ''}
                  </p>
                </div>

                <div className="text-right flex flex-col items-end">
                  <p className="text-sm font-mono font-bold text-slate-900">₹{st.priceInr}</p>
                  {isBest && (
                    <span className="text-[8px] bg-[#00ADEF] text-white px-1.5 py-0.2 rounded font-bold uppercase tracking-wider mt-0.5">
                      BEST VALUE
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Multi-Constraint Decision Explanation */}
        <div className="bg-slate-50 rounded-lg p-3 border border-slate-200 text-xs text-slate-600">
          <p className="leading-relaxed text-[11px]">
            <strong className="text-slate-800 font-semibold">Autonomous Tradeoff:</strong>{' '}
            RefillHub is cheaper (₹61), but EcoKirana (₹68) has a 3-minute wait and sits directly on
            your Thursday gym route, eliminating a 1.3km detour.
          </p>
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] text-slate-400 flex items-center justify-between">
        <span>FMCG Smart Refill Network</span>
        <span className="text-[#005DA4] font-medium flex items-center gap-1">
          <Navigation className="w-3 h-3" />
          Auto-Reserved Locker Slot
        </span>
      </div>
    </div>
  );
};
