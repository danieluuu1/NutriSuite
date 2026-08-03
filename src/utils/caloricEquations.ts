import type { AmputationLimb } from '../types';

export const OSTERKAMP_AMPUTATION_LIMBS: AmputationLimb[] = [
  { id: 'mano', name: 'Mano (0.7%)', percentage: 0.7 },
  { id: 'antebrazo_mano', name: 'Antebrazo y Mano (2.3%)', percentage: 2.3 },
  { id: 'brazo_completo', name: 'Brazo Completo (5.0%)', percentage: 5.0 },
  { id: 'pie', name: 'Pie (1.5%)', percentage: 1.5 },
  { id: 'pierna_debajo_rodilla', name: 'Pierna debajo de rodilla y pie (5.9%)', percentage: 5.9 },
  { id: 'pierna_completa', name: 'Pierna Completa (16.0%)', percentage: 16.0 },
];

export interface CatabolicStressCondition {
  id: string;
  name: string;
  minFactor: number;
  maxFactor: number;
  recommendedFactor: number;
  description: string;
}

export const CATABOLIC_STRESS_CONDITIONS: CatabolicStressCondition[] = [
  { id: 'none', name: 'Sin Estrés Catabólico / Paciente Estable', minFactor: 1.0, maxFactor: 1.0, recommendedFactor: 1.0, description: 'Estado basal normal o paciente ambulatorio.' },
  { id: 'postop_minor', name: 'Postoperatorio sin complicaciones / Cirugía menor', minFactor: 1.1, maxFactor: 1.2, recommendedFactor: 1.15, description: 'Respuesta metabólica leve a procedimiento quirúrgico programado.' },
  { id: 'infection_trauma_minor', name: 'Infección leve / Traumatismo moderado / Fractura', minFactor: 1.2, maxFactor: 1.3, recommendedFactor: 1.25, description: 'Hipermetabolismo moderado con respuesta inflamatoria controlada.' },
  { id: 'polytrauma_major_op', name: 'Politraumatismo / Cirugía mayor / Cáncer activo', minFactor: 1.3, maxFactor: 1.5, recommendedFactor: 1.4, description: 'Catabolismo proteico severo e intensa respuesta de fase aguda.' },
  { id: 'sepsis_severe_burn', name: 'Sepsis grave / Gran Quemado (>30% SCB) / UCI crítico', minFactor: 1.5, maxFactor: 2.0, recommendedFactor: 1.75, description: 'Estado hipermetabólico extremo. Puede hasta duplicar el gasto basal.' },
];

export interface CaloricInput {
  gender: 'M' | 'F';
  weightKg: number;
  heightCm: number;
  ageYears: number;
  bodyFatPercent?: number; // Para Katch-McArdle
  activityFactor: number; // 1.2 a 1.9
  stressFactor: number; // 1.0 a 2.0
  formula: 'mifflin' | 'harris-benedict' | 'schofield' | 'katch-mcardle' | 'fao-oms';
  amputations?: string[]; // IDs de miembros amputados
}

export interface CaloricResult {
  bmr: number; // GER / TMB (kcal/día)
  stressAdjustedBmr: number; // GER * Factor de Estrés
  tee: number; // GET Total Energy Expenditure (kcal/día con AF y FE)
  bmi: number; // IMC
  bmiCategory: string;
  idealWeightDevine: number; // Peso Ideal Devine (kg)
  correctedWeightKg: number; // Peso Corregido por Amputación (si aplica)
  totalAmputationPercentage: number;
  leanBodyMassKg?: number; // Para Katch-McArdle
  macronutrients: {
    protein: { grams: number; kcal: number; pct: number };
    carbs: { grams: number; kcal: number; pct: number };
    fat: { grams: number; kcal: number; pct: number };
  };
}

/**
 * Recálculo de Peso Corregido para Pacientes Amputados (Ecuación Osterkamp 1995)
 * Peso Corregido = Peso Actual / (1 - (% Suma Amputaciones / 100))
 */
export function calculateCorrectedWeightForAmputation(
  actualWeightKg: number,
  amputationIds: string[] = []
): { correctedWeight: number; totalPercentage: number } {
  if (!amputationIds || amputationIds.length === 0) {
    return { correctedWeight: actualWeightKg, totalPercentage: 0 };
  }

  const totalPercentage = amputationIds.reduce((sum, id) => {
    const limb = OSTERKAMP_AMPUTATION_LIMBS.find(l => l.id === id);
    return sum + (limb ? limb.percentage : 0);
  }, 0);

  if (totalPercentage >= 100) return { correctedWeight: actualWeightKg, totalPercentage: 99.9 };

  const correctedWeight = actualWeightKg / (1 - totalPercentage / 100);
  return {
    correctedWeight: parseFloat(correctedWeight.toFixed(2)),
    totalPercentage: parseFloat(totalPercentage.toFixed(1)),
  };
}

export function calculateEnergyRequirements(input: CaloricInput): CaloricResult {
  const {
    gender,
    weightKg,
    heightCm,
    ageYears,
    bodyFatPercent,
    activityFactor,
    stressFactor,
    formula,
    amputations = [],
  } = input;

  // 1. Recálculo obligatorio del peso si el paciente tiene amputaciones
  const { correctedWeight: effectiveWeight, totalPercentage: totalAmputationPercentage } =
    calculateCorrectedWeightForAmputation(weightKg, amputations);

  let bmr = 0;
  let leanBodyMassKg: number | undefined = undefined;

  // 2. Selección del algoritmo de Gasto Energético en Reposo (GER)
  switch (formula) {
    case 'mifflin':
      // Mifflin-St Jeor (1990) - Estándar de oro adultos sanos
      // TMB = 10*peso + 6.25*talla - 5*edad + s (+5 hombre, -161 mujer)
      bmr = 10 * effectiveWeight + 6.25 * heightCm - 5 * ageYears + (gender === 'M' ? 5 : -161);
      break;

    case 'harris-benedict':
      // Harris-Benedict (Roza & Shizgal 1984) - Clásica / Académico
      if (gender === 'M') {
        bmr = 88.362 + 13.397 * effectiveWeight + 4.799 * heightCm - 5.677 * ageYears;
      } else {
        bmr = 447.593 + 9.247 * effectiveWeight + 3.098 * heightCm - 4.33 * ageYears;
      }
      break;

    case 'katch-mcardle':
      // Katch-McArdle (De Katch): BMR = 370 + 21.6 * LBM(kg)
      // Basado estrictamente en masa libre de grasa (LBM)
      if (bodyFatPercent !== undefined && bodyFatPercent >= 0) {
        leanBodyMassKg = effectiveWeight * (1 - bodyFatPercent / 100);
        bmr = 370 + 21.6 * leanBodyMassKg;
      } else {
        // Fallback a Mifflin si no se ingresó % grasa
        bmr = 10 * effectiveWeight + 6.25 * heightCm - 5 * ageYears + (gender === 'M' ? 5 : -161);
      }
      break;

    case 'schofield':
      // Schofield (1985)
      if (gender === 'M') {
        if (ageYears < 3) bmr = 59.512 * effectiveWeight - 30.4;
        else if (ageYears < 10) bmr = 22.706 * effectiveWeight + 504.3;
        else if (ageYears < 18) bmr = 17.686 * effectiveWeight + 658.2;
        else if (ageYears < 30) bmr = 15.057 * effectiveWeight + 692.2;
        else if (ageYears < 60) bmr = 11.472 * effectiveWeight + 873.1;
        else bmr = 11.711 * effectiveWeight + 587.7;
      } else {
        if (ageYears < 3) bmr = 58.317 * effectiveWeight - 31.1;
        else if (ageYears < 10) bmr = 20.315 * effectiveWeight + 485.9;
        else if (ageYears < 18) bmr = 13.384 * effectiveWeight + 692.6;
        else if (ageYears < 30) bmr = 14.818 * effectiveWeight + 486.6;
        else if (ageYears < 60) bmr = 8.126 * effectiveWeight + 845.6;
        else bmr = 9.082 * effectiveWeight + 658.5;
      }
      break;

    case 'fao-oms':
    default:
      if (gender === 'M') {
        if (ageYears < 18) bmr = 17.5 * effectiveWeight + 651;
        else if (ageYears < 30) bmr = 15.3 * effectiveWeight + 679;
        else if (ageYears < 60) bmr = 11.6 * effectiveWeight + 879;
        else bmr = 13.5 * effectiveWeight + 487;
      } else {
        if (ageYears < 18) bmr = 12.2 * effectiveWeight + 746;
        else if (ageYears < 30) bmr = 14.7 * effectiveWeight + 496;
        else if (ageYears < 60) bmr = 8.7 * effectiveWeight + 829;
        else bmr = 10.5 * effectiveWeight + 596;
      }
      break;
  }

  // 3. Multiplicador de Estrés Catabólico (Injuria)
  const stressAdjustedBmr = bmr * stressFactor;

  // 4. Gasto Energético Total (GET = GER * AF * FE)
  const tee = bmr * activityFactor * stressFactor;

  // 5. IMC utilizando el peso efectivo/corregido
  const heightMeters = heightCm / 100;
  const bmi = effectiveWeight / (heightMeters * heightMeters);

  let bmiCategory = 'Normal';
  if (bmi < 18.5) bmiCategory = 'Bajo Peso / Desnutrición';
  else if (bmi >= 25 && bmi < 29.9) bmiCategory = 'Sobrepeso';
  else if (bmi >= 30 && bmi < 34.9) bmiCategory = 'Obesidad Grado I';
  else if (bmi >= 35 && bmi < 39.9) bmiCategory = 'Obesidad Grado II';
  else if (bmi >= 40) bmiCategory = 'Obesidad Grado III (Mórbida)';

  // Devine Ideal Weight
  const heightInches = heightCm / 2.54;
  const inchesOver60 = Math.max(0, heightInches - 60);
  const idealWeightDevine = gender === 'M' ? 50 + 2.3 * inchesOver60 : 45.5 + 2.3 * inchesOver60;

  // 6. Conversión calórica y gramos de macronutrientes (50% CHO, 20% PROT, 30% LIP)
  // Conversión metabólica: Proteína 4 kcal/g, Grasa 9 kcal/g, CHO 4 kcal/g
  const totalKcal = Math.round(tee);
  const protKcal = Math.round(totalKcal * 0.2);
  const carbKcal = Math.round(totalKcal * 0.5);
  const fatKcal = Math.round(totalKcal * 0.3);

  return {
    bmr: Math.round(bmr),
    stressAdjustedBmr: Math.round(stressAdjustedBmr),
    tee: totalKcal,
    bmi: parseFloat(bmi.toFixed(1)),
    bmiCategory,
    idealWeightDevine: parseFloat(idealWeightDevine.toFixed(1)),
    correctedWeightKg: effectiveWeight,
    totalAmputationPercentage,
    leanBodyMassKg: leanBodyMassKg ? parseFloat(leanBodyMassKg.toFixed(1)) : undefined,
    macronutrients: {
      protein: { grams: Math.round(protKcal / 4), kcal: protKcal, pct: 20 },
      carbs: { grams: Math.round(carbKcal / 4), kcal: carbKcal, pct: 50 },
      fat: { grams: Math.round(fatKcal / 9), kcal: fatKcal, pct: 30 },
    },
  };
}
