export type AutonomyMode = 'suggest' | 'confirm' | 'auto_refill';

export interface AmbientSignal {
  id: string;
  timestamp: string;
  type: 'audio_pattern' | 'smart_meter' | 'vibration' | 'manual_override';
  title: string;
  description: string;
  confidence: number;
  volumeUsedMl: number;
  detectedAt: string;
}

export interface HouseholdState {
  productName: string;
  productType: 'liquid' | 'capsule' | 'powder';
  brand: string;
  maxCapacityMl: number;
  currentStockMl: number;
  percentRemaining: number;
  weeklyCycles: number;
  avgCyclesPerWeek: number;
  standardDoseMl: number;
  actualDoseMl: number;
  depletionDays: number;
  confidence: number;
  lastCycleTimestamp: string;
}

export interface WaterProfile {
  hardnessPpm: number;
  hardnessCategory: 'Soft' | 'Moderate' | 'Hard' | 'Very Hard';
  standardDoseMl: number;
  adjustedDoseMl: number;
  reductionPercent: number;
  annualSurfactantSavedGrams: number;
  cityArea: string;
}

export interface RefillStation {
  id: string;
  name: string;
  network: 'HUL Smart Kiosk' | 'EcoKirana Partner' | 'GreenMart Dispenser' | 'RefillHub Express';
  distanceKm: number;
  priceInr: number;
  waitMin: number;
  formulationAvailable: boolean;
  detourMeters: number;
  score: number;
  address: string;
  rating: number;
  isRecommended: boolean;
  lockerAvailable: boolean;
}

export interface ScheduleContext {
  event: string;
  day: string;
  time: string;
  stationName: string;
  detourMeters: number;
  location: string;
}

export interface SustainabilityImpact {
  bottlesAvoided: number;
  co2AvoidedKg: number;
  moneySavedInr: number;
  plasticGramsSaved: number;
}

export interface AgentDecision {
  status: 'SUGGESTION_READY' | 'PENDING_CONFIRMATION' | 'RESERVED_AUTONOMOUSLY';
  agentBrief: string;
  selectionRationale: string;
  selectedStationId: string;
  actionDetails: {
    reservedVolumeMl: number;
    estimatedCostInr: number;
    pickupWindow: string;
    stationName: string;
    lockerCode: string;
    qrToken: string;
    expiryTime: string;
  };
  sustainabilityImpact: SustainabilityImpact;
  decisionTrace: string[];
  lastEvaluatedAt: string;
  isAiPowered: boolean;
}

export interface ScenarioPreset {
  id: string;
  name: string;
  subtitle: string;
  iconName: string;
  household: Partial<HouseholdState>;
  waterPpm: number;
  autonomy: AutonomyMode;
  schedule: ScheduleContext;
  description: string;
}

export interface BottleVisionAnalysis {
  brand: string;
  productName: string;
  bottleCapacityMl: number;
  estimatedRemainingMl: number;
  estimatedPercentRemaining: number;
  visualObservations: string;
  confidenceScore: number;
  liquidViscosity: 'Low' | 'Medium' | 'High';
  meniscusClarity: 'Clear' | 'Opaque' | 'Translucent';
  recommendedAction: string;
  imageUrl?: string;
  analyzedAt: string;
}

export interface WashHabitsProfile {
  machineType: 'front_load' | 'top_load' | 'semi_automatic';
  weeklyLoads: number;
  avgLoadKg: number;
  fabricMix: ('daily_wear' | 'gym_sports' | 'delicates' | 'baby_linen')[];
  soilLevel: 'light' | 'normal' | 'heavy';
  washTemperature: 'cold' | '30c' | '40c' | '60c';
  familyMembers: number;
  cycleDurationMin: number;
  ecoModeEnabled: boolean;
  learningConfidence: number;
  learnedInsights: string[];
}

export interface WaterScrapeResult {
  city: string;
  neighborhood: string;
  pincode?: string;
  source: 'Municipal Water Board' | 'Groundwater Borewell' | 'Tanker Supply' | 'Blended Supply';
  hardnessPpm: number;
  category: 'Soft' | 'Moderate' | 'Hard' | 'Very Hard';
  ph: number;
  recommendedReductionPercent: number;
  calciumMgL: number;
  magnesiumMgL: number;
  dataSource: string;
  scrapedAt: string;
}

