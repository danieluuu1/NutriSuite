import type { ParenteralCalculationInput, ParenteralCalculationResult } from '../types';

export function calculateParenteralNutrition(input: ParenteralCalculationInput): ParenteralCalculationResult {
  const {
    patientWeightKg,
    aminoAcidsGPerKg,
    dextroseGIR,
    lipidsGPerKg,
    sodiumMeq,
    potassiumMeq,
    calciumMeq,
    magnesiumMeq,
    multivitaminMl,
    traceElementsMl
  } = input;

  // 1. Cálculo de Macronutrientes en Gramos
  const proteinGrams = aminoAcidsGPerKg * patientWeightKg;
  
  // Dextrosa a partir de GIR (mg/kg/min): g Dextrosa = (GIR * pesoKg * 1440 min) / 1000
  const dextroseGrams = (dextroseGIR * patientWeightKg * 1440) / 1000;
  
  const lipidsGrams = lipidsGPerKg * patientWeightKg;

  // 2. Calorías
  const proteinCalories = proteinGrams * 4.0;
  const dextroseCalories = dextroseGrams * 3.4;
  const lipidsCalories = lipidsGrams * 10.0;

  const nonProteinCalories = dextroseCalories + lipidsCalories;
  const totalCalories = proteinCalories + nonProteinCalories;

  // 3. Nitrógeno y Relación CNP:N
  const nitrogenGrams = proteinGrams / 6.25;
  const cnpNRatio = nitrogenGrams > 0 ? nonProteinCalories / nitrogenGrams : 0;

  // 4. Volúmenes de preparación estándar (A.A. 10%, Dextrosa 50%, Lípidos 20%)
  const aminoAcidVolumeMl = (proteinGrams / 10.0) * 100;
  const dextroseVolumeMl = (dextroseGrams / 50.0) * 100;
  const lipidVolumeMl = (lipidsGrams / 20.0) * 100;
  const electrolyteVolumeMl = (sodiumMeq + potassiumMeq + calciumMeq + magnesiumMeq) * 0.5;
  const additivesVolumeMl = multivitaminMl + traceElementsMl;

  const totalVolumeMl = aminoAcidVolumeMl + dextroseVolumeMl + lipidVolumeMl + electrolyteVolumeMl + additivesVolumeMl;

  // 5. Cálculo de Osmolaridad Estimada (mOsm / L)
  const osmolesAA = proteinGrams * 10;
  const osmolesDex = dextroseGrams * 5;
  const osmolesLip = lipidsGrams * 1.5;
  const osmolesElectro = (sodiumMeq * 2) + (potassiumMeq * 2) + (calciumMeq * 1.4) + (magnesiumMeq * 1.0);

  const totalOsmoles = osmolesAA + osmolesDex + osmolesLip + osmolesElectro;
  const totalVolumeLiters = totalVolumeMl / 1000;
  
  const osmolarityMOsmL = totalVolumeLiters > 0 ? totalOsmoles / totalVolumeLiters : 0;

  const isCentralLineRequired = osmolarityMOsmL > 900;
  const infusionRateMlHr = totalVolumeMl / 24;
  const actualGIR = (dextroseGrams * 1000) / (patientWeightKg * 1440);

  return {
    totalCalories: Math.round(totalCalories),
    proteinGrams: parseFloat(proteinGrams.toFixed(1)),
    proteinCalories: Math.round(proteinCalories),
    dextroseGrams: parseFloat(dextroseGrams.toFixed(1)),
    dextroseCalories: Math.round(dextroseCalories),
    lipidsGrams: parseFloat(lipidsGrams.toFixed(1)),
    lipidsCalories: Math.round(lipidsCalories),
    nonProteinCalories: Math.round(nonProteinCalories),
    nitrogenGrams: parseFloat(nitrogenGrams.toFixed(2)),
    cnpNRatio: Math.round(cnpNRatio),
    totalVolumeMl: Math.round(totalVolumeMl),
    osmolarityMOsmL: Math.round(osmolarityMOsmL),
    isCentralLineRequired,
    infusionRateMlHr: parseFloat(infusionRateMlHr.toFixed(1)),
    actualGIR: parseFloat(actualGIR.toFixed(2))
  };
}
