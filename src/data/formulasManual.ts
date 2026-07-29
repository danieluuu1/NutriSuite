export interface FormulaVariable {
  name: string;
  unit: string;
  description?: string;
}

export interface NutritionalFormula {
  id: string;
  name: string;
  category: 'Caloric' | 'Anthropometric' | 'BodyComposition';
  description: string;
  equation: string;
  variables: FormulaVariable[];
  source?: string;
}

export const formulasManual: NutritionalFormula[] = [
  {
    id: 'harris-benedict-1919',
    name: 'Harris-Benedict',
    category: 'Caloric',
    description: 'Cálculo del gasto energético en reposo (GER).',
    equation: `Varones: 66.473 + (13.752 * peso) + (5.003 * talla) - (6.775 * edad)\nMujeres: 655.096 + (9.563 * peso) + (1.850 * talla) - (4.676 * edad)`,
    variables: [
      { name: 'peso', unit: 'kg' },
      { name: 'talla', unit: 'cm' },
      { name: 'edad', unit: 'años' }
    ],
    source: 'Harris J.A., Benedict F.G., 1919'
  },
  {
    id: 'mifflin-st-jeor-1990',
    name: 'Mifflin-St Jeor',
    category: 'Caloric',
    description: 'Cálculo del gasto energético en reposo (GER).',
    equation: `Varones: (9.99 * peso) + (6.25 * talla) - (4.92 * edad) + 5\nMujeres: (9.99 * peso) + (6.25 * talla) - (4.92 * edad) - 161`,
    variables: [
      { name: 'peso', unit: 'kg' },
      { name: 'talla', unit: 'cm' },
      { name: 'edad', unit: 'años' }
    ],
    source: 'Mifflin M.D., St. Jeor S.T., 1990'
  },
  {
    id: 'imc-quetelet',
    name: 'Índice de Masa Corporal (IMC)',
    category: 'Anthropometric',
    description: 'Indicador para evaluar el peso en relación con la talla.',
    equation: 'peso / Math.pow(talla, 2)',
    variables: [
      { name: 'peso', unit: 'kg' },
      { name: 'talla', unit: 'm' }
    ],
    source: 'Quetelet, 1869'
  },
  {
    id: 'asc-mosteller-1987',
    name: 'Área de Superficie Corporal (Mosteller)',
    category: 'Anthropometric',
    description: 'Estimación del área de superficie corporal.',
    equation: 'Math.sqrt((talla * peso) / 3600)',
    variables: [
      { name: 'peso', unit: 'kg' },
      { name: 'talla', unit: 'cm' }
    ],
    source: 'Mosteller R.D., 1987'
  },
  {
    id: 'gct-deurenberg-1991',
    name: 'Porcentaje de Grasa Corporal Total (%GCT)',
    category: 'BodyComposition',
    description: 'Estimación del %GCT mediante IMC, edad y género.',
    equation: '(1.20 * imc) + (0.23 * edad) - (10.8 * genero) - 5.4',
    variables: [
      { name: 'imc', unit: 'kg/m2' },
      { name: 'edad', unit: 'años' },
      { name: 'genero', unit: 'adimensional', description: 'Varón = 1, Mujer = 0' }
    ],
    source: 'Deurenberg P. et al., 1991'
  },
  {
    id: 'mlg-general',
    name: 'Masa Libre de Grasa (MLG)',
    category: 'BodyComposition',
    description: 'Cálculo de masa magra a partir del %GCT y peso.',
    equation: 'peso - ((porcentaje_grasa * peso) / 100)',
    variables: [
      { name: 'peso', unit: 'kg' },
      { name: 'porcentaje_grasa', unit: '%' }
    ]
  },
  {
    id: 'ambr-heymsfield-1982',
    name: 'Área Muscular del Brazo (AMBr)',
    category: 'BodyComposition',
    description: 'Cálculo del área muscular del brazo.',
    equation: '(Math.pow(perimetro_brazo - (pliegue_triceps * Math.PI), 2) / (4 * Math.PI)) - correccion_genero',
    variables: [
      { name: 'perimetro_brazo', unit: 'cm' },
      { name: 'pliegue_triceps', unit: 'cm' },
      { name: 'correccion_genero', unit: 'cm2', description: 'Varones = 10, Mujeres = 6.5' }
    ],
    source: 'Heymsfield et al., 1982'
  },
  {
    id: 'who-percentiles',
    name: 'Percentiles y Puntaje Z de la OMS',
    category: 'Anthropometric',
    description: 'Tablas de referencia de crecimiento de la OMS (2006/2007) para peso, talla, IMC y perímetros.',
    equation: 'Cálculos basados en tablas de referencia L, M, S (valores estandarizados, no una única ecuación).',
    variables: [
      { name: 'edad', unit: 'meses/años' },
      { name: 'genero', unit: 'adimensional' },
      { name: 'medida', unit: 'variada' }
    ],
    source: 'World Health Organization, 2006, 2007'
  }
];
