export interface NutritionalInfo {
  energyKcal: number | null;
  proteinG: number | null;
  totalFatG: number | null;
  carbohydratesG: number | null;
  fiberG: number | null;
  saturatedFatG: number | null;
  monounsaturatedFatG: number | null;
  polyunsaturatedFatG: number | null;
  cholesterolMg: number | null;
  calciumMg: number | null;
  phosphorusMg: number | null;
  ironMg: number | null;
  potassiumMg: number | null;
  sodiumMg: number | null;
  zincMg: number | null;
  vitaminCMg: number | null;
  vitaminAMcg: number | null;
  folatesMcg: number | null;
  vitaminB12Mcg: number | null;
}

export interface FoodItemNational {
  sourceId: string;
  name: string;
  englishName: string;
  category: string;
  nutritionalInfo: NutritionalInfo;
}

export const foodDatabaseEcuador: FoodItemNational[] = [
  {
    sourceId: "1",
    name: "Amaranto, grano seco",
    englishName: "Amaranth, grain, dry, uncooked",
    category: "Cereales, tubérculos y plátanos",
    nutritionalInfo: {
      energyKcal: 381.07,
      proteinG: 14.45,
      totalFatG: 6.51,
      carbohydratesG: 66.17,
      fiberG: 9.30,
      saturatedFatG: 1.66,
      monounsaturatedFatG: 1.43,
      polyunsaturatedFatG: 2.89,
      cholesterolMg: 0.00,
      calciumMg: 153.00,
      phosphorusMg: 455.00,
      ironMg: 7.59,
      potassiumMg: 366.00,
      sodiumMg: 21.00,
      zincMg: 3.18,
      vitaminCMg: 4.00,
      vitaminAMcg: 0.00,
      folatesMcg: 49.00,
      vitaminB12Mcg: 0.00
    }
  },
  {
    sourceId: "2",
    name: "Arroz blanco grano largo, cocido",
    englishName: "Rice, white, long-grain, unenriched, cooked, with salt",
    category: "Cereales, tubérculos y plátanos",
    nutritionalInfo: {
      energyKcal: 125.96,
      proteinG: 2.69,
      totalFatG: 0.28,
      carbohydratesG: 28.17,
      fiberG: 0.40,
      saturatedFatG: 0.08,
      monounsaturatedFatG: 0.09,
      polyunsaturatedFatG: 0.08,
      cholesterolMg: 0.00,
      calciumMg: 10.00,
      phosphorusMg: 43.00,
      ironMg: 0.20,
      potassiumMg: 35.00,
      sodiumMg: 382.00,
      zincMg: 0.49,
      vitaminCMg: 0.00,
      vitaminAMcg: 0.00,
      folatesMcg: 3.00,
      vitaminB12Mcg: 0.00
    }
  }
];
