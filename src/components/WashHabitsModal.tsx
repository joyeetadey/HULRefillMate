import React, { useState } from 'react';
import {
  Sparkles,
  Settings,
  Flame,
  CheckCircle2,
  X,
  RefreshCw,
  Info,
  Users,
  Activity,
  Layers,
  Zap,
  Shirt,
} from 'lucide-react';
import { WashHabitsProfile } from '../types';

interface WashHabitsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyHabits: (habits: WashHabitsProfile) => void;
  currentHabits: WashHabitsProfile;
  waterPpm: number;
}

export const WashHabitsModal: React.FC<WashHabitsModalProps> = ({
  isOpen,
  onClose,
  onApplyHabits,
  currentHabits,
  waterPpm,
}) => {
  const [machineType, setMachineType] = useState<'front_load' | 'top_load' | 'semi_automatic'>(
    currentHabits.machineType
  );
  const [weeklyLoads, setWeeklyLoads] = useState<number>(currentHabits.weeklyLoads);
  const [avgLoadKg, setAvgLoadKg] = useState<number>(currentHabits.avgLoadKg);
  const [fabricMix, setFabricMix] = useState<
    ('daily_wear' | 'gym_sports' | 'delicates' | 'baby_linen')[]
  >(currentHabits.fabricMix);
  const [soilLevel, setSoilLevel] = useState<'light' | 'normal' | 'heavy'>(
    currentHabits.soilLevel
  );
  const [washTemperature, setWashTemperature] = useState<'cold' | '30c' | '40c' | '60c'>(
    currentHabits.washTemperature
  );
  const [familyMembers, setFamilyMembers] = useState<number>(currentHabits.familyMembers);
  const [ecoModeEnabled, setEcoModeEnabled] = useState<boolean>(currentHabits.ecoModeEnabled);

  const [isLearning, setIsLearning] = useState<boolean>(false);
  const [learningInsights, setLearningInsights] = useState<string[]>(
    currentHabits.learnedInsights
  );
  const [learningScore, setLearningScore] = useState<number>(
    currentHabits.learningConfidence || 94
  );

  if (!isOpen) return null;

  const toggleFabric = (fabric: 'daily_wear' | 'gym_sports' | 'delicates' | 'baby_linen') => {
    if (fabricMix.includes(fabric)) {
      if (fabricMix.length > 1) {
        setFabricMix(fabricMix.filter((f) => f !== fabric));
      }
    } else {
      setFabricMix([...fabricMix, fabric]);
    }
  };

  const handleLearnAndCalibrate = async () => {
    setIsLearning(true);

    const habitPayload = {
      machineType,
      weeklyLoads,
      avgLoadKg,
      fabricMix,
      soilLevel,
      washTemperature,
      familyMembers,
      ecoModeEnabled,
    };

    try {
      const res = await fetch('/api/agent/learn-habits', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          habits: habitPayload,
          currentWaterPpm: waterPpm,
        }),
      });

      const data = await res.json();
      if (data.success && data.data) {
        setLearningInsights(data.data.learnedInsights || []);
        setLearningScore(data.data.learningConfidence || 96);
      }
    } catch (err) {
      console.warn('Habits learning fallback:', err);
      // Fallback
      setLearningInsights([
        `Calibrated ${machineType === 'front_load' ? 'Front Load' : 'Top Load'} drum dynamics: standard load set to ${avgLoadKg}kg.`,
        `Integrated ${familyMembers}-person household demand rhythm (${weeklyLoads} loads/wk) into 21-day replenishment curve.`,
        `Soil intensity (${soilLevel}) & water temperature (${washTemperature}) mapped to surfactant reaction kinetics.`,
      ]);
      setLearningScore(95);
    } finally {
      setIsLearning(false);
    }
  };

  const handleSave = () => {
    const updatedProfile: WashHabitsProfile = {
      machineType,
      weeklyLoads,
      avgLoadKg,
      fabricMix,
      soilLevel,
      washTemperature,
      familyMembers,
      cycleDurationMin: machineType === 'front_load' ? 55 : 45,
      ecoModeEnabled,
      learningConfidence: learningScore,
      learnedInsights: learningInsights,
    };
    onApplyHabits(updatedProfile);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <div
        id="wash-habits-modal"
        className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-3xl overflow-hidden flex flex-col max-h-[92vh] animate-in fade-in zoom-in-95 duration-200"
      >
        {/* Header */}
        <div className="bg-[#120182] text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-white/10 text-sky-300">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-bold tracking-tight">
                  Household Wash Habits & Continuous Learning
                </h2>
                <span className="bg-sky-400/20 text-sky-200 text-[10px] font-bold px-2 py-0.5 rounded border border-sky-400/30">
                  Agent Memory
                </span>
              </div>
              <p className="text-xs text-sky-200">
                Train RefillMate on your household's washing machine, load cadence, and fabric mix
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
        <div className="p-6 overflow-y-auto space-y-5">
          {/* Section 1: Hardware & Household Size */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Machine Type */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-2">
                Washing Machine Type
              </label>
              <div className="space-y-1.5">
                {[
                  { id: 'front_load', label: 'Front Load (High Efficiency)' },
                  { id: 'top_load', label: 'Top Load (Standard)' },
                  { id: 'semi_automatic', label: 'Semi-Automatic' },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setMachineType(item.id as any)}
                    className={`w-full p-2 rounded-lg border text-left text-xs font-semibold transition-all cursor-pointer ${
                      machineType === item.id
                        ? 'border-[#005DA4] bg-sky-50 text-[#005DA4] ring-1 ring-[#005DA4]'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Weekly Load Cadence */}
            <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 flex flex-col justify-between">
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-1">
                  Weekly Wash Loads
                </label>
                <p className="text-[11px] text-slate-500 mb-3">
                  How many loads does your home run weekly?
                </p>
              </div>
              <div className="flex items-center justify-between">
                <button
                  onClick={() => setWeeklyLoads(Math.max(1, weeklyLoads - 1))}
                  className="w-8 h-8 rounded-lg bg-white border border-slate-300 text-slate-700 font-bold hover:bg-slate-100 flex items-center justify-center cursor-pointer"
                >
                  -
                </button>
                <span className="text-base font-bold text-[#005DA4] font-mono">
                  {weeklyLoads} loads/wk
                </span>
                <button
                  onClick={() => setWeeklyLoads(Math.min(14, weeklyLoads + 1))}
                  className="w-8 h-8 rounded-lg bg-white border border-slate-300 text-slate-700 font-bold hover:bg-slate-100 flex items-center justify-center cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>

            {/* Family Members */}
            <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 flex flex-col justify-between">
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-1">
                  Household Members
                </label>
                <p className="text-[11px] text-slate-500 mb-3">
                  Number of people in your residence
                </p>
              </div>
              <div className="flex items-center justify-between">
                <button
                  onClick={() => setFamilyMembers(Math.max(1, familyMembers - 1))}
                  className="w-8 h-8 rounded-lg bg-white border border-slate-300 text-slate-700 font-bold hover:bg-slate-100 flex items-center justify-center cursor-pointer"
                >
                  -
                </button>
                <span className="text-base font-bold text-[#005DA4] font-mono">
                  {familyMembers} People
                </span>
                <button
                  onClick={() => setFamilyMembers(Math.min(8, familyMembers + 1))}
                  className="w-8 h-8 rounded-lg bg-white border border-slate-300 text-slate-700 font-bold hover:bg-slate-100 flex items-center justify-center cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          {/* Section 2: Load Size, Soil Level & Temperature */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-slate-200 pt-4">
            {/* Load Weight (Kg) */}
            <div>
              <div className="flex justify-between items-center text-xs mb-1.5">
                <span className="font-bold text-slate-700">Average Drum Load:</span>
                <span className="font-bold text-[#005DA4] font-mono">{avgLoadKg} kg</span>
              </div>
              <input
                type="range"
                min="3"
                max="9"
                step="0.5"
                value={avgLoadKg}
                onChange={(e) => setAvgLoadKg(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#005DA4]"
              />
              <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                <span>Small (3kg)</span>
                <span>Standard (6kg)</span>
                <span>Heavy (9kg)</span>
              </div>
            </div>

            {/* Soil Level */}
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1.5">
                Typical Soil Level:
              </label>
              <div className="grid grid-cols-3 gap-1.5">
                {(['light', 'normal', 'heavy'] as const).map((lvl) => (
                  <button
                    key={lvl}
                    onClick={() => setSoilLevel(lvl)}
                    className={`p-1.5 rounded-lg border text-center text-xs font-semibold capitalize transition-all cursor-pointer ${
                      soilLevel === lvl
                        ? 'border-[#005DA4] bg-sky-50 text-[#005DA4] font-bold'
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>

            {/* Wash Temperature */}
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1.5">
                Water Temperature:
              </label>
              <div className="grid grid-cols-4 gap-1">
                {[
                  { id: 'cold', label: 'Cold' },
                  { id: '30c', label: '30°C' },
                  { id: '40c', label: '40°C' },
                  { id: '60c', label: '60°C' },
                ].map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setWashTemperature(t.id as any)}
                    className={`p-1.5 rounded-lg border text-center text-xs font-semibold transition-all cursor-pointer ${
                      washTemperature === t.id
                        ? 'border-[#005DA4] bg-sky-50 text-[#005DA4] font-bold'
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Section 3: Fabric Mix Preferences */}
          <div className="border-t border-slate-200 pt-4">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-2">
              Primary Fabric Mix in Household
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { id: 'daily_wear', label: 'Daily Cotton / Shirts' },
                { id: 'gym_sports', label: 'Gym & Activewear (Synthetic)' },
                { id: 'delicates', label: 'Delicates & Silks' },
                { id: 'baby_linen', label: 'Bed Linen & Towels' },
              ].map((fab) => {
                const isSelected = fabricMix.includes(fab.id as any);
                return (
                  <button
                    key={fab.id}
                    onClick={() => toggleFabric(fab.id as any)}
                    className={`p-2.5 rounded-lg border text-left text-xs font-semibold transition-all cursor-pointer ${
                      isSelected
                        ? 'border-[#005DA4] bg-sky-50 text-[#005DA4] ring-1 ring-[#005DA4]'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-0.5">
                      <span>{fab.label}</span>
                      {isSelected && <CheckCircle2 className="w-3.5 h-3.5 text-[#005DA4]" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section 4: Live AI Habit Insights & Training */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between border-b border-slate-200 pb-2">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#005DA4]" />
                <h3 className="font-bold text-xs text-slate-900 uppercase tracking-wider">
                  Learned Agent Habits Memory
                </h3>
              </div>
              <button
                onClick={handleLearnAndCalibrate}
                disabled={isLearning}
                className="text-xs text-[#005DA4] hover:text-[#004a85] font-bold flex items-center gap-1 cursor-pointer"
              >
                {isLearning ? (
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <RefreshCw className="w-3.5 h-3.5" />
                )}
                {isLearning ? 'Recalibrating Model...' : 'Trigger Learning Loop'}
              </button>
            </div>

            <div className="space-y-2">
              {learningInsights.map((insight, idx) => (
                <div
                  key={idx}
                  className="bg-white p-2.5 rounded-lg border border-slate-200 text-xs text-slate-700 flex items-start gap-2"
                >
                  <span className="w-4 h-4 rounded-full bg-sky-100 text-[#005DA4] font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <p className="leading-snug">{insight}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-slate-50 px-6 py-3 border-t border-slate-200 flex items-center justify-between">
          <span className="text-xs text-slate-500">
            Habits continuously feed the depletion forecasting and pouch sizing models
          </span>
          <div className="flex gap-2">
            <button
              onClick={onClose}
              className="px-3.5 py-2 border border-slate-200 text-slate-700 hover:bg-slate-100 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="px-4 py-2 bg-[#005DA4] hover:bg-[#004a85] text-white text-xs font-bold rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              Save Habits & Update Agent
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
