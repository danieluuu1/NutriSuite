import React, { useState } from 'react';
import { Search, Filter, ShieldCheck, AlertCircle, Star, ChevronDown, X } from 'lucide-react';

interface Supplement {
  id: string;
  name: string;
  brand: string;
  category: string;
  type: string;
  targetAudience: string;
  kcalPer100: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  fiberG: number;
  presentation: string;
  flavor: string[];
  clinicalUse: string[];
}

const SUPPLEMENTS_DB: Supplement[] = [
  { id: '1', name: 'Ensure Advance', brand: 'Abbott', category: 'Oral', type: 'Hiperproteico', targetAudience: 'Adultos', kcalPer100: 100, proteinG: 8.8, carbsG: 11.5, fatG: 3.0, fiberG: 1.5, presentation: 'Polvo', flavor: ['Vainilla', 'Chocolate', 'Fresa'], clinicalUse: ['Desnutrición', 'Pérdida de peso', 'Postquirúrgico'] },
  { id: '2', name: 'Glucerna SR', brand: 'Abbott', category: 'Clínico', type: 'Especializado Diabetes', targetAudience: 'Adultos con DM', kcalPer100: 100, proteinG: 4.2, carbsG: 9.6, fatG: 4.9, fiberG: 2.5, presentation: 'Líquido', flavor: ['Vainilla', 'Chocolate'], clinicalUse: ['Diabetes tipo 2', 'Hiperglucemia hospitalaria'] },
  { id: '3', name: 'Nepro HP', brand: 'Abbott', category: 'Clínico', type: 'Especializado Renal', targetAudience: 'Adultos en diálisis', kcalPer100: 180, proteinG: 9.0, carbsG: 16.0, fatG: 9.5, fiberG: 0.0, presentation: 'Líquido', flavor: ['Fresa', 'Vainilla'], clinicalUse: ['Enfermedad renal crónica', 'Hemodiálisis', 'Diálisis peritoneal'] },
  { id: '4', name: 'Isosource Energy Fiber', brand: 'Nestlé', category: 'Enteral', type: 'Polimérico Hipercalórico', targetAudience: 'Adultos con restricción hídrica', kcalPer100: 150, proteinG: 5.6, carbsG: 18.7, fatG: 5.8, fiberG: 2.2, presentation: 'Líquido RTH', flavor: ['Neutro'], clinicalUse: ['Restricción hídrica', 'Requerimiento calórico elevado'] },
  { id: '5', name: 'Peptamen Junior', brand: 'Nestlé', category: 'Pediátrico', type: 'Elemental/Semi-elemental', targetAudience: 'Niños 1-10 años', kcalPer100: 100, proteinG: 4.0, carbsG: 11.0, fatG: 4.4, fiberG: 0.0, presentation: 'Polvo', flavor: ['Neutro', 'Vainilla'], clinicalUse: ['Malabsorción', 'Síndrome de intestino corto', 'Falla intestinal'] },
  { id: '6', name: 'Fresubin 2kcal Drink', brand: 'Fresenius Kabi', category: 'Oral', type: 'Hipercalórico Hiperproteico', targetAudience: 'Adultos con desnutrición', kcalPer100: 200, proteinG: 10.0, carbsG: 22.6, fatG: 9.3, fiberG: 0.0, presentation: 'Líquido RTD', flavor: ['Frutas del bosque', 'Vainilla', 'Caramelo'], clinicalUse: ['Desnutrición severa', 'Oncología', 'Postquirúrgico'] },
  { id: '7', name: 'Impact Oral', brand: 'Nestlé', category: 'Clínico', type: 'Inmunomodulador', targetAudience: 'Pacientes quirúrgicos', kcalPer100: 75, proteinG: 5.6, carbsG: 8.5, fatG: 2.5, fiberG: 0.5, presentation: 'Polvo', flavor: ['Vainilla'], clinicalUse: ['Preoperatorio', 'Postquirúrgico', 'Trauma', 'Quemaduras'] },
  { id: '8', name: 'Ensure Plus Advance', brand: 'Abbott', category: 'Oral', type: 'Hipercalórico', targetAudience: 'Adultos >65 años', kcalPer100: 150, proteinG: 7.5, carbsG: 20.0, fatG: 5.7, fiberG: 1.5, presentation: 'Líquido RTD', flavor: ['Vainilla', 'Chocolate', 'Fresa'], clinicalUse: ['Sarcopenia', 'Desnutrición', 'Geriatría'] },
];

const categoryColors: Record<string, { bg: string; text: string }> = {
  'Oral': { bg: 'rgba(99, 102, 241, 0.15)', text: '#818cf8' },
  'Enteral': { bg: 'rgba(14, 165, 233, 0.15)', text: '#38bdf8' },
  'Clínico': { bg: 'rgba(245, 158, 11, 0.15)', text: '#fbbf24' },
  'Pediátrico': { bg: 'rgba(236, 72, 153, 0.15)', text: '#f472b6' },
};

export default function SupplementDatabase() {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('Todos');
  const [selected, setSelected] = useState<Supplement | null>(null);

  const categories = ['Todos', 'Oral', 'Enteral', 'Clínico', 'Pediátrico'];

  const filtered = SUPPLEMENTS_DB.filter(s => {
    const matchSearch =
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.type.toLowerCase().includes(searchTerm.toLowerCase());
    const matchCat = categoryFilter === 'Todos' || s.category === categoryFilter;
    return matchSearch && matchCat;
  });

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

      {/* Header */}
      <div className="glass-panel" style={{ padding: '2rem' }}>
        <h2 style={{ fontSize: '1.75rem', marginBottom: '0.35rem' }} className="text-gradient">
          Base Nacional de Suplementos
        </h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
          Directorio de suplementos orales, enterales y clínicos disponibles en el mercado nacional e internacional.
        </p>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: '200px', position: 'relative' }}>
            <Search size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              type="text"
              className="input-glass"
              placeholder="Buscar suplemento, marca o tipo..."
              style={{ paddingLeft: '2.75rem' }}
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
          </div>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                style={{
                  padding: '0.5rem 1.1rem',
                  borderRadius: 'var(--radius-full)',
                  border: `1px solid ${categoryFilter === cat ? 'var(--accent-primary)' : 'var(--glass-border)'}`,
                  background: categoryFilter === cat ? 'rgba(99, 102, 241, 0.15)' : 'transparent',
                  color: categoryFilter === cat ? 'var(--accent-primary)' : 'var(--text-secondary)',
                  fontWeight: 500,
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  fontSize: '0.875rem',
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem' }}>
        {[
          { label: 'Total Suplementos', value: SUPPLEMENTS_DB.length, color: 'var(--accent-primary)' },
          { label: 'Categorías', value: 4, color: 'var(--accent-secondary)' },
          { label: 'Marcas', value: new Set(SUPPLEMENTS_DB.map(s => s.brand)).size, color: 'var(--accent-tertiary)' },
          { label: 'Resultados', value: filtered.length, color: 'var(--accent-warning)' },
        ].map((stat, i) => (
          <div key={i} className="glass-card" style={{ padding: '1.25rem', textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', fontWeight: 700, color: stat.color, fontFamily: 'var(--font-heading)' }}>{stat.value}</div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '0.25rem' }}>{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.25rem' }}>
        {filtered.map(sup => {
          const catColor = categoryColors[sup.category] || { bg: 'rgba(255,255,255,0.05)', text: 'var(--text-secondary)' };
          return (
            <div
              key={sup.id}
              className="glass-card"
              style={{ padding: '1.5rem', cursor: 'pointer' }}
              onClick={() => setSelected(sup)}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                <span style={{ padding: '0.2rem 0.7rem', borderRadius: 'var(--radius-full)', background: catColor.bg, color: catColor.text, fontSize: '0.75rem', fontWeight: 600 }}>
                  {sup.category}
                </span>
                {sup.category === 'Clínico' ? <AlertCircle size={18} color="var(--accent-warning)" /> : <ShieldCheck size={18} color="var(--accent-success)" />}
              </div>

              <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '0.2rem' }}>{sup.name}</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1rem' }}>{sup.brand} · {sup.type}</p>

              {/* Macro pills */}
              <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
                <span style={pillStyle('#6366f1')}>{sup.kcalPer100} kcal</span>
                <span style={pillStyle('#ec4899')}>P: {sup.proteinG}g</span>
                <span style={pillStyle('#14b8a6')}>C: {sup.carbsG}g</span>
                <span style={pillStyle('#f59e0b')}>G: {sup.fatG}g</span>
              </div>

              <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>{sup.presentation} · {sup.targetAudience}</div>
            </div>
          );
        })}
        {filtered.length === 0 && (
          <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
            No se encontraron suplementos con ese término.
          </div>
        )}
      </div>

      {/* Detail Modal */}
      {selected && (
        <div
          style={{
            position: 'fixed', inset: 0, zIndex: 1000,
            background: 'rgba(0,0,0,0.7)',
            backdropFilter: 'blur(8px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: '1rem',
          }}
          onClick={() => setSelected(null)}
        >
          <div
            className="glass-panel"
            style={{ maxWidth: '600px', width: '100%', padding: '2rem', maxHeight: '90vh', overflowY: 'auto' }}
            onClick={e => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
              <div>
                <h2 className="text-gradient" style={{ fontSize: '1.5rem' }}>{selected.name}</h2>
                <p style={{ color: 'var(--text-muted)' }}>{selected.brand} · {selected.type}</p>
              </div>
              <button onClick={() => setSelected(null)} style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
                <X size={24} />
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
              {[
                { label: 'Energía', value: `${selected.kcalPer100} kcal/100mL`, color: '#6366f1' },
                { label: 'Proteínas', value: `${selected.proteinG} g/100mL`, color: '#ec4899' },
                { label: 'Carbohidratos', value: `${selected.carbsG} g/100mL`, color: '#14b8a6' },
                { label: 'Grasas', value: `${selected.fatG} g/100mL`, color: '#f59e0b' },
                { label: 'Fibra', value: `${selected.fiberG} g/100mL`, color: '#10b981' },
                { label: 'Presentación', value: selected.presentation, color: '#a78bfa' },
              ].map((item, i) => (
                <div key={i} style={{ padding: '1rem', borderRadius: 'var(--radius-md)', background: 'rgba(255,255,255,0.04)', borderLeft: `3px solid ${item.color}` }}>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '0.25rem' }}>{item.label}</div>
                  <div style={{ fontWeight: 600, color: item.color }}>{item.value}</div>
                </div>
              ))}
            </div>

            <div style={{ marginBottom: '1rem' }}>
              <h4 style={{ marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Sabores disponibles</h4>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {selected.flavor.map(f => <span key={f} style={pillStyle('#6366f1')}>{f}</span>)}
              </div>
            </div>

            <div>
              <h4 style={{ marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Usos clínicos indicados</h4>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {selected.clinicalUse.map(u => <span key={u} style={pillStyle('#14b8a6')}>{u}</span>)}
              </div>
            </div>

            <div style={{ marginTop: '1.5rem' }}>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                <strong style={{ color: 'var(--text-secondary)' }}>Indicado para:</strong> {selected.targetAudience}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function pillStyle(color: string) {
  return {
    padding: '0.2rem 0.6rem',
    borderRadius: 'var(--radius-full)',
    background: `${color}22`,
    color: color,
    fontSize: '0.75rem',
    fontWeight: 600,
    border: `1px solid ${color}44`,
  };
}
