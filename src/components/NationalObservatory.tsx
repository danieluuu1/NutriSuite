import React from 'react';
import { Globe, TrendingUp, AlertTriangle, Baby, Heart } from 'lucide-react';
import { NATIONAL_OBSERVATORY_DATA } from '../data/nationalObservatoryData';

export default function NationalObservatory() {
  const critical = NATIONAL_OBSERVATORY_DATA.filter((m: any) => m.nationalValue > 15 || m.indicator.toLowerCase().includes('desnutrición'));
  const total = NATIONAL_OBSERVATORY_DATA.length;

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div className="glass-panel" style={{ padding: '2rem' }}>
        <h2 style={{ fontSize: '1.75rem', marginBottom: '0.35rem' }} className="text-gradient">
          Observatorio Nutricional Nacional
        </h2>
        <p style={{ color: 'var(--text-secondary)' }}>
          Panel epidemiológico con indicadores nutricionales a nivel nacional, provincial y por grupos de edad. Datos basados en ENSANUT, Ecuador Crece Contigo y MSP.
        </p>
      </div>

      {/* Summary cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem' }}>
        {[
          { icon: <Baby size={24} />, label: 'Desnutrición Crónica < 5 años', value: '22.6%', color: '#ef4444' },
          { icon: <AlertTriangle size={24} />, label: 'Sobrepeso/Obesidad adultos', value: '62.8%', color: '#f59e0b' },
          { icon: <Heart size={24} />, label: 'Anemia en < 5 años', value: '25.7%', color: '#ec4899' },
          { icon: <TrendingUp size={24} />, label: 'Indicadores monitoreados', value: `${total}`, color: '#10b981' },
        ].map((s, i) => (
          <div key={i} className="glass-card" style={{ padding: '1.5rem' }}>
            <div style={{ color: s.color, marginBottom: '0.75rem' }}>{s.icon}</div>
            <div style={{ fontSize: '1.75rem', fontWeight: 800, color: s.color, fontFamily: 'var(--font-heading)', marginBottom: '0.25rem' }}>{s.value}</div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Indicators table */}
      <div className="glass-panel" style={{ padding: '1.75rem' }}>
        <h3 style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>Indicadores Nacionales Detallados</h3>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                {['Indicador', 'Valor Nacional', 'Unidad', 'Año / Fuente'].map(h => (
                  <th key={h} style={{ textAlign: 'left', padding: '0.75rem 1rem', borderBottom: '1px solid var(--glass-border)', color: 'var(--text-muted)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {NATIONAL_OBSERVATORY_DATA.map((m: any, i: number) => {
                const isHigh = m.nationalValue > 20;
                return (
                  <tr key={i} style={{ borderBottom: '1px solid var(--glass-border)', transition: 'background 0.15s' }}>
                    <td style={{ padding: '0.9rem 1rem', fontSize: '0.9rem', color: 'var(--text-secondary)', maxWidth: '350px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        {isHigh && <AlertTriangle size={14} color="var(--accent-warning)" />}
                        {m.indicator}
                      </div>
                    </td>
                    <td style={{ padding: '0.9rem 1rem' }}>
                      <span style={{
                        fontWeight: 700,
                        color: isHigh ? '#ef4444' : m.nationalValue > 10 ? '#f59e0b' : '#10b981',
                        fontSize: '1rem',
                        fontFamily: 'var(--font-heading)',
                      }}>
                        {m.nationalValue}
                      </span>
                    </td>
                    <td style={{ padding: '0.9rem 1rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>{m.unit}</td>
                    <td style={{ padding: '0.9rem 1rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>{m.yearSource || m.source || '—'}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
