export type TabType = 
  | 'supplements'
  | 'barcode'
  | 'composition'
  | 'clinical'
  | 'enteral-parenteral'
  | 'observatory';

export type FoodTableSource = 'PERU' | 'INCAP' | 'MEXICO' | 'ECUADOR' | 'USDA';

export type HospitalArea = 
  | 'UCI (Cuidados Intensivos)'
  | 'Oncología'
  | 'Unidad de Quemados'
  | 'Cuidados Intermedios'
  | 'Cirugía'
  | 'Medicina Interna'
  | 'Neonatología'
  | 'Ginecología'
  | 'Emergencias';

export type SupplementFormat = 'Líquido (RTD/RTH)' | 'Polvo';

export type MolecularClassification = 
  | 'Polimérica (Macronutrientes intactos)'
  | 'Modular (Nutriente único aislado)'
  | 'Oligomérica / Semi-elemental (Peptídica)'
  | 'Elemental (Aminoácidos libres)';

export interface Supplement {
  id: string;
  name: string;
  brand: 'Abbott' | 'Nestlé' | 'Fresenius Kabi' | 'B. Braun' | 'Nutricia' | 'Otro';
  category: 'Clínico / Enteral' | 'Oral / Deporte' | 'Hiperproteico' | 'Especializado (Renal/Hepático/Diabetes)' | 'Módulo Nutricional' | 'Pediátrico';
  molecularClassification: MolecularClassification;
  targetAudience: string;
  ageRange: 'Pediátrico (<10 años)' | 'Adultos (18-65 años)' | 'Adulto Mayor (>65 años)' | 'Todas las edades';
  format: SupplementFormat; // Polvo vs Líquido
  presentation: string; // e.g. "Botella 200ml", "Lata 400g", "Brik 237ml", "Sachet RTH 500ml", "Botella HDPE 500ml"
  containerVolumeMl: number; // volumen o peso total por envase
  servingSize: string; // ración estandarizada (ej: "1 botella de 200ml", "6 cucharas / 52g")
  caloriesPerServing: number; // kcal por ración
  caloriesPer100: number; // kcal por 100ml o 100g
  caloricDensity: number; // kcal/ml (ej. 1.0 normocalórico, 1.5 hipercalórico, 2.0 concentrado)
  proteinGramsPerServing: number;
  carbsGramsPerServing: number;
  fatGramsPerServing: number;
  fiberGramsPerServing: number;
  osmolalityOsmolarity: number; // mOsm/L o mOsm/kg
  isHypertonic: boolean; // > 500 mOsm/L
  // Biologic & Chemical Tags for Exclusion Filtering
  isLactoseFree: boolean;
  isGlutenFree: boolean;
  isSoyProtein: boolean;
  isWheyProtein: boolean;
  isEggFree: boolean;
  isCaseinFree: boolean;
  hasArtificialColorants: boolean;
  hasPreservatives: boolean;
  hasArtificialSweeteners: boolean;
  hasGastricIrritants: boolean; // aditivos o químicos irritantes
  flavors: string[]; // Sabores disponibles (ej: Vainilla, Café, Chocolate)
  flavorFormatRestrictions?: { [flavor: string]: SupplementFormat }; // ej: { "Café": "Líquido (RTD/RTH)" }
  clinicalIndications: string[];
  ingredientsList: string;
  priceEstimateUSD: number;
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
  warnings: string[]; // e.g. ["EXCESO EN AZÚCARES", "EXCESO EN SODIO"]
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

export interface AmputationLimb {
  id: string;
  name: string;
  percentage: number; // Porcentaje de peso corporal del miembro (Osterkamp)
}

export interface ClinicalPatient {
  id: string;
  name: string;
  age: number;
  gender: 'M' | 'F';
  weightKg: number;
  heightCm: number;
  hospitalArea?: HospitalArea;
  isImmunocompromised?: boolean;
  dietType?: 'Omnívora' | 'Vegetariana' | 'Vegana' | 'Renal' | 'Diabética';
  clinicalCondition: string;
  activityFactor: number;
  stressFactor: number; // Factor de estrés catabólico (1.1 - 2.0)
  stressConditionLabel?: string;
  bodyFatPercent?: number; // Para Katch-McArdle
  amputations?: AmputationLimb[]; // Miembros amputados
  armCircumferenceCm?: number;
  calfCircumferenceCm?: number;
  tricepsSkinfoldMm?: number;
  albuminGdl?: number;
  transferrinMgdl?: number;
  prealbuminMgdl?: number;
  glycemiaMgdl?: number;
  screeningTool?: 'MUST' | 'NRS-2002' | 'MNA' | 'VGS';
  screeningScore?: number;
  screeningRiskLevel?: 'Bajo Riesgo' | 'Riesgo Moderado' | 'Riesgo Alto / Desnutrición';
  pesProblem?: string;
  pesEtiology?: string;
  pesSignsSymptoms?: string;
}

export interface EnteralFormula {
  id: string;
  name: string;
  brand: string;
  caloricDensity: number; // kcal/ml
  proteinGPer100ml: number;
  carbsGPer100ml: number;
  fatGPer100ml: number;
  waterPercentage: number;
  osmolarity: number;
  type: 'Polimérica' | 'Oligomérica' | 'Especializada Renal' | 'Especializada Hepática' | 'Hiperproteica' | 'Modular';
}

export interface ParenteralCalculationInput {
  patientWeightKg: number;
  targetCalories: number;
  aminoAcidsGPerKg: number;
  dextroseGIR: number;
  lipidsGPerKg: number;
  sodiumMeq: number;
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
  cnpNRatio: number;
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
