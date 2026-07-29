// abcdEvaluation.ts

export enum NutritionalStatus {
  SEVERE_MALNUTRITION = 'Desnutrición grave',
  MODERATE_MALNUTRITION = 'Desnutrición moderada',
  MILD_MALNUTRITION = 'Desnutrición leve',
  NORMAL = 'Normal',
  OVERWEIGHT = 'Sobrepeso',
  OBESITY_I = 'Obesidad clase I',
  OBESITY_II = 'Obesidad clase II',
  OBESITY_III = 'Obesidad clase III'
}

// A: Anthropometry
export const BMICutoffs = [
  { max: 16.0, status: NutritionalStatus.SEVERE_MALNUTRITION },
  { max: 16.99, status: NutritionalStatus.MODERATE_MALNUTRITION },
  { max: 18.49, status: NutritionalStatus.MILD_MALNUTRITION },
  { max: 24.99, status: NutritionalStatus.NORMAL },
  { max: 29.99, status: NutritionalStatus.OVERWEIGHT },
  { max: 34.99, status: NutritionalStatus.OBESITY_I },
  { max: 39.99, status: NutritionalStatus.OBESITY_II },
  { max: Infinity, status: NutritionalStatus.OBESITY_III }
];

export const WeightLossSignificance = [
  { max: 5, interpretation: 'Pérdida de peso escasa' },
  { max: 10, interpretation: 'Pérdida de peso potencialmente significativa' },
  { max: Infinity, interpretation: 'Pérdida de peso significativa' }
];

// B: Biochemical Markers
export const BiochemicalMarkers = {
  albumin: {
    name: 'Albúmina',
    unit: 'g/100ml',
    normal: { min: 3.5, max: 5.5 },
    mildDepletion: { min: 3.0, max: 3.4 },
    moderateDepletion: { min: 2.4, max: 2.9 },
    severeDepletion: { min: 0, max: 2.39 }
  },
  transferrin: {
    name: 'Transferrina',
    unit: 'mg/100ml',
    normal: { min: 200, max: 400 },
    mildDepletion: { min: 150, max: 199 },
    moderateDepletion: { min: 100, max: 149 },
    severeDepletion: { min: 0, max: 99 }
  },
  prealbumin: {
    name: 'Prealbúmina',
    unit: 'mg/100ml',
    normal: { min: 16, max: 35 },
    mildDepletion: { min: 10, max: 15 },
    moderateDepletion: { min: 5, max: 9 },
    severeDepletion: { min: 0, max: 4.9 }
  },
  totalCholesterol: {
    name: 'Colesterol Total',
    unit: 'mg/100ml',
    optimal: { min: 0, max: 199 },
    borderlineHigh: { min: 200, max: 239 },
    high: { min: 240, max: Infinity }
  },
  triglycerides: {
    name: 'Triglicéridos',
    unit: 'mg/100ml',
    optimal: { min: 0, max: 149 },
    borderlineHigh: { min: 150, max: 199 },
    high: { min: 200, max: 499 },
    veryHigh: { min: 500, max: Infinity }
  },
  fastingGlucose: {
    name: 'Glucosa en ayuno',
    unit: 'mg/100ml',
    normal: { min: 75, max: 99 },
    impaired: { min: 100, max: 125 },
    diabetes: { min: 126, max: Infinity }
  }
};

// C: Clinical Signs
export const ClinicalSigns = [
  { 
    region: 'Cabello', 
    signs: ['Signo de bandera', 'Despigmentación', 'De fácil desprendimiento', 'Quebradizo'], 
    relatedDeficiency: ['Proteína', 'Cinc', 'Biotina', 'Cobre'] 
  },
  { 
    region: 'Piel', 
    signs: ['Dermatitis pelagrosa', 'Petequias', 'Xerosis', 'Palidez', 'Retraso de cicatrización'], 
    relatedDeficiency: ['Niacina', 'Vitamina C', 'Vitamina A', 'Hierro', 'Cinc'] 
  },
  { 
    region: 'Ojos', 
    signs: ['Manchas de Bitot', 'Ceguera nocturna', 'Conjuntivas pálidas', 'Xerosis'], 
    relatedDeficiency: ['Vitamina A', 'Hierro', 'Ácido fólico', 'Vitamina B12'] 
  },
  { 
    region: 'Boca / Encías', 
    signs: ['Glositis', 'Estomatitis angular', 'Encías sangrantes o hinchadas', 'Atrofia papilar'], 
    relatedDeficiency: ['Riboflavina', 'Niacina', 'Hierro', 'Vitamina C', 'Vitamina B12'] 
  },
  { 
    region: 'Uñas', 
    signs: ['Coiloniquia', 'Quebradizas'], 
    relatedDeficiency: ['Hierro', 'Proteína'] 
  }
];

// D: Dietary Evaluation
export const DietaryCharacteristics = [
  { characteristic: 'Completa', description: 'Que contenga todos los nutrimentos.' },
  { characteristic: 'Equilibrada', description: 'Que los nutrimentos guarden proporciones apropiadas entre sí.' },
  { characteristic: 'Inocua', description: 'Que su consumo no implique riesgos para la salud (libre de patógenos y toxinas).' },
  { characteristic: 'Suficiente', description: 'Que cubra las necesidades de todos los nutrimentos para un peso y desarrollo saludable.' },
  { characteristic: 'Variada', description: 'Que incluya diferentes alimentos de cada grupo en las comidas.' },
  { characteristic: 'Adecuada', description: 'Que sea acorde con los gustos y la cultura, y ajustada a recursos económicos.' }
];

export interface ABCDEvaluation {
  anthropometry: typeof BMICutoffs;
  biochemical: typeof BiochemicalMarkers;
  clinical: typeof ClinicalSigns;
  dietary: typeof DietaryCharacteristics;
}
