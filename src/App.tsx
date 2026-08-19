import React, { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { AgentLoopBanner } from './components/AgentLoopBanner';
import { DetergentStatusCard } from './components/DetergentStatusCard';
import { DecisionTraceCard } from './components/DecisionTraceCard';
import { WaterProfileCard } from './components/WaterProfileCard';
import { StationNegotiatorCard } from './components/StationNegotiatorCard';
import { AutonomousActionCard } from './components/AutonomousActionCard';
import { ImpactCard } from './components/ImpactCard';
import { WhatIfSimulatorModal } from './components/WhatIfSimulatorModal';
import { ArchitectureModal } from './components/ArchitectureModal';
import { BottleVisionScannerModal } from './components/BottleVisionScannerModal';
import { WaterScraperModal } from './components/WaterScraperModal';
import { WashHabitsModal } from './components/WashHabitsModal';
import {
  AgentDecision,
  AmbientSignal,
  AutonomyMode,
  HouseholdState,
  RefillStation,
  ScenarioPreset,
  ScheduleContext,
  WaterProfile,
  BottleVisionAnalysis,
  WashHabitsProfile,
  WaterScrapeResult,
} from './types';
import {
  calculateDepletionDays,
  calculateWaterProfile,
  defaultStations,
  scoreStations,
  synthesizeDeterministicDecision,
} from './utils/agentEngine';
import { SCENARIO_PRESETS } from './utils/presets';
import { CheckCircle2, Sparkles, X } from 'lucide-react';

export default function App() {
  // State: Product & Household Telemetry
  const [productName, setProductName] = useState<string>('Surf Excel Matic Top Load Liquid');
  const [waterPpm, setWaterPpm] = useState<number>(280);
  const [waterProfile, setWaterProfile] = useState<WaterProfile>(() => calculateWaterProfile(280));

  const [household, setHousehold] = useState<HouseholdState>({
    productName: 'Surf Excel Matic Top Load Liquid',
    productType: 'liquid',
    brand: 'HUL Surf Excel',
    maxCapacityMl: 500,
    currentStockMl: 126,
    percentRemaining: 25,
    weeklyCycles: 6,
    avgCyclesPerWeek: 5.8,
    standardDoseMl: 42,
    actualDoseMl: 34,
    depletionDays: 3.1,
    confidence: 87,
    lastCycleTimestamp: 'Tuesday 19:42',
  });

  const [habitsProfile, setHabitsProfile] = useState<WashHabitsProfile>({
    machineType: 'front_load',
    weeklyLoads: 6,
    avgLoadKg: 6,
    fabricMix: ['daily_wear', 'gym_sports'],
    soilLevel: 'normal',
    washTemperature: '30c',
    familyMembers: 4,
    cycleDurationMin: 55,
    ecoModeEnabled: true,
    learningConfidence: 94,
    learnedInsights: [
      'Discovered peak laundry volume occurs on Saturday mornings and Wednesday evenings.',
      'Identified Front Load high efficiency drum: dosing reduced by 19% under local 280 ppm water hardness.',
      'Gym activewear loads detected: enzyme surfactant boost calibrated without excess chemical foam.',
    ],
  });

  const [schedule, setSchedule] = useState<ScheduleContext>({
    event: 'Gym Session',
    day: 'Thursday',
    time: '6:00 PM',
    stationName: 'EcoKirana Partner Station',
    detourMeters: 200,
    location: '100ft Road, Indiranagar',
  });

  const [autonomy, setAutonomy] = useState<AutonomyMode>('auto_refill');
  const [stations, setStations] = useState<RefillStation[]>(() =>
    scoreStations(defaultStations, schedule)
  );
  const [selectedStationId, setSelectedStationId] = useState<string>('station-ecokirana');

  // Ambient Signal Simulation State
  const [lastSignal, setLastSignal] = useState<AmbientSignal | null>({
    id: 'sig-initial',
    timestamp: 'Tuesday 19:42',
    type: 'audio_pattern',
    title: 'Acoustic Motor Wash Signature',
    description: 'Acoustic frequency analysis matched 1,200 RPM spin cycle',
    confidence: 0.94,
    volumeUsedMl: 34,
    detectedAt: 'Tuesday 19:42',
  });
  const [isSimulating, setIsSimulating] = useState<boolean>(false);
  const [activeStageIndex, setActiveStageIndex] = useState<number>(6); // 'Act' stage active

  // Decision & Reasoning State
  const [decision, setDecision] = useState<AgentDecision>(() =>
    synthesizeDeterministicDecision(household, waterProfile, stations, schedule, autonomy)
  );
  const [isAiLoading, setIsAiLoading] = useState<boolean>(false);
  const [isConfirmedManually, setIsConfirmedManually] = useState<boolean>(false);

  // Modals & Presets
  const [activePresetId, setActivePresetId] = useState<string>('preset-normal');
  const [isSimulatorOpen, setIsSimulatorOpen] = useState<boolean>(false);
  const [isArchitectureOpen, setIsArchitectureOpen] = useState<boolean>(false);
  const [isBottleVisionOpen, setIsBottleVisionOpen] = useState<boolean>(false);
  const [isWaterScraperOpen, setIsWaterScraperOpen] = useState<boolean>(false);
  const [isWashHabitsOpen, setIsWashHabitsOpen] = useState<boolean>(false);

  // Toast notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4500);
  };

  // Re-evaluate agent reasoning (deterministic + Gemini backend)
  const reEvaluateAgent = useCallback(
    async (
      hh: HouseholdState,
      wp: WaterProfile,
      st: RefillStation[],
      sch: ScheduleContext,
      auto: AutonomyMode,
      refillVolume?: number,
      habits?: WashHabitsProfile
    ) => {
      // Deterministic immediate update
      const baseDecision = synthesizeDeterministicDecision(hh, wp, st, sch, auto);
      if (refillVolume) {
        baseDecision.actionDetails.reservedVolumeMl = refillVolume;
      }
      setDecision(baseDecision);

      // Call backend Gemini AI endpoint
      setIsAiLoading(true);
      try {
        const res = await fetch('/api/agent/reason', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            householdData: {
              ...hh,
              recommendedRefillMl: refillVolume || 680,
            },
            waterProfile: wp,
            stations: st,
            scheduleContext: sch,
            autonomyLevel: auto,
            lastCycleDetected: lastSignal,
            productFormulation: productName,
            habitsProfile: habits || habitsProfile,
          }),
        });

        if (res.ok) {
          const json = await res.json();
          if (json.success && json.data) {
            const d = json.data;
            setDecision((prev) => ({
              ...prev,
              agentBrief: d.agentBrief || prev.agentBrief,
              selectedStationId: d.selectedStationId || prev.selectedStationId,
              selectionRationale: d.selectionRationale || prev.selectionRationale,
              status: d.actionStatus || prev.status,
              actionDetails: {
                ...prev.actionDetails,
                ...d.actionDetails,
              },
              sustainabilityImpact: {
                ...prev.sustainabilityImpact,
                ...d.sustainabilityImpact,
              },
              decisionTrace: d.decisionTrace?.length ? d.decisionTrace : prev.decisionTrace,
              isAiPowered: Boolean(json.aiPowered),
              lastEvaluatedAt: new Date().toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit',
              }),
            }));
          }
        }
      } catch (e) {
        console.error('Agent re-evaluation failed:', e);
      } finally {
        setIsAiLoading(false);
      }
    },
    [lastSignal, productName, habitsProfile]
  );

  // Sync Water Profile when PPM changes
  const handlePpmChange = (newPpm: number) => {
    setWaterPpm(newPpm);
    const newProfile = calculateWaterProfile(newPpm);
    setWaterProfile(newProfile);

    // Update household actual dose & depletion
    const { days, confidence, refillQuantityMl } = calculateDepletionDays(
      household.currentStockMl,
      household.avgCyclesPerWeek,
      newProfile.adjustedDoseMl
    );

    const updatedHousehold: HouseholdState = {
      ...household,
      actualDoseMl: newProfile.adjustedDoseMl,
      depletionDays: days,
      confidence,
    };
    setHousehold(updatedHousehold);

    // Trigger updated decision
    reEvaluateAgent(updatedHousehold, newProfile, stations, schedule, autonomy, refillQuantityMl);
  };

  // Apply Bottle Vision Analysis
  const handleApplyBottleAnalysis = (analysis: BottleVisionAnalysis) => {
    const newStock = analysis.estimatedRemainingMl;
    const newPercent = analysis.estimatedPercentRemaining;
    const newCap = analysis.bottleCapacityMl || 1000;

    const { days, confidence, refillQuantityMl } = calculateDepletionDays(
      newStock,
      household.avgCyclesPerWeek,
      household.actualDoseMl
    );

    const updatedHh: HouseholdState = {
      ...household,
      productName: analysis.productName || `${analysis.brand} Liquid Detergent`,
      brand: analysis.brand,
      currentStockMl: newStock,
      percentRemaining: newPercent,
      maxCapacityMl: newCap,
      depletionDays: days,
      confidence: Math.round((confidence + analysis.confidenceScore) / 2),
      lastCycleTimestamp: `Optical scan (${analysis.analyzedAt || 'Just now'})`,
    };

    setHousehold(updatedHh);
    setProductName(updatedHh.productName);
    showToast(
      `✓ Multimodal Vision Calibrated: Detected ${analysis.estimatedPercentRemaining}% (${analysis.estimatedRemainingMl}ml) in ${analysis.brand} bottle.`
    );

    reEvaluateAgent(
      updatedHh,
      waterProfile,
      stations,
      schedule,
      autonomy,
      refillQuantityMl,
      habitsProfile
    );
  };

  // Apply Scraped Water Data
  const handleApplyWaterData = (waterData: WaterScrapeResult) => {
    setWaterPpm(waterData.hardnessPpm);
    const baseWp = calculateWaterProfile(waterData.hardnessPpm);
    const enrichedWp: WaterProfile = {
      ...baseWp,
      cityArea: `${waterData.city} - ${waterData.neighborhood} (${waterData.source})`,
      reductionPercent: waterData.recommendedReductionPercent,
    };
    setWaterProfile(enrichedWp);

    const { days, confidence, refillQuantityMl } = calculateDepletionDays(
      household.currentStockMl,
      household.avgCyclesPerWeek,
      enrichedWp.adjustedDoseMl
    );

    const updatedHh: HouseholdState = {
      ...household,
      actualDoseMl: enrichedWp.adjustedDoseMl,
      depletionDays: days,
      confidence,
    };
    setHousehold(updatedHh);

    showToast(
      `✓ Water Telemetry Synchronized: ${waterData.city} (${waterData.hardnessPpm} ppm ${waterData.category}). Surfactant dosage optimized to ${enrichedWp.adjustedDoseMl}ml.`
    );

    reEvaluateAgent(
      updatedHh,
      enrichedWp,
      stations,
      schedule,
      autonomy,
      refillQuantityMl,
      habitsProfile
    );
  };

  // Apply Learned Wash Habits
  const handleApplyHabits = (habits: WashHabitsProfile) => {
    setHabitsProfile(habits);

    const { days, confidence, refillQuantityMl } = calculateDepletionDays(
      household.currentStockMl,
      habits.weeklyLoads,
      household.actualDoseMl
    );

    const updatedHh: HouseholdState = {
      ...household,
      weeklyCycles: habits.weeklyLoads,
      avgCyclesPerWeek: habits.weeklyLoads,
      depletionDays: days,
      confidence: Math.round((confidence + habits.learningConfidence) / 2),
    };
    setHousehold(updatedHh);

    showToast(
      `✓ Agent Memory Updated: Calibrated for ${habits.familyMembers} people (${habits.weeklyLoads} loads/wk, ${habits.avgLoadKg}kg ${habits.machineType}).`
    );

    reEvaluateAgent(
      updatedHh,
      waterProfile,
      stations,
      schedule,
      autonomy,
      refillQuantityMl,
      habits
    );
  };

  // Trigger Ambient Wash Simulation
  const handleSimulateWashSignal = () => {
    setIsSimulating(true);
    setActiveStageIndex(0); // 'Sense'

    setTimeout(() => {
      setActiveStageIndex(1); // 'Infer'
      const doseUsed = waterProfile.adjustedDoseMl;
      const newStock = Math.max(10, household.currentStockMl - doseUsed);
      const newPercent = Math.round((newStock / household.maxCapacityMl) * 100);
      const newCycles = household.weeklyCycles + 1;

      const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const signal: AmbientSignal = {
        id: `sig-${Date.now()}`,
        timestamp: `Today ${nowTime}`,
        type: 'audio_pattern',
        title: 'Acoustic Wash Cycle Detected',
        description: 'Vibration & audio frequency pattern confirmed normal wash completion',
        confidence: 0.96,
        volumeUsedMl: doseUsed,
        detectedAt: `Today ${nowTime}`,
      };
      setLastSignal(signal);

      const { days, confidence, refillQuantityMl } = calculateDepletionDays(
        newStock,
        household.avgCyclesPerWeek,
        doseUsed
      );

      const updatedHousehold: HouseholdState = {
        ...household,
        currentStockMl: newStock,
        percentRemaining: newPercent,
        weeklyCycles: newCycles,
        depletionDays: days,
        confidence,
        lastCycleTimestamp: `Today ${nowTime}`,
      };
      setHousehold(updatedHousehold);

      setTimeout(() => {
        setActiveStageIndex(2); // 'Predict'
        setTimeout(() => {
          setActiveStageIndex(3); // 'Reason'
          setTimeout(() => {
            setActiveStageIndex(5); // 'Negotiate'
            setTimeout(() => {
              setActiveStageIndex(6); // 'Act'
              setIsSimulating(false);
              reEvaluateAgent(
                updatedHousehold,
                waterProfile,
                stations,
                schedule,
                autonomy,
                refillQuantityMl,
                habitsProfile
              );
            }, 300);
          }, 300);
        }, 300);
      }, 300);
    }, 400);
  };

  // Autonomy Mode Change
  const handleAutonomyChange = (mode: AutonomyMode) => {
    setAutonomy(mode);
    setIsConfirmedManually(false);
    reEvaluateAgent(household, waterProfile, stations, schedule, mode, undefined, habitsProfile);
  };

  // Select Preset Scenario
  const handleSelectPreset = (preset: ScenarioPreset) => {
    setActivePresetId(preset.id);
    const newPpm = preset.waterPpm;
    const newWp = calculateWaterProfile(newPpm);
    setWaterPpm(newPpm);
    setWaterProfile(newWp);
    setAutonomy(preset.autonomy);
    setSchedule(preset.schedule);
    setIsConfirmedManually(false);

    const newStock = preset.household.currentStockMl ?? 126;
    const newPercent = preset.household.percentRemaining ?? 25;
    const newWeeklyCycles = preset.household.weeklyCycles ?? 6;
    const newAvgCycles = preset.household.avgCyclesPerWeek ?? 5.8;

    const { days, confidence, refillQuantityMl } = calculateDepletionDays(
      newStock,
      newAvgCycles,
      newWp.adjustedDoseMl
    );

    const updatedHh: HouseholdState = {
      ...household,
      ...preset.household,
      currentStockMl: newStock,
      percentRemaining: newPercent,
      weeklyCycles: newWeeklyCycles,
      avgCyclesPerWeek: newAvgCycles,
      actualDoseMl: newWp.adjustedDoseMl,
      depletionDays: days,
      confidence,
    };
    setHousehold(updatedHh);

    const updatedStations = scoreStations(defaultStations, preset.schedule);
    setStations(updatedStations);

    reEvaluateAgent(
      updatedHh,
      newWp,
      updatedStations,
      preset.schedule,
      preset.autonomy,
      refillQuantityMl,
      habitsProfile
    );
  };

  // Slider changes from What-If Modal
  const handleManualStockPercentChange = (val: number) => {
    const ml = Math.round((val / 100) * household.maxCapacityMl);
    const { days, confidence, refillQuantityMl } = calculateDepletionDays(
      ml,
      household.avgCyclesPerWeek,
      household.actualDoseMl
    );
    const updatedHh = {
      ...household,
      currentStockMl: ml,
      percentRemaining: val,
      depletionDays: days,
      confidence,
    };
    setHousehold(updatedHh);
    reEvaluateAgent(
      updatedHh,
      waterProfile,
      stations,
      schedule,
      autonomy,
      refillQuantityMl,
      habitsProfile
    );
  };

  const handleManualWeeklyCyclesChange = (val: number) => {
    const { days, confidence, refillQuantityMl } = calculateDepletionDays(
      household.currentStockMl,
      val,
      household.actualDoseMl
    );
    const updatedHh = {
      ...household,
      weeklyCycles: val,
      avgCyclesPerWeek: val,
      depletionDays: days,
      confidence,
    };
    setHousehold(updatedHh);
    reEvaluateAgent(
      updatedHh,
      waterProfile,
      stations,
      schedule,
      autonomy,
      refillQuantityMl,
      habitsProfile
    );
  };

  return (
    <div className="min-h-screen bg-slate-100/90 text-slate-900 flex flex-col font-sans selection:bg-[#001489] selection:text-white">
      {/* Toast Notification Alert */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 bg-[#001489] text-white px-4 py-3 rounded-xl shadow-xl border border-sky-400/40 flex items-center gap-3 animate-in fade-in slide-in-from-bottom-3 duration-200 max-w-md">
          <Sparkles className="w-5 h-5 text-amber-300 shrink-0" />
          <p className="text-xs font-semibold leading-snug flex-1">{toastMessage}</p>
          <button
            onClick={() => setToastMessage(null)}
            className="text-white/60 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* 1. Header with HUL Crest and Global Controls */}
      <Header
        productName={productName}
        onSelectProduct={(name) => {
          setProductName(name);
          setHousehold((prev) => ({ ...prev, productName: name }));
          reEvaluateAgent(
            { ...household, productName: name },
            waterProfile,
            stations,
            schedule,
            autonomy,
            undefined,
            habitsProfile
          );
        }}
        onOpenArchitecture={() => setIsArchitectureOpen(true)}
        onOpenSimulator={() => setIsSimulatorOpen(true)}
        onOpenBottleScanner={() => setIsBottleVisionOpen(true)}
        onOpenWaterScraper={() => setIsWaterScraperOpen(true)}
        onOpenWashHabits={() => setIsWashHabitsOpen(true)}
        isAiPowered={decision.isAiPowered}
      />

      {/* 2. Top Interactive Agentic Loop & Autonomy Selector */}
      <AgentLoopBanner
        autonomy={autonomy}
        onChangeAutonomy={handleAutonomyChange}
        onSimulateWashSignal={handleSimulateWashSignal}
        isSimulating={isSimulating}
        lastSignal={lastSignal}
        activeStageIndex={activeStageIndex}
      />

      {/* 3. Main Dashboard Workspace Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex-1 w-full space-y-6">
        {/* Core Stage Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Column: Telemetry & Decision Trace */}
          <div className="space-y-6 flex flex-col justify-between">
            {/* Stage 1 & 2: Detergent Status & Prediction */}
            <DetergentStatusCard
              household={household}
              adjustedDoseMl={waterProfile.adjustedDoseMl}
              onOpenBottleScanner={() => setIsBottleVisionOpen(true)}
            />

            {/* Auditable Decision Trace Summary */}
            <DecisionTraceCard
              decision={decision}
              isAiLoading={isAiLoading}
              onRefreshEvaluation={() =>
                reEvaluateAgent(
                  household,
                  waterProfile,
                  stations,
                  schedule,
                  autonomy,
                  undefined,
                  habitsProfile
                )
              }
            />
          </div>

          {/* Right Column: Context & Procurement Actions */}
          <div className="space-y-6 flex flex-col justify-between">
            {/* Stage 3 & 4: Water Hardness & Refill Quantity Sizing */}
            <WaterProfileCard
              waterProfile={waterProfile}
              onChangePpm={handlePpmChange}
              recommendedRefillMl={decision.actionDetails.reservedVolumeMl}
              onOpenWaterScraper={() => setIsWaterScraperOpen(true)}
            />

            {/* Stage 5 & 6: Station Negotiation & Route Opportunity */}
            <StationNegotiatorCard
              stations={stations}
              schedule={schedule}
              selectedStationId={selectedStationId}
              onSelectStation={(id) => {
                setSelectedStationId(id);
                const st = stations.find((s) => s.id === id);
                if (st) {
                  setDecision((prev) => ({
                    ...prev,
                    selectedStationId: id,
                    actionDetails: {
                      ...prev.actionDetails,
                      stationName: st.name,
                      estimatedCostInr: st.priceInr,
                    },
                  }));
                }
              }}
            />
          </div>
        </div>

        {/* Stage 7 & 8: Execution & Fulfillment Locker Pass */}
        <AutonomousActionCard
          decision={decision}
          autonomy={autonomy}
          onConfirmOrder={() => setIsConfirmedManually(true)}
          isConfirmedManually={isConfirmedManually}
        />

        {/* Stage 11: Final 3-Metric Sustainability Outcome Card */}
        <ImpactCard impact={decision.sustainabilityImpact} />
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-4 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="font-bold text-[#001489]">HUL Techtonic 2026</span>
            <span>• RefillMate Autonomous Replenishment Commerce Agent</span>
          </div>
          <div className="text-slate-400">
            Surf Excel • Rin • Comfort | Closed-Loop Dispensing Network
          </div>
        </div>
      </footer>

      {/* Modals */}
      <WhatIfSimulatorModal
        isOpen={isSimulatorOpen}
        onClose={() => setIsSimulatorOpen(false)}
        activePresetId={activePresetId}
        onSelectPreset={handleSelectPreset}
        currentPpm={waterPpm}
        onChangePpm={handlePpmChange}
        currentStockPercent={household.percentRemaining}
        onChangeStockPercent={handleManualStockPercentChange}
        weeklyCycles={household.weeklyCycles}
        onChangeWeeklyCycles={handleManualWeeklyCyclesChange}
        autonomy={autonomy}
        onChangeAutonomy={handleAutonomyChange}
      />

      <ArchitectureModal
        isOpen={isArchitectureOpen}
        onClose={() => setIsArchitectureOpen(false)}
      />

      {/* 1. Multimodal Bottle Vision Scanner Modal */}
      <BottleVisionScannerModal
        isOpen={isBottleVisionOpen}
        onClose={() => setIsBottleVisionOpen(false)}
        onApplyAnalysis={handleApplyBottleAnalysis}
        currentHousehold={household}
      />

      {/* 2. Water Hardness Scraper Modal */}
      <WaterScraperModal
        isOpen={isWaterScraperOpen}
        onClose={() => setIsWaterScraperOpen(false)}
        onApplyWaterData={handleApplyWaterData}
        currentProfile={waterProfile}
      />

      {/* 3. Wash Habits & Continuous Learning Modal */}
      <WashHabitsModal
        isOpen={isWashHabitsOpen}
        onClose={() => setIsWashHabitsOpen(false)}
        onApplyHabits={handleApplyHabits}
        currentHabits={habitsProfile}
        waterPpm={waterPpm}
      />
    </div>
  );
}
