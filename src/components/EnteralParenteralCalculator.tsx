import React, { useState } from 'react';
import { Syringe, AlertCircle, CheckCircle } from 'lucide-react';

function calcParenteral(
  weight: number,
  aminoGPerKg: number,
  dextroseGPerKg: number,
  lipidGPerKg: number,
  volumeMlPerKg: number
) {
  const aminoG = aminoGPerKg * weight;
  const dextroseG = dextroseGPerKg * weight;
  const lipidG = lipidGPerKg * weight;
  const totalVol = volumeMlPerKg * weight;

  const aminoKcal = aminoG * 4;
  const dextroseKcal = dextroseG * 3.4;
  const lipidKcal = lipidG * 9;
  const totalKcal = aminoKcal + dextroseKcal + lipidKcal;

  const niratio = totalKcal / (aminoG / 6.25);
  const girMgKgMin = (dextroseG * 1000) / (weight * 24 * 60);
  const osm = (aminoG * 100 + dextroseG * 50 + lipidG * 15) / (totalVol / 1000);

  return {
    aminoG: aminoG.toFixed(1),
    dextroseG: dextroseG.toFixed(1),
    lipidG: lipidG.toFixed(1),
    totalVol: totalVol.toFixed(0),
    totalKcal: totalKcal.toFixed(0),
    niratio: niratio.toFixed(0),
    girMgKgMin: girMgKgMin.toFixed(1),
    osm: osm.toFixed(0),
  };
}

export default function EnteralParenteralCalculator() {
  const [mode, setMode] = useState<'parenteral' | 'enteral'>('parenteral');
  const [form, setForm] = useState({
    weight: '',
    aminoGPerKg: '1.2',
    dextroseGPerKg: '3.0',
    lipidGPerKg: '1.0',
    volumeMlPerKg: '30',
    enteralFormula: 'Isosource Energy (1.5 kcal/ml)',
    enteralRate: '50',
    enteralHours: '20',
  });
  const [result, setResult] = useState<ReturnType<typeof calcParenteral> | null>(null);

  const enteralResult = (() => {
    if (mode !== 'enteral') return null;
    const rate = parseFloat(form.enteralRate);
    const hours = parseFloat(form.enteralHours);
    const kcalPerMl = form.enteralFormula.includes('1.5') ? 1.5 : 1.0;
    if (!rate || !hours) return null;
    const totalVol = rate * hours;
    const totalKcal = totalVol * kcalPerMl;
    return { totalVol: totalVol.toFixed(0), totalKcal: totalKcal.toFixed(0) };
  })();

  const handleCalc = () => {
    const w = parseFloat(form.weight);
    if (!w) return;
    const r = calcParenteral(w, parseFloat(form.aminoGPerKg), parseFloat(form.dextroseGPerKg), parseFloat(form.lipidGPerKg), parseFloat(form.volumeMlPerKg));
    setResult(r);
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div className="glass-panel" style={{ padding: '2rem' }}>
        <h2 style={{ fontSize: '1.75rem', marginBottom: '0.35rem' }} className="text-gradient">
          Calculadora de Soporte Nutricional
        </h2>
        <p style={{ color: 'var(--text-secondary)' }}>
          Cálculo de nutrición parenteral total (NPT) y enteral: aminoácidos, dextrosa, lípidos, osmolaridad y GIR.
        </p>
        <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem' }}>
          {(['parenteral', 'enteral'] as const).map(m => (
            <button
              key={m}
              onClick={() => { setMode(m); setResult(null); }}
              style={{
                padding: '0.5rem 1.5rem', borderRadius: 'var(--radius-full)', cursor: 'pointer',
                border: `1px solid ${mode === m ? 'var(--accent-primary)' : 'var(--glass-border)'}`,
                background: mode === m ? 'rgba(99,102,241,0.15)' : 'transparent',
                color: mode === m ? 'var(--accent-primary)' : 'var(--text-secondary)',
                fontWeight: 600, textTransform: 'capitalize', transition: 'all 0.2s',
              }}
            >
              {m === 'parenteral' ? 'Nutrición Parenteral (NPT)' : 'Nutrición Enteral'}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '360px 1fr', gap: '1.5rem' }}>
        <div className="glass-panel" style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <h3 style={{ color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Syringe size={18} /> Parámetros
          </h3>

          <div>
            <label style={labelStyle}>Peso del paciente (kg)</label>
            <input className="input-glass" type="number" placeholder="70" value={form.weight} onChange={e => setForm(f => ({ ...f, weight: e.target.value }))} />
          </div>

          {mode === 'parenteral' && (
            <>
              {[
                { label: 'Aminoácidos (g/kg/día)', key: 'aminoGPerKg', placeholder: '1.2' },
                { label: 'Dextrosa (g/kg/día)', key: 'dextroseGPerKg', placeholder: '3.0' },
                { label: 'Lípidos (g/kg/día)', key: 'lipidGPerKg', placeholder: '1.0' },
                { label: 'Volumen total (ml/kg/día)', key: 'volumeMlPerKg', placeholder: '30' },
              ].map(f => (
                <div key={f.key}>
                  <label style={labelStyle}>{f.label}</label>
                  <input className="input-glass" type="number" placeholder={f.placeholder} value={form[f.key as keyof typeof form]} onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))} />
                </div>
              ))}
            </>
          )}

          {mode === 'enteral' && (
            <>
              <div>
                <label style={labelStyle}>Fórmula Enteral</label>
                <select className="input-glass" value={form.enteralFormula} onChange={e => setForm(f => ({ ...f, enteralFormula: e.target.value }))}>
                  <option>Isosource Standard (1.0 kcal/ml)</option>
                  <option>Isosource Energy (1.5 kcal/ml)</option>
                  <option>Fresubin 2kcal (2.0 kcal/ml)</option>
                </select>
              </div>
              <div>
                <label style={labelStyle}>Velocidad de infusión (ml/hora)</label>
                <input className="input-glass" type="number" placeholder="50" value={form.enteralRate} onChange={e => setForm(f => ({ ...f, enteralRate: e.target.value }))} />
              </div>
              <div>
                <label style={labelStyle}>Horas de infusión</label>
                <input className="input-glass" type="number" placeholder="20" value={form.enteralHours} onChange={e => setForm(f => ({ ...f, enteralHours: e.target.value }))} />
              </div>
            </>
          )}

          <button className="btn-primary" onClick={mode === 'parenteral' ? handleCalc : () => { }} style={{ marginTop: '0.5rem' }}>
            Calcular
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {mode === 'parenteral' && result && (
            <>
              {/* Macronutrients */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
                {[
                  { label: 'Aminoácidos', value: `${result.aminoG} g`, sub: '4 kcal/g', color: '#818cf8' },
                  { label: 'Dextrosa', value: `${result.dextroseG} g`, sub: '3.4 kcal/g', color: '#14b8a6' },
                  { label: 'Lípidos', value: `${result.lipidG} g`, sub: '9 kcal/g', color: '#f59e0b' },
                ].map(m => (
                  <div key={m.label} className="glass-card" style={{ padding: '1.25rem', textAlign: 'center' }}>
                    <div style={{ fontSize: '1.75rem', fontWeight: 700, color: m.color, fontFamily: 'var(--font-heading)' }}>{m.value}</div>
                    <div style={{ color: 'var(--text-secondary)', fontWeight: 600, marginTop: '0.25rem' }}>{m.label}</div>
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>{m.sub}</div>
                  </div>
                ))}
              </div>

              {/* Summary */}
              <div className="glass-panel" style={{ padding: '1.5rem' }}>
                <h4 style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>Resumen NPT</h4>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  {[
                    { label: 'Total kcal/día', value: `${result.totalKcal} kcal`, color: '#6366f1' },
                    { label: 'Volumen total', value: `${result.totalVol} ml`, color: '#ec4899' },
                    { label: 'Relación NI:N', value: `${result.niratio}:1`, color: '#14b8a6', warn: parseFloat(result.niratio) > 200 },
                    { label: 'GIR (mg/kg/min)', value: result.girMgKgMin, color: '#f59e0b', warn: parseFloat(result.girMgKgMin) > 5 },
                    { label: 'Osmolaridad estimada', value: `${result.osm} mOsm/L`, color: parseFloat(result.osm) > 900 ? '#ef4444' : '#10b981', warn: parseFloat(result.osm) > 900 },
                  ].map(item => (
                    <div key={item.label} style={{ padding: '1rem', background: `${item.color}11`, borderRadius: 'var(--radius-md)', borderLeft: `3px solid ${item.color}` }}>
                      <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '0.25rem' }}>{item.label}</div>
                      <div style={{ fontSize: '1.4rem', fontWeight: 700, color: item.color, fontFamily: 'var(--font-heading)' }}>{item.value}</div>
                      {item.warn && <div style={{ color: '#ef4444', fontSize: '0.75rem', marginTop: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}><AlertCircle size={12} /> Revisar valor</div>}
                    </div>
                  ))}
                </div>
              </div>

              {/* Clinical alerts */}
              <div className="glass-panel" style={{ padding: '1.5rem', borderColor: parseFloat(result.osm) > 900 ? 'rgba(239,68,68,0.3)' : 'rgba(16,185,129,0.3)' }}>
                <h4 style={{ marginBottom: '0.75rem', color: 'var(--text-secondary)' }}>Evaluación Clínica</h4>
                {parseFloat(result.osm) > 900 ? (
                  <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', color: 'var(--accent-danger)' }}>
                    <AlertCircle size={20} />
                    <p>Osmolaridad elevada ({result.osm} mOsm/L &gt; 900): Se recomienda acceso central (catéter venoso central).</p>
                  </div>
                ) : (
                  <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', color: 'var(--accent-success)' }}>
                    <CheckCircle size={20} />
                    <p>Osmolaridad dentro del rango periférico ({result.osm} mOsm/L). Puede administrarse por vía periférica.</p>
                  </div>
                )}
                {parseFloat(result.girMgKgMin) > 5 && (
                  <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', color: 'var(--accent-warning)', marginTop: '0.75rem' }}>
                    <AlertCircle size={20} />
                    <p>GIR {result.girMgKgMin} mg/kg/min &gt; 5: Riesgo de hiperglucemia. Reducir aporte de dextrosa o considerar insulina.</p>
                  </div>
                )}
              </div>
            </>
          )}

          {mode === 'enteral' && enteralResult && (
            <div className="glass-panel" style={{ padding: '1.5rem' }}>
              <h4 style={{ marginBottom: '1rem', color: 'var(--text-secondary)' }}>Resultado Nutrición Enteral</h4>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div style={{ padding: '1.25rem', background: 'rgba(99,102,241,0.08)', borderRadius: 'var(--radius-md)', borderLeft: '3px solid var(--accent-primary)', textAlign: 'center' }}>
                  <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--accent-primary)' }}>{enteralResult.totalVol} ml</div>
                  <div style={{ color: 'var(--text-muted)' }}>Volumen total/día</div>
                </div>
                <div style={{ padding: '1.25rem', background: 'rgba(236,72,153,0.08)', borderRadius: 'var(--radius-md)', borderLeft: '3px solid var(--accent-secondary)', textAlign: 'center' }}>
                  <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--accent-secondary)' }}>{enteralResult.totalKcal} kcal</div>
                  <div style={{ color: 'var(--text-muted)' }}>Total kcal/día</div>
                </div>
              </div>
            </div>
          )}

          {!result && mode === 'parenteral' && (
            <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center' }}>
              <Syringe size={48} color="var(--text-muted)" style={{ marginBottom: '1rem' }} />
              <p style={{ color: 'var(--text-muted)' }}>Ingresa los parámetros del paciente para calcular la mezcla de nutrición parenteral.</p>
            </div>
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
