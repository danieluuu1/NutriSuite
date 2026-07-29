export interface CaloricInput {
  gender: 'M' | 'F';
  weightKg: number;
  heightCm: number;
  ageYears: number;
  bodyFatPercent?: number;
  activityFactor: number; // 1.2 (sedentario) a 1.9 (muy activo)
  stressFactor: number;   // 1.0 (normal), 1.2 (post-op), 1.5 (sepsis/quemados)
  formula: 'mifflin' | 'harris-benedict' | 'schofield' | 'katch-mcardle' | 'fao-oms';
}

export interface CaloricResult {
  bmr: number; // Basal Metabolic Rate (kcal/día)
  tee: number; // Total Energy Expenditure (kcal/día con actividad y estrés)
  bmi: number; // IMC
  bmiCategory: string;
  idealWeightDevine: number; // Peso Ideal Devine (kg)
}

export function calculateEnergyRequirements(input: CaloricInput): CaloricResult {
  const { gender, weightKg, heightCm, ageYears, bodyFatPercent, activityFactor, stressFactor, formula } = input;
  
  let bmr = 0;

  switch (formula) {
    case 'mifflin':
      // Mifflin-St Jeor (1990)
      // TMB = 10*peso(kg) + 6.25*talla(cm) - 5*edad(años) + (s) [s = +5 para H, -161 para M]
      bmr = 10 * weightKg + 6.25 * heightCm - 5 * ageYears + (gender === 'M' ? 5 : -161);
      break;

    case 'harris-benedict':
      // Harris-Benedict (Roza & Shizgal 1984)
      if (gender === 'M') {
        bmr = 88.362 + (13.397 * weightKg) + (4.799 * heightCm) - (5.677 * ageYears);
      } else {
        bmr = 447.593 + (9.247 * weightKg) + (3.098 * heightCm) - (4.330 * ageYears);
      }
      break;

    case 'katch-mcardle':
      // Basado en Masa Magra
      if (bodyFatPercent !== undefined && bodyFatPercent > 0) {
        const leanMassKg = weightKg * (1 - bodyFatPercent / 100);
        bmr = 370 + (21.6 * leanMassKg);
      } else {
        // Fallback a Mifflin si no hay % grasa
        bmr = 10 * weightKg + 6.25 * heightCm - 5 * ageYears + (gender === 'M' ? 5 : -161);
      }
      break;

    case 'schofield':
      // Schofield (FAO/WHO 1985)
      if (gender === 'M') {
        if (ageYears >= 18 && ageYears < 30) bmr = 15.057 * weightKg + 679;
        else if (ageYears >= 30 && ageYears < 60) bmr = 11.6 * weightKg + 879;
        else bmr = 13.5 * weightKg + 487;
      } else {
        if (ageYears >= 18 && ageYears < 30) bmr = 14.7 * weightKg + 496;
        else if (ageYears >= 30 && ageYears < 60) bmr = 8.7 * weightKg + 829;
        else bmr = 10.5 * weightKg + 596;
      }
      break;

    case 'fao-oms':
    default:
      // FAO/OMS 2004
      if (gender === 'M') {
        if (ageYears < 18) bmr = 17.5 * weightKg + 651;
        else if (ageYears < 30) bmr = 15.3 * weightKg + 679;
        else if (ageYears < 60) bmr = 11.6 * weightKg + 879;
        else bmr = 13.5 * weightKg + 487;
      } else {
        if (ageYears < 18) bmr = 12.2 * weightKg + 746;
        else if (ageYears < 30) bmr = 14.7 * weightKg + 496;
        else if (ageYears < 60) bmr = 8.7 * weightKg + 829;
        else bmr = 10.5 * weightKg + 596;
      }
      break;
  }

  const tee = bmr * activityFactor * stressFactor;

  // Cálculo de IMC
  const heightMeters = heightCm / 100;
  const bmi = weightKg / (heightMeters * heightMeters);

  let bmiCategory = 'Normopeso';
  if (bmi < 18.5) bmiCategory = 'Bajo Peso / Desnutrición';
  else if (bmi >= 25 && bmi < 29.9) bmiCategory = 'Sobrepeso';
  else if (bmi >= 30 && bmi < 34.9) bmiCategory = 'Obesidad Grado I';
  else if (bmi >= 35 && bmi < 39.9) bmiCategory = 'Obesidad Grado II';
  else if (bmi >= 40) bmiCategory = 'Obesidad Grado III (Mórbida)';

  // Devine Ideal Weight
  // Hombre: 50 + 2.3 * (talla_pulgadas - 60)
  // Mujer: 45.5 + 2.3 * (talla_pulgadas - 60)
  const heightInches = heightCm / 2.54;
  const inchesOver60 = Math.max(0, heightInches - 60);
  const idealWeightDevine = gender === 'M' 
    ? 50 + (2.3 * inchesOver60)
    : 45.5 + (2.3 * inchesOver60);

  return {
    bmr: Math.round(bmr),
    tee: Math.round(tee),
    bmi: parseFloat(bmi.toFixed(1)),
    bmiCategory,
    idealWeightDevine: parseFloat(idealWeightDevine.toFixed(1))
  };
}
