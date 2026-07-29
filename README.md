<div align="center">

<img src="https://img.shields.io/badge/NutriSuite-v1.0-6366f1?style=for-the-badge&logo=react&logoColor=white" alt="NutriSuite" />

# 🥗 NutriSuite — Plataforma Integral de Nutrición Clínica & Nacional

**La herramienta todo-en-uno para nutricionistas, clínicos y epidemiólogos del Ecuador y Latinoamérica.**

[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-8.1-646CFF?style=flat-square&logo=vite)](https://vitejs.dev)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

</div>

---

## 📋 Tabla de Contenidos

- [¿Qué es NutriSuite?](#-qué-es-nutrisuite)
- [Módulos del Sistema](#-módulos-del-sistema)
- [Tecnologías utilizadas](#-tecnologías-utilizadas)
- [Base de Datos y Fuentes](#-base-de-datos-y-fuentes)
- [Guía de instalación y ejecución](#-guía-de-instalación-y-ejecución)
- [Estructura del proyecto](#-estructura-del-proyecto)
- [Capturas de pantalla](#-capturas-de-pantalla)

---

## 🎯 ¿Qué es NutriSuite?

**NutriSuite** es una plataforma web integral desarrollada para el uso clínico, epidemiológico y dietético en el contexto nacional ecuatoriano y latinoamericano. Concentra en una sola herramienta:

- Una **base nacional de suplementos nutricionales** (orales, enterales, clínicos y pediátricos)
- Un **escáner nutricional** con clasificación NOVA y sellos de advertencia
- **Calculadoras de requerimientos energéticos** con ecuaciones validadas internacionalmente
- Un módulo de **evaluación clínica ABCD** para valoración del estado nutricional
- Una **calculadora de soporte nutricional** (nutrición parenteral NPT y enteral)
- Un **Observatorio Nutricional Nacional** con datos epidemiológicos de Ecuador

---

## 🧩 Módulos del Sistema

### 1. 💊 Base Nacional de Suplementos
- Directorio de suplementos orales, enterales, clínicos y pediátricos
- Filtros por categoría, búsqueda por nombre o marca
- Vista detallada con composición por 100ml/g, usos clínicos indicados, sabores y presentaciones
- Marcadores de advertencia clínica

### 2. 📷 Escáner Nutricional (Clasificación NOVA)
- Búsqueda por código de barras EAN/UPC
- Tabla de información nutricional completa (por 100g/ml)
- **Clasificación NOVA** (Grupos 1 al 4) con explicación
- **Sellos de advertencia** (exceso de sodio, azúcares, grasas saturadas, trans)
- Lista completa de ingredientes

### 3. 📊 Calculadora de Requerimientos Energéticos
- Ecuación **Harris-Benedict** (1919)
- Ecuación **Mifflin-St Jeor** (1990)
- Ecuación **Schofield / OMS** (1985)
- Cálculo de **IMC** con clasificación OMS
- Factor de actividad física ajustable
- Distribución recomendada de macronutrientes

### 4. 🩺 Evaluación Clínica ABCD
- **A - Antropométrico**: IMC con puntos de corte OMS, perímetros
- **B - Bioquímico**: Albúmina, transferrina, prealbúmina, glucosa con rangos de referencia
- **C - Clínico**: Signos clínicos por región corporal asociados a deficiencias específicas
- **D - Dietético**: Características de la dieta saludable (COESO: Completa, Equilibrada, etc.)

### 5. 💉 Calculadora de Soporte Nutricional
- **Nutrición Parenteral (NPT)**: Cálculo de aminoácidos, dextrosa y lípidos por kg/día
- Indicadores: GIR (mg/kg/min), osmolaridad estimada, relación NI:N, volumen total
- **Alertas clínicas automáticas** (osmolaridad > 900 → acceso central, GIR > 5 → riesgo hiperglucemia)
- **Nutrición Enteral**: Cálculo de volumen y kcal según velocidad de infusión y horas

### 6. 🌎 Observatorio Nutricional Nacional
- Indicadores epidemiológicos nacionales (ENSANUT, MSP, UNICEF, Ecuador Crece Contigo)
- Desnutrición crónica infantil, anemia, sobrepeso/obesidad, lactancia materna
- Datos con desglose regional y tendencias históricas

---

## 🛠 Tecnologías utilizadas

| Tecnología | Versión | Uso |
|---|---|---|
| **React** | 19 | Framework UI principal |
| **TypeScript** | 5.8 | Tipado estático |
| **Vite** | 8.1 | Bundler y servidor de desarrollo |
| **Lucide React** | latest | Iconografía |
| **Dexie.js** | 4.x | Base de datos offline (IndexedDB) |
| **Recharts** | 2.x | Gráficas y visualizaciones |
| **CSS Custom Properties** | — | Diseño glassmorphism / dark mode |
| **Google Fonts (Outfit + Inter)** | — | Tipografía premium |

### Estilo de diseño
- 🌑 **Dark Mode** como tema principal
- 🪟 **Glassmorphism** para paneles y tarjetas
- ✨ **Micro-animaciones** y transiciones suaves
- 📱 **Diseño responsivo** para escritorio

---

## 📚 Base de Datos y Fuentes

Los datos clínicos, nutricionales y epidemiológicos integrados en NutriSuite provienen de:

| Fuente | Contenido |
|---|---|
| **Tablas Peruanas de Composición de Alimentos (INS-Perú)** | Composición química de alimentos comunes |
| **Tabla de Composición Química de Alimentos - Ecuador (USFQ/Bitácora Académica Vol. 11)** | Datos nutricionales nacionales |
| **El ABCD de la Evaluación del Estado Nutricional** | Criterios diagnósticos y marcadores bioquímicos |
| **Manual de Fórmulas y Tablas para la Intervención Nutriológica** | Ecuaciones: Harris-Benedict, Mifflin, Schofield, Deurenberg, Heymsfield |
| **Pediatric Nutrition in Practice, 2nd Edition** | Guías pediátricas, requerimientos y criterios de desnutrición |
| **ENSANUT Ecuador / MSP / UNICEF** | Indicadores epidemiológicos nacionales |
| **ESPEN / ASPEN / FELANPE** | Guías de nutrición clínica y soporte nutricional |
| **OMS / WHO** | Puntos de corte IMC, clasificación NOVA, percentiles |

---

## 🚀 Guía de instalación y ejecución

### Prerrequisitos

Antes de comenzar, asegúrate de tener instalado:

- **Node.js** `>= 18.x` → [Descargar Node.js](https://nodejs.org)
- **npm** `>= 9.x` (viene incluido con Node.js)
- **Git** → [Descargar Git](https://git-scm.com)

Puedes verificar tus versiones con:
```bash
node --version
npm --version
git --version
```

---

### Paso 1 — Clonar el repositorio

```bash
git clone https://github.com/danieluuu1/NutriSuite.git
```

### Paso 2 — Entrar a la carpeta del proyecto

```bash
cd NutriSuite
```

### Paso 3 — Instalar dependencias

```bash
npm install
```

> Este paso descarga todos los paquetes necesarios. Puede tardar 1-2 minutos la primera vez.

### Paso 4 — Ejecutar en modo desarrollo

```bash
npm run dev
```

### Paso 5 — Abrir en el navegador

Una vez ejecutado, abre tu navegador y ve a:

```
http://localhost:5173
```

¡Y listo! 🎉 Ya puedes explorar NutriSuite completo.

---

### Comandos disponibles

| Comando | Descripción |
|---|---|
| `npm run dev` | Inicia el servidor de desarrollo con hot-reload |
| `npm run build` | Genera la versión de producción en `/dist` |
| `npm run preview` | Previsualiza el build de producción localmente |

---

## 📁 Estructura del proyecto

```
NutriSuite/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── SupplementDatabase.tsx      # Módulo de suplementos
│   │   ├── BarcodeScanner.tsx          # Escáner NOVA
│   │   ├── FoodCompositionPlanner.tsx  # Calculadora de requerimientos
│   │   ├── ClinicalAssessmentPES.tsx   # Evaluación clínica ABCD
│   │   ├── EnteralParenteralCalculator.tsx  # NPT y enteral
│   │   └── NationalObservatory.tsx     # Observatorio epidemiológico
│   ├── data/
│   │   ├── abcdEvaluation.ts           # Datos evaluación ABCD (BMI, bioquímicos, signos)
│   │   ├── supplementsData.ts          # Base de suplementos nutricionales
│   │   ├── compositionTables.ts        # Tablas de composición LATAM
│   │   ├── peruvianTables.ts           # Tablas peruanas INS
│   │   ├── supplementBase.ts           # Base ecuatoriana (BA 2021)
│   │   ├── formulasManual.ts           # Ecuaciones nutriológicas
│   │   ├── pediatricNutrition.ts       # Datos pediátricos
│   │   ├── nationalObservatoryData.ts  # Indicadores ENSANUT/MSP
│   │   ├── clinicalGuidelines.ts       # Guías ESPEN/ASPEN/FELANPE
│   │   └── barcodeProducts.ts          # Base de productos con NOVA
│   ├── types/
│   │   └── index.ts                    # Interfaces TypeScript globales
│   ├── utils/
│   │   ├── caloricEquations.ts         # Lógica de ecuaciones energéticas
│   │   ├── parenteralEngine.ts         # Motor de cálculo parenteral
│   │   └── offlineStore.ts             # Almacenamiento local (Dexie/IndexedDB)
│   ├── App.tsx                         # Componente raíz + navegación
│   ├── index.css                       # Sistema de diseño global (dark + glassmorphism)
│   └── main.tsx                        # Punto de entrada
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## 👨‍⚕️ Público objetivo

- 🩺 **Nutricionistas clínicos** en hospitales y consultorios
- 🏥 **Equipos de soporte nutricional** (NPT / enteral)
- 📊 **Epidemiólogos y salubristas** del MSP y universidades
- 🎓 **Estudiantes de Nutrición y Dietética**
- 🔬 **Investigadores en ciencias de la salud**

---

## 📄 Licencia

Este proyecto está bajo la licencia **MIT**. Consulta el archivo [LICENSE](LICENSE) para más detalles.

---

<div align="center">

**Desarrollado con ❤️ para la nutrición clínica de Ecuador y Latinoamérica**

</div>
