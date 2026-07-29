import React, { useState } from 'react';
import { Stethoscope, AlertTriangle, CheckCircle, FlaskConical, BookOpen } from 'lucide-react';
import { BMICutoffs, BiochemicalMarkers, ClinicalSigns, DietaryCharacteristics, NutritionalStatus } from '../data/abcdEvaluation';

function getBMIStatus(bmi: number): { status: NutritionalStatus; color: string } {
  const cut = BMICutoffs.find(c => bmi <= c.max);
  const color = cut ? getStatusColor(cut.status) : '#6b6b7b';
  return { status: cut?.status ?? NutritionalStatus.NORMAL, color };
}

function getStatusColor(status: NutritionalStatus): string {
  if (status === NutritionalStatus.NORMAL) return '#10b981';
  if (status === NutritionalStatus.OVERWEIGHT) return '#f59e0b';
  if (status.includes('Obesidad')) return '#ef4444';
  if (status.includes('grave')) return '#dc2626';
  if (status.includes('moderada')) return '#f97316';
  return '#14b8a6';
}

function getMarkerStatus(marker: { normal: { min: number; max: number }; mildDepletion: { min: number; max: number }; moderateDepletion: { min: number; max: number }; severeDepletion: { min: number; max: number } }, value: number) {
  if (value >= marker.normal.min && value <= marker.normal.max) return { label: 'Normal', color: '#10b981' };
  if (value >= marker.mildDepletion.min && value <= marker.mildDepletion.max) return { label: 'Depleción leve', color: '#f59e0b' };
  if (value >= marker.moderateDepletion.min && value <= marker.moderateDepletion.max) return { label: 'Depleción moderada', color: '#f97316' };
  return { label: 'Depleción severa', color: '#ef4444' };
}

const ACTIVE_TABS = ['Antropometría', 'Bioquímicos', 'Clínico', 'Dietético'];

export default function ClinicalAssessmentPES() {
  const [activeSection, setActiveSection] = useState('Antropometría');
  const [anthro, setAnthro] = useState({ weight: '', height: '', waist: '', arm: '' });
  const [bio, setBio] = useState({ albumin: '', transferrin: '', prealbumin: '', glucose: '' });

  const bmi = anthro.weight && anthro.height ? parseFloat(anthro.weight) / Math.pow(parseFloat(anthro.height) / 100, 2) : null;
  const bmiResult = bmi ? getBMIStatus(bmi) : null;

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div className="glass-panel" style={{ padding: '2rem' }}>
        <h2 style={{ fontSize: '1.75rem', marginBottom: '0.35rem' }} className="text-gradient">
          Evaluación Clínica ABCD
        </h2>
        <p style={{ color: 'var(--text-secondary)' }}>
          Plataforma de valoración del estado nutricional basada en los métodos Antropométrico, Bioquímico, Clínico y Dietético.
        </p>
        <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1.5rem' }}>
          {ACTIVE_TABS.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveSection(tab)}
              style={{
                padding: '0.5rem 1.25rem', borderRadius: 'var(--radius-full)', cursor: 'pointer',
                border: `1px solid ${activeSection === tab ? 'var(--accent-primary)' : 'var(--glass-border)'}`,
                background: activeSection === tab ? 'rgba(99,102,241,0.15)' : 'transparent',
                color: activeSection === tab ? 'var(--accent-primary)' : 'var(--text-secondary)',
                fontWeight: 500, transition: 'all 0.2s', fontSize: '0.9rem',
              }}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {activeSection === 'Antropometría' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
          <div className="glass-panel" style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <h3 style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>Medidas Antropométricas</h3>
            {[
              { label: 'Peso (kg)', key: 'weight', placeholder: '70.5' },
              { label: 'Talla (cm)', key: 'height', placeholder: '170' },
              { label: 'Perímetro Cintura (cm)', key: 'waist', placeholder: '85' },
              { label: 'Perímetro Braquial (cm)', key: 'arm', placeholder: '28' },
            ].map(f => (
              <div key={f.key}>
                <label style={labelStyle}>{f.label}</label>
                <input
                  className="input-glass"
                  type="number"
                  placeholder={f.placeholder}
                  value={anthro[f.key as keyof typeof anthro]}
                  onChange={e => setAnthro(a => ({ ...a, [f.key]: e.target.value }))}
                />
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {bmi && bmiResult && (
              <div className="glass-panel" style={{ padding: '1.75rem', borderColor: `${bmiResult.color}44` }}>
                <h4 style={{ color: 'var(--text-muted)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1rem' }}>IMC / Diagnóstico Nutricional</h4>
                <div style={{ fontSize: '3.5rem', fontWeight: 800, color: bmiResult.color, fontFamily: 'var(--font-heading)', marginBottom: '0.25rem' }}>
                  {bmi.toFixed(1)}
                </div>
                <div style={{ fontSize: '1.1rem', fontWeight: 600, color: bmiResult.color, marginBottom: '0.5rem' }}>{bmiResult.status}</div>
                <div style={{ height: '8px', background: 'var(--bg-tertiary)', borderRadius: '4px', overflow: 'hidden', marginTop: '1rem' }}>
                  <div style={{ height: '100%', width: `${Math.min(100, (bmi / 50) * 100)}%`, background: bmiResult.color, borderRadius: '4px', transition: 'width 0.5s' }} />
                </div>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '0.5rem' }}>Clasificación OMS</p>
              </div>
            )}

            {/* Reference table */}
            <div className="glass-panel" style={{ padding: '1.5rem' }}>
              <h4 style={{ color: 'var(--text-secondary)', marginBottom: '0.75rem', fontSize: '0.95rem' }}>Puntos de Corte IMC (OMS Adultos)</h4>
              {BMICutoffs.map((c, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.4rem 0', borderBottom: '1px solid var(--glass-border)', fontSize: '0.85rem' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>{c.status}</span>
                  <span style={{ color: getStatusColor(c.status), fontWeight: 600 }}>≤ {c.max}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeSection === 'Bioquímicos' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
          <div className="glass-panel" style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <h3 style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}><FlaskConical size={18} style={{ display: 'inline', marginRight: '0.5rem' }} />Marcadores Bioquímicos</h3>
            {[
              { label: `Albúmina (${BiochemicalMarkers.albumin.unit})`, key: 'albumin', ref: BiochemicalMarkers.albumin },
              { label: `Transferrina (${BiochemicalMarkers.transferrin.unit})`, key: 'transferrin', ref: BiochemicalMarkers.transferrin },
              { label: `Prealbúmina (${BiochemicalMarkers.prealbumin.unit})`, key: 'prealbumin', ref: BiochemicalMarkers.prealbumin },
              { label: `Glucosa en ayuno (${BiochemicalMarkers.fastingGlucose.unit})`, key: 'glucose', ref: null },
            ].map(f => (
              <div key={f.key}>
                <label style={labelStyle}>{f.label}</label>
                <input
                  className="input-glass"
                  type="number"
                  value={bio[f.key as keyof typeof bio]}
                  onChange={e => setBio(b => ({ ...b, [f.key]: e.target.value }))}
                />
              </div>
            ))}
          </div>

          <div className="glass-panel" style={{ padding: '1.75rem' }}>
            <h3 style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', marginBottom: '1rem' }}>Interpretación</h3>
            {[
              { label: 'Albúmina', value: parseFloat(bio.albumin), marker: BiochemicalMarkers.albumin },
              { label: 'Transferrina', value: parseFloat(bio.transferrin), marker: BiochemicalMarkers.transferrin },
              { label: 'Prealbúmina', value: parseFloat(bio.prealbumin), marker: BiochemicalMarkers.prealbumin },
            ].map(({ label, value, marker }) => {
              if (!value || isNaN(value)) return null;
              const status = getMarkerStatus(marker, value);
              return (
                <div key={label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem 0', borderBottom: '1px solid var(--glass-border)' }}>
                  <div>
                    <p style={{ fontWeight: 600, fontSize: '0.95rem' }}>{label}</p>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>Normal: {marker.normal.min} – {marker.normal.max} {marker.unit}</p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span style={{ padding: '0.25rem 0.75rem', borderRadius: 'var(--radius-full)', background: `${status.color}22`, color: status.color, fontWeight: 600, fontSize: '0.85rem' }}>
                      {status.label}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {activeSection === 'Clínico' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="glass-panel" style={{ padding: '1.75rem' }}>
            <h3 style={{ color: 'var(--text-secondary)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Stethoscope size={20} /> Signos Clínicos por Región
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1rem' }}>
              {ClinicalSigns.map(sign => (
                <div key={sign.region} className="glass-card" style={{ padding: '1.25rem' }}>
                  <h4 style={{ color: 'var(--accent-primary)', marginBottom: '0.75rem', fontWeight: 600 }}>{sign.region}</h4>
                  <div style={{ marginBottom: '0.5rem' }}>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.35rem' }}>Signos</p>
                    {sign.signs.map(s => (
                      <div key={s} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.2rem 0' }}>
                        <div style={{ width: 5, height: 5, borderRadius: '50%', background: 'var(--accent-secondary)', flexShrink: 0 }} />
                        <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{s}</span>
                      </div>
                    ))}
                  </div>
                  <div style={{ marginTop: '0.75rem', paddingTop: '0.75rem', borderTop: '1px solid var(--glass-border)' }}>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase', marginBottom: '0.35rem' }}>Deficiencia relacionada</p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
                      {sign.relatedDeficiency.map(d => (
                        <span key={d} style={{ padding: '0.15rem 0.5rem', background: 'rgba(20,184,166,0.15)', color: 'var(--accent-tertiary)', borderRadius: 'var(--radius-full)', fontSize: '0.75rem' }}>{d}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeSection === 'Dietético' && (
        <div className="glass-panel" style={{ padding: '1.75rem' }}>
          <h3 style={{ color: 'var(--text-secondary)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <BookOpen size={20} /> Características de la Dieta Saludable
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1rem' }}>
            {DietaryCharacteristics.map((dc, i) => {
              const colors = ['#6366f1', '#ec4899', '#14b8a6', '#f59e0b', '#10b981', '#a78bfa'];
              const col = colors[i % colors.length];
              return (
                <div key={dc.characteristic} className="glass-card" style={{ padding: '1.5rem', borderLeft: `3px solid ${col}` }}>
                  <div style={{ fontSize: '1.25rem', fontWeight: 700, color: col, marginBottom: '0.5rem' }}>{dc.characteristic}</div>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{dc.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

const labelStyle: React.CSSProperties = {
  display: 'block', color: 'var(--text-muted)', fontSize: '0.8rem',
  fontWeight: 500, marginBottom: '0.4rem', textTransform: 'uppercase', letterSpacing: '0.05em',
};
