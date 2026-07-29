import type { GuidelinesResource } from '../types';

export const CLINICAL_GUIDELINES: GuidelinesResource[] = [
  {
    id: 'gui-001',
    title: 'Guía ESPEN: Nutrición Clínica en Pacientes con Enfermedad Renal Aguda y Crónica (2021)',
    organization: 'ESPEN',
    year: 2021,
    topic: 'Enfermedad Renal / Hepática',
    summary: 'Recomendaciones basadas en evidencia para el aporte proteico (0.55-0.6 g/kg en predialisis vs 1.0-1.2 g/kg en diálisis) y manejo de electrólitos.',
    link: 'https://www.espen.org/guidelines-home/espen-guidelines',
    category: 'Enfermedad Renal / Hepática'
  },
  {
    id: 'gui-002',
    title: 'ASPEN Guidelines for the Provision and Assessment of Nutrition Support Therapy in the Adult Critically Ill Patient',
    organization: 'ASPEN',
    year: 2022,
    topic: 'Nutrición Enteral/Parenteral',
    summary: 'Directrices clínicas para el inicio temprano de nutrición enteral dentro de las 24-48h en UCI, metas calórico-proteicas (1.2-2.0 g/kg) y monitoreo del síndrome de realimentación.',
    link: 'https://www.nutritioncare.org/Guidelines_and_Clinical_Resources/Clinical_Guidelines/',
    category: 'Nutrición Enteral/Parenteral'
  },
  {
    id: 'gui-003',
    title: 'Estrategia Nacional Ecuador Crece Sin Desnutrición Infantil - Normativa Técnica MSP',
    organization: 'MSP Ecuador',
    year: 2023,
    topic: 'Pediatría / DCI',
    summary: 'Protocolo de actuación para la prevención y control de la desnutrición crónica infantil en menores de 2 años en Ecuador, suplementación con micronutrientes y control de crecimiento.',
    link: 'https://www.salud.gob.ec/',
    category: 'Pediatría / DCI'
  },
  {
    id: 'gui-004',
    title: 'FELANPE: Consenso Latinoamericano de Nutrición Parenteral Hospitalaria y Manejo del Paciente Quirúrgico',
    organization: 'FELANPE',
    year: 2020,
    topic: 'Nutrición Enteral/Parenteral',
    summary: 'Directrices específicas adaptadas al contexto hospitalario latinoamericano para la prescripción de fórmulas trirrecámara NPT y prevención de bacteriemias asociadas a catéter.',
    link: 'http://www.felanpe.org/',
    category: 'Nutrición Enteral/Parenteral'
  },
  {
    id: 'gui-005',
    title: 'ESPEN Guidelines on Nutrition in Cancer Patients',
    organization: 'ESPEN',
    year: 2021,
    topic: 'Oncología',
    summary: 'Manejo de sarcopenia oncológica, suplementación con Omega-3 (EPA), ejercicio de resistencia y soporte nutricional enteral/parenteral durante quimioterapia y radioterapia.',
    link: 'https://www.espen.org/',
    category: 'Oncología'
  },
  {
    id: 'gui-006',
    title: 'OMS: Guía de Valoración Nutricional y Tamizaje en Adultos Mayores (ICOPE / MNA)',
    organization: 'OMS',
    year: 2020,
    topic: 'Desnutrición Hospitalaria',
    summary: 'Herramientas de tamizaje MNA (Mini Nutritional Assessment) para identificación temprana de fragilidad y sarcopenia en la atención primaria y hospitalaria.',
    link: 'https://www.who.int/publications',
    category: 'Desnutrición Hospitalaria'
  }
];
