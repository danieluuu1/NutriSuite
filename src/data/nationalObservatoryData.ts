import type { ObservatoryMetric } from '../types';

export const NATIONAL_OBSERVATORY_DATA: ObservatoryMetric[] = [
  {
    indicator: 'Desnutrición Crónica Infantil (DCI) en < 2 años',
    nationalValue: 20.1,
    unit: '% de niños menores de 24 meses',
    target2030: 10.0,
    source: 'Encuesta Nacional de Desnutrición Infantil (ENDI / Ecuador Crece Contigo)',
    description: 'Prevalencia de retardo en la talla para la edad en niños menores de 2 años en el territorio nacional.',
    regionalBreakdown: [
      { region: 'Sierra Central (Chimborazo, Bolívar, Cotopaxi)', rate: 33.4 },
      { region: 'Amazonía (Morona Santiago, Pastaza)', rate: 28.2 },
      { region: 'Costa Urbana (Guayas, Manabí)', rate: 18.5 },
      { region: 'Sierra Urbana (Pichincha, Azuay)', rate: 15.1 },
      { region: 'Galápagos', rate: 12.0 }
    ],
    historicalTrend: [
      { year: 2018, val: 27.2 },
      { year: 2020, val: 25.5 },
      { year: 2022, val: 23.1 },
      { year: 2024, val: 20.1 }
    ]
  },
  {
    indicator: 'Prevalencia de Anemia por Deficiencia de Hierro (< 5 años)',
    nationalValue: 38.4,
    unit: '% de niños menores de 5 años',
    target2030: 15.0,
    source: 'INSPI / MSP - Vigilancia Epidemiológica Nutricional',
    description: 'Concentración de hemoglobina < 11.0 g/dL ajustada por altitud en lactantes y preescolares.',
    regionalBreakdown: [
      { region: 'Amazonía', rate: 46.2 },
      { region: 'Costa Rural', rate: 42.1 },
      { region: 'Sierra Rural', rate: 39.5 },
      { region: 'Zonas Urbanas', rate: 31.0 }
    ],
    historicalTrend: [
      { year: 2018, val: 43.5 },
      { year: 2020, val: 41.8 },
      { year: 2022, val: 40.0 },
      { year: 2024, val: 38.4 }
    ]
  },
  {
    indicator: 'Exceso de Peso (Sobrepeso / Obesidad en Adultos 19-59 años)',
    nationalValue: 63.6,
    unit: '% de la población adulta',
    target2030: 50.0,
    source: 'INEC / ENSANUT Ecuador & MINSA Perú Report',
    description: 'Índice de Masa Corporal (IMC) ≥ 25 kg/m² en población adulta.',
    regionalBreakdown: [
      { region: 'Costa Urbana (Guayaquil, Manta, Machala)', rate: 68.2 },
      { region: 'Sierra Urbana (Quito, Cuenca)', rate: 62.5 },
      { region: 'Amazonía Urbana', rate: 58.0 },
      { region: 'Zonas Rurales', rate: 52.4 }
    ],
    historicalTrend: [
      { year: 2018, val: 56.1 },
      { year: 2020, val: 59.3 },
      { year: 2022, val: 61.8 },
      { year: 2024, val: 63.6 }
    ]
  },
  {
    indicator: 'Lactancia Materna Exclusiva (Primeros 6 meses)',
    nationalValue: 52.7,
    unit: '% de lactantes menores de 6 meses',
    target2030: 70.0,
    source: 'MSP / UNICEF Ecuador',
    description: 'Porcentaje de lactantes alimentados exclusivamente con leche materna durante los primeros 6 meses de vida.',
    regionalBreakdown: [
      { region: 'Sierra Rural', rate: 64.1 },
      { region: 'Amazonía', rate: 61.3 },
      { region: 'Costa Rural', rate: 49.5 },
      { region: 'Zonas Urbanas', rate: 43.8 }
    ],
    historicalTrend: [
      { year: 2018, val: 43.8 },
      { year: 2020, val: 47.0 },
      { year: 2022, val: 50.2 },
      { year: 2024, val: 52.7 }
    ]
  }
];
