export type TabType = 
  | 'supplements'
  | 'barcode'
  | 'composition'
  | 'clinical'
  | 'enteral-parenteral'
  | 'observatory';

export type FoodTableSource = 'PERU' | 'INCAP' | 'MEXICO' | 'ECUADOR' | 'USDA';

export interface Supplement {
  id: string;
  name: string;
  brand: string;
  category: 'Clínico / Enteral' | 'Oral / Deporte' | 'Hiperproteico' | 'Especializado (Renal/Hepático)' | 'Módulo Nutricional' | 'Pediátrico';
  targetAudience: string;
  presentation: string; // e.g. "Lata 400g", "Brik 200ml"
  caloriesPerServing: number;
  proteinGrams: number;
  carbsGrams: number;
  fatGrams: number;
  fiberGrams: number;
  keyMicros: { [key: string]: string }; // e.g. { "Calcio": "250mg", "Vitamina D": "5mcg" }
  osmolality?: number; // mOsm/kg
  isLactoseFree: boolean;
  isGlutenFree: boolean;
  priceEstimateUSD: number;
  channel: 'Supermercado' | 'Farmacia / Clínico' | 'Ambos';
  description: string;
}

export interface FoodItem {
  id: string;
  name: string;
  category: string;
  tableSource: FoodTableSource;
  portionGrams: number;
  portionUnit: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  sodiumMg: number;
  potassiumMg: number;
  calciumMg: number;
  ironMg: number;
  vitaminC: number;
}

export type NovaGroup = 1 | 2 | 3 | 4;

export interface BarcodeProduct {
  barcode: string;
  name: string;
  brand: string;
  category: string;
  novaGroup: NovaGroup;
  novaDescription: string;
  warnings: string[]; // e.g. ["ALTO EN AZÚCARES", "ALTO EN GRASAS SATURADAS", "ALTO EN SODIO"]
  nutriScore: 'A' | 'B' | 'C' | 'D' | 'E';
  calories100g: number;
  protein100g: number;
  carbs100g: number;
  fat100g: number;
  saturatedFat100g: number;
  sodium100g: number;
  ingredients: string[];
  isCustom?: boolean;
}

export interface ClinicalPatient {
  id: string;
  name: string;
  age: number;
  gender: 'M' | 'F';
  weightKg: number;
  heightCm: number;
  clinicalCondition: string;
  activityFactor: number;
  stressFactor: number;
  armCircumferenceCm?: number;
  calfCircumferenceCm?: number;
  tricepsSkinfoldMm?: number;
  albuminGdl?: number;
  lymphocytesMml3?: number;
  glycemiaMgdl?: number;
  screeningTool: 'MUST' | 'NRS-2002' | 'MNA' | 'VGS';
  screeningScore: number;
  screeningRiskLevel: 'Bajo Riesgo' | 'Riesgo Moderado' | 'Riesgo Alto / Desnutrición';
  pesProblem: string;
  pesEtiology: string;
  pesSignsSymptoms: string;
}

export interface EnteralFormula {
  id: string;
  name: string;
  brand: string;
  caloricDensity: number; // kcal/ml
  proteinGPer100ml: number;
  carbsGPer100ml: number;
  fatGPer100ml: number;
  waterPercentage: number; // e.g. 84%
  osmolarity: number; // mOsm/L
  type: 'Polimérica' | 'Oligomérica' | 'Especializada Renal' | 'Especializada Hepática' | 'Hiperproteica';
}

export interface ParenteralCalculationInput {
  patientWeightKg: number;
  targetCalories: number;
  aminoAcidsGPerKg: number; // e.g. 1.2 - 2.0 g/kg
  dextroseGIR: number; // Glucose Infusion Rate mg/kg/min (target 2-4)
  lipidsGPerKg: number; // e.g. 0.7 - 1.5 g/kg
  sodiumMeq: number; // Meq/day
  potassiumMeq: number;
  calciumMeq: number;
  magnesiumMeq: number;
  phosphateMmol: number;
  multivitaminMl: number;
  traceElementsMl: number;
}

export interface ParenteralCalculationResult {
  totalCalories: number;
  proteinGrams: number;
  proteinCalories: number;
  dextroseGrams: number;
  dextroseCalories: number;
  lipidsGrams: number;
  lipidsCalories: number;
  nonProteinCalories: number;
  nitrogenGrams: number;
  cnpNRatio: number; // Non-protein kcal to Nitrogen ratio
  totalVolumeMl: number;
  osmolarityMOsmL: number;
  isCentralLineRequired: boolean;
  infusionRateMlHr: number;
  actualGIR: number;
}

export interface GuidelinesResource {
  id: string;
  title: string;
  organization: 'ESPEN' | 'ASPEN' | 'FELANPE' | 'OMS' | 'MSP Ecuador' | 'MINSA Perú';
  year: number;
  topic: string;
  summary: string;
  link: string;
  category: 'Nutrición Enteral/Parenteral' | 'Desnutrición Hospitalaria' | 'Pediatría / DCI' | 'Enfermedad Renal / Hepática' | 'Oncología';
}

export interface ObservatoryMetric {
  indicator: string;
  nationalValue: number;
  unit: string;
  target2030: number;
  source: string;
  description: string;
  regionalBreakdown: { region: string; rate: number }[];
  historicalTrend: { year: number; val: number }[];
}
