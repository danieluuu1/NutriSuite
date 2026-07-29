export interface FoodItem {
  code: string;
  name: string;
  energyKcal: number | null;
  energyKj: number | null;
  waterG: number | null;
  proteinG: number | null;
  fatTotalG: number | null;
  carbohydrateTotalG: number | null;
  carbohydrateAvailableG: number | null;
  fiberG: number | null;
}

export const peruvianFoods: FoodItem[] = [
  { code: 'A 3', name: 'Arroz blanco corriente', energyKcal: 358, energyKj: 1500, waterG: 13.4, proteinG: 7.8, fatTotalG: 0.7, carbohydrateTotalG: 77.6, carbohydrateAvailableG: null, fiberG: null },
  { code: 'A 5', name: 'Avena envasada', energyKcal: 380, energyKj: 1592, waterG: 6.1, proteinG: 13.7, fatTotalG: 4.7, carbohydrateTotalG: 71.3, carbohydrateAvailableG: null, fiberG: null },
  { code: 'A 34', name: 'Maíz, grano fresco (choclo)', energyKcal: 104, energyKj: 437, waterG: 67.3, proteinG: 3.3, fatTotalG: 0.8, carbohydrateTotalG: 27.8, carbohydrateAvailableG: 25.1, fiberG: 2.7 },
  { code: 'A 54', name: 'Quinua', energyKcal: 351, energyKj: 1470, waterG: 11.5, proteinG: 13.6, fatTotalG: 5.8, carbohydrateTotalG: 66.6, carbohydrateAvailableG: 60.7, fiberG: 5.9 },
  { code: 'A 63', name: 'Trigo, harina fortificada con hierro de', energyKcal: 362, energyKj: 1517, waterG: 10.8, proteinG: 10.5, fatTotalG: 2.0, carbohydrateTotalG: 76.3, carbohydrateAvailableG: 73.6, fiberG: 2.7 },
  { code: 'B 26', name: 'Cebolla blanca', energyKcal: 24, energyKj: 102, waterG: 91.2, proteinG: 0.9, fatTotalG: 0.1, carbohydrateTotalG: 7.4, carbohydrateAvailableG: 6.0, fiberG: 1.4 },
  { code: 'B 79', name: 'Tomate', energyKcal: 15, energyKj: 61, waterG: 94.2, proteinG: 0.8, fatTotalG: 0.2, carbohydrateTotalG: 4.3, carbohydrateAvailableG: 3.1, fiberG: 1.2 },
  { code: 'B 85', name: 'Zanahoria', energyKcal: 19, energyKj: 78, waterG: 90.2, proteinG: 1.0, fatTotalG: 0.3, carbohydrateTotalG: 7.6, carbohydrateAvailableG: 3.6, fiberG: 4.1 },
  { code: 'C 12', name: 'Chirimoya', energyKcal: 72, energyKj: 302, waterG: 75.4, proteinG: 1.9, fatTotalG: 0.3, carbohydrateTotalG: 21.6, carbohydrateAvailableG: 17.7, fiberG: 4.0 },
  { code: 'C 18', name: 'Fresa', energyKcal: 34, energyKj: 142, waterG: 89.1, proteinG: 0.7, fatTotalG: 0.8, carbohydrateTotalG: 8.9, carbohydrateAvailableG: 6.9, fiberG: 2.0 },
  { code: 'C 34', name: 'Limón, jugo de', energyKcal: 28, energyKj: 119, waterG: 89.3, proteinG: 0.5, fatTotalG: 0.2, carbohydrateTotalG: 9.7, carbohydrateAvailableG: 9.3, fiberG: 0.4 },
  { code: 'C 48', name: 'Naranja', energyKcal: 31, energyKj: 131, waterG: 88.5, proteinG: 0.6, fatTotalG: 0.2, carbohydrateTotalG: 10.1, carbohydrateAvailableG: 7.7, fiberG: 2.4 },
  { code: 'C 55', name: 'Palta', energyKcal: 130, energyKj: 546, waterG: 79.2, proteinG: 1.7, fatTotalG: 12.5, carbohydrateTotalG: 5.6, carbohydrateAvailableG: null, fiberG: null },
  { code: 'C 59', name: 'Papaya', energyKcal: 25, energyKj: 106, waterG: 90.8, proteinG: 0.4, fatTotalG: 0.1, carbohydrateTotalG: 8.2, carbohydrateAvailableG: 6.4, fiberG: 1.8 },
  { code: 'C 71', name: 'Plátano de seda', energyKcal: 74, energyKj: 309, waterG: 76.2, proteinG: 1.5, fatTotalG: 0.3, carbohydrateTotalG: 21.0, carbohydrateAvailableG: 18.4, fiberG: 2.6 },
  { code: 'D 4', name: 'Aceite vegetal de girasol', energyKcal: 884, energyKj: 3699, waterG: 0.0, proteinG: 0.0, fatTotalG: 100.0, carbohydrateTotalG: 0.0, carbohydrateAvailableG: 0.0, fiberG: 0.0 },
  { code: 'D 9', name: 'Aceite vegetal de soya', energyKcal: 884, energyKj: 3699, waterG: 0.0, proteinG: 0.0, fatTotalG: 100.0, carbohydrateTotalG: 0.0, carbohydrateAvailableG: 0.0, fiberG: 0.0 },
  { code: 'E 27', name: 'Pescado bonito', energyKcal: 138, energyKj: 577, waterG: 70.6, proteinG: 23.4, fatTotalG: 4.2, carbohydrateTotalG: null, carbohydrateAvailableG: null, fiberG: null },
  { code: 'E 50', name: 'Pescado jurel, fresco', energyKcal: 120, energyKj: 503, waterG: 75.0, proteinG: 19.7, fatTotalG: 4.0, carbohydrateTotalG: null, carbohydrateAvailableG: null, fiberG: null },
  { code: 'F 13', name: 'Cerdo, carne sin hueso', energyKcal: 198, energyKj: 828, waterG: 69.2, proteinG: 14.4, fatTotalG: 15.1, carbohydrateTotalG: 0.1, carbohydrateAvailableG: 0.1, fiberG: 0.0 },
  { code: 'F 20', name: 'Gallina, pechuga de (sin piel)', energyKcal: 108, energyKj: 452, waterG: 73.2, proteinG: 19.2, fatTotalG: 2.9, carbohydrateTotalG: 0.0, carbohydrateAvailableG: 0.0, fiberG: 0.0 },
  { code: 'F 26', name: 'Pollo, carne pulpa', energyKcal: 119, energyKj: 498, waterG: 74.5, proteinG: 21.4, fatTotalG: 3.1, carbohydrateTotalG: 0.0, carbohydrateAvailableG: 0.0, fiberG: 0.0 },
  { code: 'F 35', name: 'Res, carne pulpa de', energyKcal: 105, energyKj: 439, waterG: 75.9, proteinG: 21.3, fatTotalG: 1.6, carbohydrateTotalG: 0.0, carbohydrateAvailableG: 0.0, fiberG: 0.0 },
  { code: 'G 11', name: 'Leche fresca de vaca', energyKcal: 63, energyKj: 264, waterG: 87.8, proteinG: 3.1, fatTotalG: 3.5, carbohydrateTotalG: 4.9, carbohydrateAvailableG: 4.9, fiberG: 0.0 },
  { code: 'G 14', name: 'Queso fresco de vaca', energyKcal: 264, energyKj: 1105, waterG: 55.0, proteinG: 17.5, fatTotalG: 20.1, carbohydrateTotalG: 3.3, carbohydrateAvailableG: 3.3, fiberG: 0.0 },
  { code: 'G 20', name: 'Yogurt natural de leche descremada', energyKcal: 56, energyKj: 234, waterG: 85.2, proteinG: 5.7, fatTotalG: 0.2, carbohydrateTotalG: 7.7, carbohydrateAvailableG: 7.7, fiberG: 0.0 },
  { code: 'J 4', name: 'Huevo de gallina entero, crudo', energyKcal: 156, energyKj: 652, waterG: 72.2, proteinG: 12.7, fatTotalG: 11.1, carbohydrateTotalG: null, carbohydrateAvailableG: null, fiberG: null },
  { code: 'K 1', name: 'Azúcar granulada o refinada', energyKcal: 384, energyKj: 1619, waterG: 0.6, proteinG: 0.0, fatTotalG: 0.0, carbohydrateTotalG: 99.2, carbohydrateAvailableG: 99.2, fiberG: 0.0 },
  { code: 'K 4', name: 'Miel de abeja', energyKcal: 330, energyKj: 1381, waterG: 14.1, proteinG: 0.0, fatTotalG: 0.0, carbohydrateTotalG: 85.6, carbohydrateAvailableG: 85.4, fiberG: 0.2 },
  { code: 'U 3', name: 'Camote amarillo sin cáscara', energyKcal: 95, energyKj: 399, waterG: 73.5, proteinG: 2.0, fatTotalG: 0.0, carbohydrateTotalG: 23.4, carbohydrateAvailableG: 20.5, fiberG: 2.9 },
  { code: 'U 19', name: 'Papa blanca', energyKcal: 87, energyKj: 363, waterG: 74.5, proteinG: 2.1, fatTotalG: 0.1, carbohydrateTotalG: 22.3, carbohydrateAvailableG: 19.9, fiberG: 2.4 },
  { code: 'U 36', name: 'Yuca blanca fresca sin cáscara', energyKcal: 115, energyKj: 480, waterG: 65.8, proteinG: 0.7, fatTotalG: 0.5, carbohydrateTotalG: 31.8, carbohydrateAvailableG: 28.3, fiberG: 3.5 },
];
