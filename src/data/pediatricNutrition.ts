// Pediatric Nutrition Data, Tables, and Guidelines
// Extracted from 'Pediatric Nutrition in Practice, 2nd Edition'

export const MalnutritionCriteria = {
  obese: { heightForAge: null, weightForHeight: '>120%', BMI: '>30' },
  overweight: { heightForAge: null, weightForHeight: '110-120%', BMI: '>25' },
  normal: { heightForAge: '90-100%', weightForHeight: '90-100%', BMI: null },
  mildMalnutrition: { heightForAge: '90-95%', weightForHeight: '80-90%', BMI: null },
  moderateMalnutrition: { heightForAge: '85-90%', weightForHeight: '70-80%', BMI: null },
  severeMalnutrition: { heightForAge: '<85%', weightForHeight: '<70%', BMI: null }
};

export const InfantEnergyRequirements = [
  { ageMonths: '0-3', equation: '89 * weight(kg) - 100 + 175' },
  { ageMonths: '3-6', equation: '89 * weight(kg) - 100 + 56' },
  { ageMonths: '6-12', equation: '89 * weight(kg) - 100 + 22' },
  { ageMonths: '12-24', equation: '89 * weight(kg) - 100 + 20' }
];

export const ProteinRequirements = [
  { age: '7-12 months', EAR: 1.0, RDA: 1.2, unit: 'g protein/kg body weight per day' },
  { age: '1-3 years', EAR: 0.87, RDA: 1.05, unit: 'g protein/kg body weight per day' },
  { age: '4-8 years', EAR: 0.76, RDA: 0.95, unit: 'g protein/kg body weight per day' },
  { age: '9-13 years', EAR: 0.76, RDA: 0.95, unit: 'g protein/kg body weight per day' },
  { age: '14-18 years (boys)', EAR: 0.73, RDA: 0.85, unit: 'g protein/kg body weight per day' },
  { age: '14-18 years (girls)', EAR: 0.71, RDA: 0.85, unit: 'g protein/kg body weight per day' }
];

export const FatSupplyGuidelinesOver2Years = {
  totalDietaryFatIntake: '25-35% of energy, depending on activity',
  saturatedFattyAcids: '<8% of energy (mainly C12, C14 and C16)',
  PUFA: '5-15% of energy',
  n6PUFA: '4-11% of energy',
  n3PUFA: '<3% of energy',
  n6ToN3Ratio: '5:1 to 10:1',
  cholesterol: '<300 mg/day'
};

export const GeneralGuidelines = [
  "Growth monitoring is an important tool for assessing the health and well-being of children.",
  "Regular measurements of weight and length/height as well as plotting on growth charts, including weight-for-height or BMI, are important.",
  "Breast milk is best for optimal growth and development of a baby; breast milk substitutes are an alternative where breast milk is not available.",
  "Infants should preferably be exclusively breastfed for about 6 months and should continually be breastfed up to the age of 12 months or beyond.",
  "Complementary foods are required during the second part of the first year of life for both nutritional and developmental reasons.",
  "Complementary foods should not be introduced before 17 weeks of age, but all infants should start complementary foods by 26 weeks of age.",
  "Nutrition therapy should focus on interventions to ensure normal growth and development, promote lifelong healthy eating habits and optimize glycemic control."
];
