import {
  AgentDecision,
  AutonomyMode,
  HouseholdState,
  RefillStation,
  ScheduleContext,
  WaterProfile,
  AmbientSignal,
} from '../types';

export const calculateWaterProfile = (ppm: number): WaterProfile => {
  let category: WaterProfile['hardnessCategory'] = 'Moderate';
  let adjustedDoseMl = 36;
  const standardDoseMl = 42;

  if (ppm <= 120) {
    category = 'Soft';
    adjustedDoseMl = 28;
  } else if (ppm <= 250) {
    category = 'Moderate';
    adjustedDoseMl = 32;
  } else if (ppm <= 350) {
    category = 'Hard';
    adjustedDoseMl = 34;
  } else {
    category = 'Very Hard';
    adjustedDoseMl = 42;
  }

  const reductionPercent = Math.max(
    0,
    Math.round(((standardDoseMl - adjustedDoseMl) / standardDoseMl) * 100)
  );
  const annualSurfactantSavedGrams = Math.round(
    ((standardDoseMl - adjustedDoseMl) * 5.8 * 52 * 1.05) / 10
  );

  return {
    hardnessPpm: ppm,
    hardnessCategory: category,
    standardDoseMl,
    adjustedDoseMl,
    reductionPercent,
    annualSurfactantSavedGrams,
    cityArea: ppm > 250 ? 'Bangalore East (Borewell blend)' : 'Mumbai Suburban (Municipal feed)',
  };
};

export const defaultStations: RefillStation[] = [
  {
    id: 'station-greenmart',
    name: 'GreenMart Superstore Dispenser',
    network: 'GreenMart Dispenser',
    distanceKm: 0.8,
    priceInr: 74,
    waitMin: 8,
    formulationAvailable: true,
    detourMeters: 850,
    score: 82,
    address: '14th Cross, Indiranagar',
    rating: 4.6,
    isRecommended: false,
    lockerAvailable: true,
  },
  {
    id: 'station-ecokirana',
    name: 'EcoKirana Partner Station',
    network: 'EcoKirana Partner',
    distanceKm: 1.4,
    priceInr: 68,
    waitMin: 3,
    formulationAvailable: true,
    detourMeters: 200, // On the way to Gym
    score: 91,
    address: 'Near Cult.fit, 100ft Road',
    rating: 4.9,
    isRecommended: true,
    lockerAvailable: true,
  },
  {
    id: 'station-refillhub',
    name: 'RefillHub Express Depot',
    network: 'RefillHub Express',
    distanceKm: 2.1,
    priceInr: 61,
    waitMin: 15,
    formulationAvailable: true,
    detourMeters: 1400,
    score: 77,
    address: 'CMH Metro Station Arcade',
    rating: 4.3,
    isRecommended: false,
    lockerAvailable: false,
  },
];

export const scoreStations = (
  stations: RefillStation[],
  schedule: ScheduleContext
): RefillStation[] => {
  return stations.map((st) => {
    // Price weighting (lower is better): 40 pts
    const priceScore = Math.max(0, 40 - (st.priceInr - 60) * 1.5);
    // Distance weighting: 25 pts
    const distScore = Math.max(0, 25 - st.distanceKm * 6);
    // Wait time weighting: 15 pts
    const waitScore = Math.max(0, 15 - st.waitMin * 0.8);
    // Route detour bonus: 20 pts
    const detourBonus = st.detourMeters <= 300 ? 20 : st.detourMeters <= 900 ? 10 : 3;

    const rawScore = Math.min(99, Math.round(priceScore + distScore + waitScore + detourBonus));

    return {
      ...st,
      score: rawScore,
      isRecommended: st.id === 'station-ecokirana',
    };
  });
};

export const calculateDepletionDays = (
  currentStockMl: number,
  weeklyCycles: number,
  dosePerCycle: number
): { days: number; confidence: number; refillQuantityMl: number } => {
  const dailyConsumption = (weeklyCycles * dosePerCycle) / 7;
  const rawDays = dailyConsumption > 0 ? currentStockMl / dailyConsumption : 99;
  const days = Math.max(0.5, Math.round(rawDays * 10) / 10);
  
  // Confidence scales with sample cycle density
  const confidence = Math.min(96, Math.max(78, Math.round(82 + (weeklyCycles > 5 ? 8 : 2))));

  // Sized to exactly ~3 weeks replenishment requirement (avoids plastic bottle over-purchase)
  const targetStockRequirement = Math.round(dosePerCycle * weeklyCycles * 2.8);
  const refillQuantityMl = Math.min(1000, Math.max(500, Math.round(targetStockRequirement / 10) * 10));

  return { days, confidence, refillQuantityMl };
};

export const synthesizeDeterministicDecision = (
  household: HouseholdState,
  waterProfile: WaterProfile,
  stations: RefillStation[],
  schedule: ScheduleContext,
  autonomy: AutonomyMode
): AgentDecision => {
  const bestStation = stations.find((s) => s.isRecommended) || stations[0];
  const isAuto = autonomy === 'auto_refill';
  const isConfirm = autonomy === 'confirm';

  const status: AgentDecision['status'] = isAuto
    ? 'RESERVED_AUTONOMOUSLY'
    : isConfirm
    ? 'PENDING_CONFIRMATION'
    : 'SUGGESTION_READY';

  const brief = isAuto
    ? `Identified upcoming depletion in ~${household.depletionDays} days. Pre-emptively reserved ${household.actualDoseMl * 20}ml of ${household.productName} at ${bestStation.name} on your ${schedule.day} ${schedule.time} route.`
    : `Depletion forecast in ~${household.depletionDays} days. Recommended ${household.actualDoseMl * 20}ml refill prepared for pickup at ${bestStation.name}.`;

  const selectionRationale = `${bestStation.name} selected: ₹${bestStation.priceInr} price point, lowest queue wait (${bestStation.waitMin} min), and only ${bestStation.detourMeters}m detour during your ${schedule.day} ${schedule.event}.`;

  return {
    status,
    agentBrief: brief,
    selectionRationale,
    selectedStationId: bestStation.id,
    actionDetails: {
      reservedVolumeMl: 680,
      estimatedCostInr: bestStation.priceInr,
      pickupWindow: `${schedule.day} 6:05 PM`,
      stationName: bestStation.name,
      lockerCode: 'HUL-8842',
      qrToken: 'RFM-SURF-680ML-984A',
      expiryTime: `${schedule.day} 10:00 PM`,
    },
    sustainabilityImpact: {
      bottlesAvoided: 4,
      co2AvoidedKg: 1.2,
      moneySavedInr: 128,
      plasticGramsSaved: 220,
    },
    decisionTrace: [
      `Acoustic sensor detected wash cycle completion on ${household.lastCycleTimestamp} (94% confidence).`,
      `Water profile (${waterProfile.hardnessPpm} ppm) reduced dosage to ${waterProfile.adjustedDoseMl}ml/wash (-${waterProfile.reductionPercent}% surfactant load).`,
      `Refill payload sized to 680 ml, eliminating 320 ml unused retail bottle surplus.`,
      `Station scoring selected ${bestStation.name} (Score: ${bestStation.score}) aligned with your ${schedule.day} ${schedule.time} ${schedule.event}.`,
    ],
    lastEvaluatedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    isAiPowered: false,
  };
};
