import React, { useState } from 'react';
import { Calculator, User, Activity, ChevronRight } from 'lucide-react';

interface CaloricResult {
  equation: string;
  ger: number;
  get: number;
  activityFactorLabel: string;
}

const ACTIVITY_FACTORS = [
  { value: 1.2, label: 'Sedentario (poco o ningún ejercicio)' },
  { value: 1.375, label: 'Ligeramente activo (ejercicio 1-3 días/semana)' },
  { value: 1.55, label: 'Moderadamente activo (ejercicio 3-5 días/semana)' },
  { value: 1.725, label: 'Muy activo (ejercicio fuerte 6-7 días/semana)' },
  { value: 1.9, label: 'Extremadamente activo (trabajo físico muy intenso)' },
];

function harrisBenedict(gender: 'M' | 'F', weight: number, height: number, age: number): number {
  if (gender === 'M') return 66.473 + 13.752 * weight + 5.003 * height - 6.775 * age;
  return 655.096 + 9.563 * weight + 1.850 * height - 4.676 * age;
}

function mifflinStJeor(gender: 'M' | 'F', weight: number, height: number, age: number): number {
  if (gender === 'M') return 9.99 * weight + 6.25 * height - 4.92 * age + 5;
  return 9.99 * weight + 6.25 * height - 4.92 * age - 161;
}

function schofield(gender: 'M' | 'F', weight: number, age: number): number {
  if (gender === 'M') {
    if (age < 3) return 59.512 * weight - 30.4;
    if (age < 10) return 22.706 * weight + 504.3;
    if (age < 18) return 17.686 * weight + 658.2;
    if (age < 30) return 15.057 * weight + 692.2;
    if (age < 60) return 11.472 * weight + 873.1;
    return 11.711 * weight + 587.7;
  } else {
    if (age < 3) return 58.317 * weight - 31.1;
    if (age < 10) return 20.315 * weight + 485.9;
    if (age < 18) return 13.384 * weight + 692.6;
    if (age < 30) return 14.818 * weight + 486.6;
    if (age < 60) return 8.126 * weight + 845.6;
    return 9.082 * weight + 658.5;
  }
}

export default function FoodCompositionPlanner() {
  const [form, setForm] = useState({ gender: 'M' as 'M' | 'F', weight: '', height: '', age: '', activityFactor: 1.55 });
  const [results, setResults] = useState<CaloricResult[] | null>(null);
  const [bmi, setBmi] = useState<number | null>(null);
  const [bmiStatus, setBmiStatus] = useState('');

  const handleCalculate = () => {
    const w = parseFloat(form.weight);
    const h = parseFloat(form.height);
    const a = parseInt(form.age);
    if (!w || !h || !a) return;

    const af = form.activityFactor;
    const afLabel = ACTIVITY_FACTORS.find(f => f.value === af)?.label || '';

    const hb = harrisBenedict(form.gender, w, h, a);
    const mf = mifflinStJeor(form.gender, w, h, a);
    const sc = schofield(form.gender, w, a);

    setResults([
      { equation: 'Harris-Benedict (1919)', ger: Math.round(hb), get: Math.round(hb * af), activityFactorLabel: afLabel },
      { equation: 'Mifflin-St Jeor (1990)', ger: Math.round(mf), get: Math.round(mf * af), activityFactorLabel: afLabel },
      { equation: 'Schofield / OMS (1985)', ger: Math.round(sc), get: Math.round(sc * af), activityFactorLabel: afLabel },
    ]);

    const heightM = h / 100;
    const bmiVal = w / (heightM * heightM);
    setBmi(Math.round(bmiVal * 10) / 10);
    if (bmiVal < 18.5) setBmiStatus('Bajo peso');
    else if (bmiVal < 25) setBmiStatus('Normal');
    else if (bmiVal < 30) setBmiStatus('Sobrepeso');
    else if (bmiVal < 35) setBmiStatus('Obesidad I');
    else if (bmiVal < 40) setBmiStatus('Obesidad II');
    else setBmiStatus('Obesidad III');
  };

  const bmiColor = bmiStatus === 'Normal' ? '#10b981' : bmiStatus === 'Bajo peso' ? '#14b8a6' : bmiStatus === 'Sobrepeso' ? '#f59e0b' : '#ef4444';

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div className="glass-panel" style={{ padding: '2rem' }}>
        <h2 style={{ fontSize: '1.75rem', marginBottom: '0.35rem' }} className="text-gradient">
          Calculadora de Requerimientos
        </h2>
        <p style={{ color: 'var(--text-secondary)' }}>
          Calcula el gasto energético y requerimientos nutricionales con las ecuaciones Harris-Benedict, Mifflin-St Jeor y Schofield/OMS.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '380px 1fr', gap: '1.5rem', alignItems: 'flex-start' }}>
        {/* Form */}
        <div className="glass-panel" style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}>
            <User size={20} /> Datos del Paciente
          </h3>

          <div>
            <label style={labelStyle}>Sexo</label>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              {[['M', 'Masculino'], ['F', 'Femenino']].map(([v, l]) => (
                <button
                  key={v}
                  onClick={() => setForm(f => ({ ...f, gender: v as 'M' | 'F' }))}
                  style={{
                    flex: 1, padding: '0.6rem', borderRadius: 'var(--radius-md)', cursor: 'pointer',
                    border: `1px solid ${form.gender === v ? 'var(--accent-primary)' : 'var(--glass-border)'}`,
                    background: form.gender === v ? 'rgba(99,102,241,0.15)' : 'transparent',
                    color: form.gender === v ? 'var(--accent-primary)' : 'var(--text-secondary)',
                    fontWeight: 500, transition: 'all 0.2s',
                  }}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label style={labelStyle}>Peso (kg)</label>
            <input className="input-glass" type="number" placeholder="ej. 70" value={form.weight} onChange={e => setForm(f => ({ ...f, weight: e.target.value }))} />
          </div>
          <div>
            <label style={labelStyle}>Talla (cm)</label>
            <input className="input-glass" type="number" placeholder="ej. 170" value={form.height} onChange={e => setForm(f => ({ ...f, height: e.target.value }))} />
          </div>
          <div>
            <label style={labelStyle}>Edad (años)</label>
            <input className="input-glass" type="number" placeholder="ej. 35" value={form.age} onChange={e => setForm(f => ({ ...f, age: e.target.value }))} />
          </div>
          <div>
            <label style={labelStyle}>Factor de Actividad Física</label>
            <select
              className="input-glass"
              value={form.activityFactor}
              onChange={e => setForm(f => ({ ...f, activityFactor: parseFloat(e.target.value) }))}
            >
              {ACTIVITY_FACTORS.map(af => (
                <option key={af.value} value={af.value}>{af.label}</option>
              ))}
            </select>
          </div>

          <button className="btn-primary" onClick={handleCalculate} style={{ marginTop: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
            <Calculator size={18} /> Calcular Requerimientos
          </button>
        </div>

        {/* Results */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {!results && (
            <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center' }}>
              <Activity size={48} color="var(--text-muted)" style={{ marginBottom: '1rem' }} />
              <p style={{ color: 'var(--text-muted)' }}>Ingresa los datos del paciente y presiona <strong>Calcular</strong> para ver los resultados.</p>
            </div>
          )}

          {bmi !== null && (
            <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
              <div style={{ textAlign: 'center', flexShrink: 0 }}>
                <div style={{ fontSize: '2.5rem', fontWeight: 800, color: bmiColor, fontFamily: 'var(--font-heading)' }}>{bmi}</div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>IMC kg/m²</div>
              </div>
              <div style={{ flex: 1, borderLeft: '1px solid var(--glass-border)', paddingLeft: '1.5rem' }}>
                <p style={{ fontSize: '1.1rem', fontWeight: 600, color: bmiColor, marginBottom: '0.35rem' }}>{bmiStatus}</p>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Clasificación de la OMS según IMC</p>
                {/* BMI bar */}
                <div style={{ marginTop: '0.75rem', height: '8px', borderRadius: '4px', background: 'var(--bg-tertiary)', overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${Math.min(100, (bmi / 50) * 100)}%`, background: bmiColor, borderRadius: '4px', transition: 'width 0.5s ease' }} />
                </div>
              </div>
            </div>
          )}

          {results && results.map((r, i) => (
            <div key={i} className="glass-card" style={{ padding: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h4 style={{ fontSize: '1.1rem', color: 'var(--text-primary)' }}>{r.equation}</h4>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div style={{ padding: '1rem', background: 'rgba(99,102,241,0.08)', borderRadius: 'var(--radius-md)', borderLeft: '3px solid var(--accent-primary)' }}>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '0.25rem' }}>GER (Reposo)</div>
                  <div style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--accent-primary)', fontFamily: 'var(--font-heading)' }}>{r.ger} <span style={{ fontSize: '0.9rem' }}>kcal/día</span></div>
                </div>
                <div style={{ padding: '1rem', background: 'rgba(236,72,153,0.08)', borderRadius: 'var(--radius-md)', borderLeft: '3px solid var(--accent-secondary)' }}>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '0.25rem' }}>GET (Total estimado)</div>
                  <div style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--accent-secondary)', fontFamily: 'var(--font-heading)' }}>{r.get} <span style={{ fontSize: '0.9rem' }}>kcal/día</span></div>
                </div>
              </div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '0.75rem' }}>
                Factor actividad (×{form.activityFactor}): {r.activityFactorLabel}
              </p>
            </div>
          ))}

          {results && (
            <div className="glass-panel" style={{ padding: '1.5rem' }}>
              <h4 style={{ marginBottom: '1rem', color: 'var(--text-secondary)' }}>Distribución Recomendada de Macronutrientes</h4>
              {(() => {
                const avgGet = Math.round(results.reduce((a, r) => a + r.get, 0) / results.length);
                return (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
                    {[
                      { macro: 'Proteínas', pct: '20%', grams: Math.round(avgGet * 0.20 / 4), color: '#818cf8' },
                      { macro: 'Carbohidratos', pct: '50%', grams: Math.round(avgGet * 0.50 / 4), color: '#14b8a6' },
                      { macro: 'Grasas', pct: '30%', grams: Math.round(avgGet * 0.30 / 9), color: '#f59e0b' },
                    ].map(m => (
                      <div key={m.macro} style={{ textAlign: 'center', padding: '1rem', background: `${m.color}11`, borderRadius: 'var(--radius-md)' }}>
                        <div style={{ fontSize: '1.5rem', fontWeight: 700, color: m.color }}>{m.grams}g</div>
                        <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{m.macro}</div>
                        <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>{m.pct} de GET promedio</div>
                      </div>
                    ))}
                  </div>
                );
              })()}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const labelStyle: React.CSSProperties = {
  display: 'block',
  color: 'var(--text-muted)',
  fontSize: '0.8rem',
  fontWeight: 500,
  marginBottom: '0.4rem',
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
};
