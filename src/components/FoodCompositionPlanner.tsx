import React, { useState } from 'react';
import { Calculator, User, Activity, Flame, ShieldAlert, Sparkles, ChevronDown, Check, Info } from 'lucide-react';
import {
  calculateEnergyRequirements,
  calculateCorrectedWeightForAmputation,
  OSTERKAMP_AMPUTATION_LIMBS,
  CATABOLIC_STRESS_CONDITIONS,
} from '../utils/caloricEquations';
import type { CaloricResult } from '../utils/caloricEquations';

const MICRONUTRIENTS_DATA = [
  { name: 'Hierro', key: 'iron', unit: 'mg', normalVal: '18 mg', veganPriority: 1, renalPriority: 5, defaultPriority: 3 },
  { name: 'Calcio', key: 'calcium', unit: 'mg', normalVal: '1000 mg', veganPriority: 2, renalPriority: 4, defaultPriority: 4 },
  { name: 'Vitamina B12', key: 'b12', unit: 'mcg', normalVal: '2.4 mcg', veganPriority: 3, renalPriority: 6, defaultPriority: 5 },
  { name: 'Cinc', key: 'zinc', unit: 'mg', normalVal: '11 mg', veganPriority: 4, renalPriority: 7, defaultPriority: 6 },
  { name: 'Potasio', key: 'potassium', unit: 'mg', normalVal: '3500 mg', veganPriority: 6, renalPriority: 1, defaultPriority: 1 },
  { name: 'Fósforo', key: 'phosphorus', unit: 'mg', normalVal: '700 mg', veganPriority: 7, renalPriority: 2, defaultPriority: 2 },
  { name: 'Sodio', key: 'sodium', unit: 'mg', normalVal: '2000 mg', veganPriority: 8, renalPriority: 3, defaultPriority: 7 },
  { name: 'Vitamina C', key: 'vitC', unit: 'mg', normalVal: '90 mg', veganPriority: 5, renalPriority: 8, defaultPriority: 8 },
];

export default function FoodCompositionPlanner() {
  const [form, setForm] = useState({
    gender: 'M' as 'M' | 'F',
    weight: '70',
    height: '170',
    age: '35',
    bodyFatPercent: '20', // Para Katch-McArdle
    activityFactor: 1.55,
    stressConditionId: 'none', // Factor de Estrés Catabólico
    customStressFactor: 1.0,
    formula: 'mifflin' as 'mifflin' | 'harris-benedict' | 'schofield' | 'katch-mcardle' | 'fao-oms',
    dietType: 'Omnívora' as 'Omnívora' | 'Vegetariana' | 'Vegana' | 'Renal' | 'Diabética',
    selectedAmputations: [] as string[],
  });

  const [result, setResult] = useState<CaloricResult | null>(null);
  const [showAdvancedMicros, setShowAdvancedMicros] = useState(false);
  const [showAmputationSelector, setShowAmputationSelector] = useState(false);

  const currentStressCondition = CATABOLIC_STRESS_CONDITIONS.find(c => c.id === form.stressConditionId) || CATABOLIC_STRESS_CONDITIONS[0];

  const handleToggleAmputation = (limbId: string) => {
    setForm(prev => {
      const exists = prev.selectedAmputations.includes(limbId);
      return {
        ...prev,
        selectedAmputations: exists
          ? prev.selectedAmputations.filter(id => id !== limbId)
          : [...prev.selectedAmputations, limbId],
      };
    });
  };

  const handleCalculate = () => {
    const w = parseFloat(form.weight);
    const h = parseFloat(form.height);
    const a = parseInt(form.age);
    if (!w || !h || !a) return;

    const stressFactor = form.stressConditionId === 'custom'
      ? form.customStressFactor
      : currentStressCondition.recommendedFactor;

    const res = calculateEnergyRequirements({
      gender: form.gender,
      weightKg: w,
      heightCm: h,
      ageYears: a,
      bodyFatPercent: parseFloat(form.bodyFatPercent) || undefined,
      activityFactor: form.activityFactor,
      stressFactor,
      formula: form.formula,
      amputations: form.selectedAmputations,
    });

    setResult(res);
  };

  // Reordenar dinámicamente los micronutrientes según el perfil dietético o patológico
  const getSortedMicronutrients = () => {
    return [...MICRONUTRIENTS_DATA].sort((a, b) => {
      if (form.dietType === 'Vegana' || form.dietType === 'Vegetariana') {
        return a.veganPriority - b.veganPriority;
      }
      if (form.dietType === 'Renal') {
        return a.renalPriority - b.renalPriority;
      }
      return a.defaultPriority - b.defaultPriority;
    });
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

      {/* Header */}
      <div className="glass-panel" style={{ padding: '2rem' }}>
        <h2 style={{ fontSize: '1.75rem', marginBottom: '0.35rem' }} className="text-gradient">
          Algoritmos metabólicos & Gasto Energético V3
        </h2>
        <p style={{ color: 'var(--text-secondary)' }}>
          Cálculo con Mifflin-St Jeor, Harris-Benedict, Schofield, Katch-McArdle (LBM), recálculo de peso para amputados y Factor de Estrés Catabólico (Injuria).
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '400px 1fr', gap: '1.5rem', alignItems: 'flex-start' }}>

        {/* Left Form Panel */}
        <div className="glass-panel" style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
            <User size={18} /> Perfil Metabólico del Paciente
          </h3>

          {/* Gender */}
          <div>
            <label style={labelStyle}>Sexo Biológico</label>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              {[
                { v: 'M', l: 'Masculino' },
                { v: 'F', l: 'Femenino' },
              ].map(g => (
                <button
                  key={g.v}
                  onClick={() => setForm(f => ({ ...f, gender: g.v as 'M' | 'F' }))}
                  style={{
                    flex: 1, padding: '0.5rem', borderRadius: 'var(--radius-md)', cursor: 'pointer',
                    border: `1px solid ${form.gender === g.v ? 'var(--accent-primary)' : 'var(--glass-border)'}`,
                    background: form.gender === g.v ? 'rgba(99,102,241,0.15)' : 'transparent',
                    color: form.gender === g.v ? 'var(--accent-primary)' : 'var(--text-secondary)',
                    fontWeight: 600, fontSize: '0.85rem',
                  }}
                >
                  {g.l}
                </button>
              ))}
            </div>
          </div>

          {/* Age, Weight, Height */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.5rem' }}>
            <div>
              <label style={labelStyle}>Edad (años)</label>
              <input className="input-glass" type="number" value={form.age} onChange={e => setForm(f => ({ ...f, age: e.target.value }))} />
            </div>
            <div>
              <label style={labelStyle}>Peso (kg)</label>
              <input className="input-glass" type="number" value={form.weight} onChange={e => setForm(f => ({ ...f, weight: e.target.value }))} />
            </div>
            <div>
              <label style={labelStyle}>Talla (cm)</label>
              <input className="input-glass" type="number" value={form.height} onChange={e => setForm(f => ({ ...f, height: e.target.value }))} />
            </div>
          </div>

          {/* Formula selection */}
          <div>
            <label style={labelStyle}>Algoritmo Predictivo Basal</label>
            <select
              className="input-glass"
              value={form.formula}
              onChange={e => setForm(f => ({ ...f, formula: e.target.value as any }))}
            >
              <option value="mifflin">Mifflin-St Jeor (Estándar adultos sanos)</option>
              <option value="harris-benedict">Harris-Benedict (Uso académico)</option>
              <option value="schofield">Schofield (Alternativa OMS)</option>
              <option value="katch-mcardle">Katch-McArdle (Basado en Masa Magra LBM)</option>
              <option value="fao-oms">FAO / OMS 2004</option>
            </select>
          </div>

          {/* Body Fat % if Katch-McArdle */}
          {form.formula === 'katch-mcardle' && (
            <div style={{ padding: '0.75rem', borderRadius: 'var(--radius-md)', background: 'rgba(99,102,241,0.08)', border: '1px solid rgba(99,102,241,0.3)' }}>
              <label style={labelStyle}>% Grasa Corporal (% Fat)</label>
              <input className="input-glass" type="number" placeholder="ej. 20" value={form.bodyFatPercent} onChange={e => setForm(f => ({ ...f, bodyFatPercent: e.target.value }))} />
              <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', marginTop: '0.35rem' }}>
                Katch-McArdle calcula el GER en base a la Masa Libre de Grasa (LBM).
              </p>
            </div>
          )}

          {/* Catabolic Stress Factor (Injuria) */}
          <div>
            <label style={labelStyle}>Estrés Catabólico (Factor de Injuria)</label>
            <select
              className="input-glass"
              value={form.stressConditionId}
              onChange={e => setForm(f => ({ ...f, stressConditionId: e.target.value }))}
            >
              {CATABOLIC_STRESS_CONDITIONS.map(sc => (
                <option key={sc.id} value={sc.id}>
                  {sc.name} (FE: {sc.recommendedFactor})
                </option>
              ))}
            </select>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', marginTop: '0.35rem' }}>
              {currentStressCondition.description}
            </p>
          </div>

          {/* Amputation Section Toggle */}
          <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '1rem' }}>
            <button
              className="btn-secondary"
              style={{ width: '100%', fontSize: '0.85rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
              onClick={() => setShowAmputationSelector(!showAmputationSelector)}
            >
              <span>🦿 Amputación de Miembros (Osterkamp)</span>
              <span style={{ fontSize: '0.75rem', color: form.selectedAmputations.length > 0 ? 'var(--accent-secondary)' : 'var(--text-muted)' }}>
                {form.selectedAmputations.length > 0 ? `${form.selectedAmputations.length} seleccionados` : 'Ninguno'}
              </span>
            </button>

            {showAmputationSelector && (
              <div style={{ marginTop: '0.75rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', background: 'rgba(0,0,0,0.2)', padding: '0.75rem', borderRadius: 'var(--radius-md)' }}>
                {OSTERKAMP_AMPUTATION_LIMBS.map(limb => {
                  const selected = form.selectedAmputations.includes(limb.id);
                  return (
                    <label key={limb.id} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', color: 'var(--text-secondary)', cursor: 'pointer' }}>
                      <input
                        type="checkbox"
                        checked={selected}
                        onChange={() => handleToggleAmputation(limb.id)}
                      />
                      <span>{limb.name}</span>
                    </label>
                  );
                })}
              </div>
            )}
          </div>

          {/* Diet Type */}
          <div>
            <label style={labelStyle}>Tipo de Dieta / Perfil Paciente</label>
            <select className="input-glass" value={form.dietType} onChange={e => setForm(f => ({ ...f, dietType: e.target.value as any }))}>
              <option value="Omnívora">Dieta Omnívora Estándar</option>
              <option value="Vegetariana">Dieta Vegetariana</option>
              <option value="Vegana">Dieta Vegana (Priorizar Fe, Ca, B12)</option>
              <option value="Renal">Enfermedad Renal (Priorizar K, P, Na)</option>
              <option value="Diabética">Diabetes Mellitus</option>
            </select>
          </div>

          <button className="btn-primary" onClick={handleCalculate} style={{ marginTop: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
            <Calculator size={18} /> Ejecutar Algoritmo Clínico
          </button>
        </div>

        {/* Right Results Panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {!result && (
            <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center' }}>
              <Flame size={48} color="var(--text-muted)" style={{ marginBottom: '1rem' }} />
              <p style={{ color: 'var(--text-muted)' }}>Configura las variables del paciente y presiona <strong>Ejecutar Algoritmo Clínico</strong>.</p>
            </div>
          )}

          {result && (
            <>
              {/* Corrected Weight Card if amputated */}
              {result.totalAmputationPercentage > 0 && (
                <div className="glass-panel" style={{ padding: '1.25rem', borderColor: 'rgba(236,72,153,0.4)', background: 'rgba(236,72,153,0.08)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <h4 style={{ color: 'var(--accent-secondary)', fontSize: '1rem' }}>Peso Corregido por Amputación (Osterkamp)</h4>
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>Pérdida corporal total: {result.totalAmputationPercentage}%</p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--accent-secondary)', fontFamily: 'var(--font-heading)' }}>
                        {result.correctedWeightKg} <span style={{ fontSize: '0.9rem' }}>kg</span>
                      </div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Peso actual ingresado: {form.weight} kg</div>
                    </div>
                  </div>
                </div>
              )}

              {/* Main TEE & BMR Cards */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
                <div className="glass-card" style={{ padding: '1.25rem' }}>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>GER Basal ({form.formula.toUpperCase()})</div>
                  <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--accent-primary)', fontFamily: 'var(--font-heading)', marginTop: '0.25rem' }}>
                    {result.bmr} <span style={{ fontSize: '0.85rem' }}>kcal/día</span>
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>Sin factores</div>
                </div>

                <div className="glass-card" style={{ padding: '1.25rem' }}>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>GER + Estrés Catabólico (×{currentStressCondition.recommendedFactor})</div>
                  <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--accent-warning)', fontFamily: 'var(--font-heading)', marginTop: '0.25rem' }}>
                    {result.stressAdjustedBmr} <span style={{ fontSize: '0.85rem' }}>kcal/día</span>
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>{currentStressCondition.name.split('/')[0]}</div>
                </div>

                <div className="glass-card" style={{ padding: '1.25rem' }}>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>GET Total (GER × AF × FE)</div>
                  <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--accent-secondary)', fontFamily: 'var(--font-heading)', marginTop: '0.25rem' }}>
                    {result.tee} <span style={{ fontSize: '0.85rem' }}>kcal/día</span>
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>Requerimiento diario</div>
                </div>
              </div>

              {/* Macronutrients Grams & Kcal Conversion Section */}
              <div className="glass-panel" style={{ padding: '1.5rem' }}>
                <h4 style={{ color: 'var(--text-secondary)', marginBottom: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span>Conversión metabólica y Gramos de Macronutrientes</span>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Proteína: 4 kcal/g · Grasa: 9 kcal/g</span>
                </h4>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
                  {[
                    { label: 'Proteínas (20%)', g: result.macronutrients.protein.grams, kcal: result.macronutrients.protein.kcal, factor: '4 kcal/g', color: '#818cf8' },
                    { label: 'Carbohidratos (50%)', g: result.macronutrients.carbs.grams, kcal: result.macronutrients.carbs.kcal, factor: '4 kcal/g', color: '#14b8a6' },
                    { label: 'Grasas (30%)', g: result.macronutrients.fat.grams, kcal: result.macronutrients.fat.kcal, factor: '9 kcal/g', color: '#f59e0b' },
                  ].map(m => (
                    <div key={m.label} style={{ padding: '1.25rem', borderRadius: 'var(--radius-md)', background: `${m.color}10`, borderLeft: `4px solid ${m.color}` }}>
                      <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>{m.label}</div>
                      <div style={{ fontSize: '1.8rem', fontWeight: 800, color: m.color, fontFamily: 'var(--font-heading)', margin: '0.2rem 0' }}>
                        {m.g} <span style={{ fontSize: '1rem', fontWeight: 600 }}>g</span>
                      </div>
                      <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                        = <strong>{m.kcal} kcal</strong> <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>({m.factor})</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Dynamic Micronutrients Dropdown (Opciones Avanzadas) */}
              <div className="glass-panel" style={{ padding: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <h4 style={{ color: 'var(--text-secondary)' }}>Visualización Dinámica de Micronutrientes</h4>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                      Reordenado algorítmicamente según perfil ({form.dietType})
                    </p>
                  </div>
                  <button
                    className="btn-secondary"
                    style={{ fontSize: '0.85rem' }}
                    onClick={() => setShowAdvancedMicros(!showAdvancedMicros)}
                  >
                    {showAdvancedMicros ? 'Ocultar Opciones Avanzadas' : 'Opciones Avanzadas'}
                  </button>
                </div>

                {showAdvancedMicros && (
                  <div style={{ marginTop: '1.25rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '0.75rem', paddingTop: '1rem', borderTop: '1px solid var(--glass-border)' }}>
                    {getSortedMicronutrients().map((micro, i) => (
                      <div key={micro.key} style={{ padding: '0.75rem', borderRadius: 'var(--radius-md)', background: 'rgba(255,255,255,0.03)', border: i < 3 ? '1px solid var(--accent-primary)' : '1px solid var(--glass-border)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>{micro.name}</span>
                          {i < 3 && <span style={{ fontSize: '0.65rem', padding: '0.1rem 0.4rem', borderRadius: 'var(--radius-full)', background: 'rgba(99,102,241,0.2)', color: 'var(--accent-primary)' }}>Prioridad</span>}
                        </div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>DRI: {micro.normalVal}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

const labelStyle: React.CSSProperties = {
  display: 'block', color: 'var(--text-muted)', fontSize: '0.8rem',
  fontWeight: 500, marginBottom: '0.4rem', textTransform: 'uppercase', letterSpacing: '0.05em',
};
