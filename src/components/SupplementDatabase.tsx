import React, { useState } from 'react';
import {
  Search, Filter, ShieldCheck, AlertCircle, ShieldAlert, Check,
  ChevronDown, X, Info, Layers, Building2, Package, Sparkles, AlertTriangle, Droplets
} from 'lucide-react';
import { SUPPLEMENTS_DATABASE } from '../data/supplementsData';
import type { Supplement, HospitalArea, SupplementFormat, MolecularClassification } from '../types';

const HOSPITAL_AREAS: HospitalArea[] = [
  'Medicina Interna',
  'Cirugía',
  'UCI (Cuidados Intensivos)',
  'Oncología',
  'Unidad de Quemados',
  'Cuidados Intermedios',
  'Neonatología',
  'Ginecología',
  'Emergencias',
];

const BRANDS = ['Todos', 'Abbott', 'Nestlé', 'Fresenius Kabi', 'B. Braun'];

const MOLECULAR_TYPES: (MolecularClassification | 'Todos')[] = [
  'Todos',
  'Polimérica (Macronutrientes intactos)',
  'Modular (Nutriente único aislado)',
  'Oligomérica / Semi-elemental (Peptídica)',
];

const AGE_RANGES = ['Todas las edades', 'Pediátrico (<10 años)', 'Adultos (18-65 años)', 'Adulto Mayor (>65 años)'];

export default function SupplementDatabase() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBrand, setSelectedBrand] = useState<string>('Todos');
  const [selectedMolecular, setSelectedMolecular] = useState<string>('Todos');
  const [selectedAge, setSelectedAge] = useState<string>('Todas las edades');
  const [selectedFormat, setSelectedFormat] = useState<string>('Todos');
  
  // Hospital Immunological context
  const [selectedArea, setSelectedArea] = useState<HospitalArea>('Medicina Interna');
  const [isImmunocompromised, setIsImmunocompromised] = useState<boolean>(false);

  // Inverted Tags (Exclusions)
  const [exclusions, setExclusions] = useState({
    mustBeLactoseFree: false,
    mustBeGlutenFree: false,
    mustBeSoyProtein: false,
    mustBeEggFree: false,
    noArtificialSweeteners: false,
    noGastricIrritants: false,
  });

  const [selectedSupplement, setSelectedSupplement] = useState<Supplement | null>(null);

  // Commercial Serving Calculator Modal
  const [calcModalSup, setCalcModalSup] = useState<Supplement | null>(null);
  const [targetKcal, setTargetKcal] = useState<string>('1500');

  // Exclusion Filter Logic
  const filteredSupplements = SUPPLEMENTS_DATABASE.filter(sup => {
    // Search
    const matchSearch =
      sup.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sup.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sup.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sup.clinicalIndications.some(i => i.toLowerCase().includes(searchTerm.toLowerCase()));

    // Brand & Molecular & Age & Format
    const matchBrand = selectedBrand === 'Todos' || sup.brand === selectedBrand;
    const matchMol = selectedMolecular === 'Todos' || sup.molecularClassification === selectedMolecular;
    const matchAge = selectedAge === 'Todas las edades' || sup.ageRange === selectedAge || sup.ageRange === 'Todas las edades';
    const matchFormat = selectedFormat === 'Todos' || sup.format === selectedFormat;

    // Inverted Exclusion Filters
    if (exclusions.mustBeLactoseFree && !sup.isLactoseFree) return false;
    if (exclusions.mustBeGlutenFree && !sup.isGlutenFree) return false;
    if (exclusions.mustBeSoyProtein && !sup.isSoyProtein) return false;
    if (exclusions.mustBeEggFree && !sup.isEggFree) return false;
    if (exclusions.noArtificialSweeteners && sup.hasArtificialSweeteners) return false;
    if (exclusions.noGastricIrritants && sup.hasGastricIrritants) return false;

    return matchSearch && matchBrand && matchMol && matchAge && matchFormat;
  });

  // Immunological risk check for powders in critical areas
  const isCriticalArea = selectedArea === 'UCI (Cuidados Intensivos)' || selectedArea === 'Oncología' || selectedArea === 'Unidad de Quemados' || isImmunocompromised;

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

      {/* Header & Hospital Context Banner */}
      <div className="glass-panel" style={{ padding: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h2 style={{ fontSize: '1.75rem', marginBottom: '0.35rem' }} className="text-gradient">
              Catálogo Comercial & Base de Suplementos V3
            </h2>
            <p style={{ color: 'var(--text-secondary)' }}>
              Parámetros avanzados de disolución (osmolaridad), clasificación molecular (poliméricas/modulares) y seguridad inmunológica.
            </p>
          </div>

          {/* Hospital Context Selector */}
          <div className="glass-card" style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', minWidth: '320px', borderColor: isCriticalArea ? 'rgba(245, 158, 11, 0.4)' : 'var(--glass-border)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', fontWeight: 600, color: 'var(--accent-primary)' }}>
              <Building2 size={16} /> Entorno Hospitalario & Seguridad
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
              <select
                className="input-glass"
                style={{ padding: '0.4rem 0.75rem', fontSize: '0.85rem' }}
                value={selectedArea}
                onChange={e => setSelectedArea(e.target.value as HospitalArea)}
              >
                {HOSPITAL_AREAS.map(area => (
                  <option key={area} value={area}>{area}</option>
                ))}
              </select>
            </div>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', color: 'var(--text-secondary)', cursor: 'pointer', marginTop: '0.2rem' }}>
              <input
                type="checkbox"
                checked={isImmunocompromised}
                onChange={e => setIsImmunocompromised(e.target.checked)}
              />
              Paciente Inmunodeprimido (Alto Riesgo)
            </label>
          </div>
        </div>

        {/* Critical Area Infection Alert Banner */}
        {isCriticalArea && (
          <div style={{ marginTop: '1.25rem', padding: '1rem 1.25rem', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)', borderRadius: 'var(--radius-md)', display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
            <ShieldAlert size={22} color="#ef4444" style={{ flexShrink: 0 }} />
            <div style={{ fontSize: '0.875rem', color: '#fca5a5' }}>
              <strong>Alerta de Seguridad Inmunológica ({selectedArea}):</strong> Se requiere el uso preferente de fórmulas <strong>Líquidas estériles (RTH/RTD)</strong>. Las fórmulas en polvo exigen reconstitución con agua y elevan exponencialmente el riesgo de contaminación bacteriana cruzada.
            </div>
          </div>
        )}

        {/* Search & Main Selectors */}
        <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem', flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: '220px', position: 'relative' }}>
            <Search size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              type="text"
              className="input-glass"
              placeholder="Buscar por nombre, indicación clínica, marca (Abbott, B. Braun...)..."
              style={{ paddingLeft: '2.75rem' }}
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
          </div>

          <select className="input-glass" style={{ width: 'auto' }} value={selectedBrand} onChange={e => setSelectedBrand(e.target.value)}>
            {BRANDS.map(b => <option key={b} value={b}>{b === 'Todos' ? 'Todas las Marcas' : b}</option>)}
          </select>

          <select className="input-glass" style={{ width: 'auto' }} value={selectedMolecular} onChange={e => setSelectedMolecular(e.target.value)}>
            {MOLECULAR_TYPES.map(m => <option key={m} value={m}>{m === 'Todos' ? 'Todas las Clasificaciones' : m}</option>)}
          </select>

          <select className="input-glass" style={{ width: 'auto' }} value={selectedAge} onChange={e => setSelectedAge(e.target.value)}>
            {AGE_RANGES.map(a => <option key={a} value={a}>{a}</option>)}
          </select>
        </div>

        {/* Inverted Exclusion Tag Filters */}
        <div style={{ marginTop: '1.25rem', paddingTop: '1.25rem', borderTop: '1px solid var(--glass-border)' }}>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>
            Filtros de Exclusión (Tags Invertidos por Intolerancias y Químicos):
          </p>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {[
              { key: 'mustBeLactoseFree', label: '🚫 Sin Lactosa' },
              { key: 'mustBeGlutenFree', label: '🌾 Sin Gluten' },
              { key: 'mustBeSoyProtein', label: '🌱 Proteína de Soya' },
              { key: 'mustBeEggFree', label: '🥚 Sin Huevo' },
              { key: 'noArtificialSweeteners', label: '🧪 Sin Edulcorantes Artificiales' },
              { key: 'noGastricIrritants', label: '🛡️ Sin Irritantes Gástricos' },
            ].map(tag => {
              const active = exclusions[tag.key as keyof typeof exclusions];
              return (
                <button
                  key={tag.key}
                  onClick={() => setExclusions(prev => ({ ...prev, [tag.key]: !prev[tag.key as keyof typeof exclusions] }))}
                  style={{
                    padding: '0.35rem 0.85rem',
                    borderRadius: 'var(--radius-full)',
                    border: `1px solid ${active ? 'var(--accent-secondary)' : 'var(--glass-border)'}`,
                    background: active ? 'rgba(236, 72, 153, 0.15)' : 'transparent',
                    color: active ? 'var(--accent-secondary)' : 'var(--text-secondary)',
                    fontSize: '0.8rem',
                    fontWeight: 500,
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                  }}
                >
                  {tag.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Results Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          Mostrando <strong style={{ color: 'var(--text-primary)' }}>{filteredSupplements.length}</strong> suplementos
        </p>
      </div>

      {/* Supplements Cards Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.25rem' }}>
        {filteredSupplements.map(sup => {
          const isPowderInCriticalArea = sup.format === 'Polvo' && isCriticalArea;

          return (
            <div
              key={sup.id}
              className="glass-card"
              style={{
                padding: '1.5rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem',
                position: 'relative',
                border: isPowderInCriticalArea ? '1px solid rgba(239, 68, 68, 0.4)' : undefined,
              }}
            >
              {/* Card top badges */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <span style={{
                  padding: '0.2rem 0.65rem',
                  borderRadius: 'var(--radius-full)',
                  background: sup.molecularClassification.includes('Modular') ? 'rgba(245, 158, 11, 0.15)' : 'rgba(99, 102, 241, 0.15)',
                  color: sup.molecularClassification.includes('Modular') ? '#f59e0b' : '#818cf8',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                }}>
                  {sup.molecularClassification.split(' ')[0]}
                </span>

                <div style={{ display: 'flex', gap: '0.3rem' }}>
                  {sup.isHypertonic && (
                    <span title="Fórmula Hipertónica (>500 mOsm/L)" style={{ padding: '0.2rem 0.5rem', borderRadius: '4px', background: 'rgba(239,68,68,0.15)', color: '#ef4444', fontSize: '0.7rem', fontWeight: 700 }}>
                      mOsm High
                    </span>
                  )}
                  <span style={{ padding: '0.2rem 0.5rem', borderRadius: '4px', background: 'rgba(255,255,255,0.06)', color: 'var(--text-secondary)', fontSize: '0.75rem' }}>
                    {sup.format}
                  </span>
                </div>
              </div>

              {/* Title & Brand */}
              <div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.2rem' }}>{sup.name}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{sup.brand} · {sup.category}</p>
              </div>

              {/* Invalidation Alert if Powder in Critical Area */}
              {isPowderInCriticalArea && (
                <div style={{ padding: '0.5rem 0.75rem', borderRadius: 'var(--radius-md)', background: 'rgba(239, 68, 68, 0.15)', border: '1px solid rgba(239, 68, 68, 0.3)', color: '#ef4444', fontSize: '0.75rem', display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
                  <AlertTriangle size={14} style={{ flexShrink: 0 }} />
                  <span><strong>Riesgo de contaminación:</strong> No recomendado en {selectedArea}.</span>
                </div>
              )}

              {/* Portion & Caloric Density */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', padding: '0.75rem', borderRadius: 'var(--radius-md)', background: 'rgba(0,0,0,0.2)' }}>
                <div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.7rem' }}>Densidad Calórica</div>
                  <div style={{ fontWeight: 600, color: 'var(--accent-primary)', fontSize: '0.9rem' }}>{sup.caloricDensity} kcal/ml</div>
                </div>
                <div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.7rem' }}>Ración Comercial</div>
                  <div style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.85rem' }}>{sup.servingSize.split('(')[0]}</div>
                </div>
              </div>

              {/* Macro breakdown per serving */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
                  <span>Aporte por ración ({sup.caloriesPerServing} kcal):</span>
                </div>
                <div style={{ display: 'flex', gap: '0.4rem' }}>
                  <span style={macroBadgeStyle('#818cf8')}>Prot: {sup.proteinGramsPerServing}g</span>
                  <span style={macroBadgeStyle('#14b8a6')}>CHO: {sup.carbsGramsPerServing}g</span>
                  <span style={macroBadgeStyle('#f59e0b')}>Grasa: {sup.fatGramsPerServing}g</span>
                </div>
              </div>

              {/* Tags */}
              <div style={{ display: 'flex', gap: '0.3rem', flexWrap: 'wrap' }}>
                {sup.isLactoseFree && <span style={tagStyle('#10b981')}>Sin Lactosa</span>}
                {sup.isGlutenFree && <span style={tagStyle('#10b981')}>Sin Gluten</span>}
                {sup.isSoyProtein && <span style={tagStyle('#14b8a6')}>Soya</span>}
              </div>

              {/* Action Buttons */}
              <div style={{ marginTop: 'auto', display: 'flex', gap: '0.5rem', paddingTop: '0.75rem', borderTop: '1px solid var(--glass-border)' }}>
                <button
                  className="btn-secondary"
                  style={{ flex: 1, padding: '0.45rem', fontSize: '0.8rem' }}
                  onClick={() => setSelectedSupplement(sup)}
                >
                  Detalles Ficha
                </button>
                <button
                  className="btn-primary"
                  style={{ flex: 1, padding: '0.45rem', fontSize: '0.8rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.3rem' }}
                  onClick={() => { setCalcModalSup(sup); setTargetKcal('1500'); }}
                >
                  <Package size={14} /> Dosificar
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Full Detail Modal */}
      {selectedSupplement && (
        <div
          style={{
            position: 'fixed', inset: 0, zIndex: 1000,
            background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(8px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem',
          }}
          onClick={() => setSelectedSupplement(null)}
        >
          <div
            className="glass-panel"
            style={{ maxWidth: '680px', width: '100%', padding: '2rem', maxHeight: '90vh', overflowY: 'auto' }}
            onClick={e => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.25rem' }}>
              <div>
                <span style={{ fontSize: '0.8rem', color: 'var(--accent-primary)', fontWeight: 600 }}>{selectedSupplement.brand}</span>
                <h2 className="text-gradient" style={{ fontSize: '1.6rem' }}>{selectedSupplement.name}</h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{selectedSupplement.molecularClassification}</p>
              </div>
              <button onClick={() => setSelectedSupplement(null)} style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
                <X size={24} />
              </button>
            </div>

            {/* Osmolality Warning */}
            {selectedSupplement.isHypertonic && (
              <div style={{ padding: '0.75rem 1rem', background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: 'var(--radius-md)', marginBottom: '1rem', color: '#fca5a5', fontSize: '0.85rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <AlertTriangle size={18} color="#ef4444" style={{ flexShrink: 0 }} />
                <div>
                  <strong>Precaución Hipertónica ({selectedSupplement.osmolalityOsmolarity} mOsm/L):</strong> Al ser &gt;500 mOsm/L a nivel enteral directo puede causar diarrea osmótica severa. Se aconseja infusión lenta o dilución.
                </div>
              </div>
            )}

            {/* Grid Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem', marginBottom: '1.25rem' }}>
              {[
                { label: 'Densidad Calórica', val: `${selectedSupplement.caloricDensity} kcal/ml`, color: '#6366f1' },
                { label: 'Osmolaridad', val: `${selectedSupplement.osmolalityOsmolarity} mOsm/L`, color: selectedSupplement.isHypertonic ? '#ef4444' : '#10b981' },
                { label: 'Formato / Envase', val: `${selectedSupplement.format} (${selectedSupplement.containerVolumeMl}ml)`, color: '#ec4899' },
                { label: 'Proteína / Ración', val: `${selectedSupplement.proteinGramsPerServing} g`, color: '#818cf8' },
                { label: 'Carbohidratos', val: `${selectedSupplement.carbsGramsPerServing} g`, color: '#14b8a6' },
                { label: 'Grasas', val: `${selectedSupplement.fatGramsPerServing} g`, color: '#f59e0b' },
              ].map((st, i) => (
                <div key={i} style={{ padding: '0.75rem', borderRadius: 'var(--radius-md)', background: 'rgba(255,255,255,0.03)', borderLeft: `3px solid ${st.color}` }}>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>{st.label}</div>
                  <div style={{ fontWeight: 700, color: st.color, fontSize: '0.95rem' }}>{st.val}</div>
                </div>
              ))}
            </div>

            {/* Ingredients */}
            <div style={{ marginBottom: '1.25rem' }}>
              <h4 style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.35rem' }}>Ingredientes Completos</h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', lineHeight: 1.6 }}>{selectedSupplement.ingredientsList}</p>
            </div>

            {/* Clinical Indications */}
            <div style={{ marginBottom: '1.25rem' }}>
              <h4 style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.35rem' }}>Indicaciones Clínicas</h4>
              <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                {selectedSupplement.clinicalIndications.map(ind => (
                  <span key={ind} style={{ padding: '0.2rem 0.6rem', borderRadius: 'var(--radius-full)', background: 'rgba(99,102,241,0.15)', color: 'var(--accent-primary)', fontSize: '0.75rem' }}>{ind}</span>
                ))}
              </div>
            </div>

            {/* Flavors */}
            <div>
              <h4 style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.35rem' }}>Sabores</h4>
              <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                {selectedSupplement.flavors.map(f => (
                  <span key={f} style={{ padding: '0.2rem 0.6rem', borderRadius: 'var(--radius-full)', background: 'rgba(255,255,255,0.06)', color: 'var(--text-secondary)', fontSize: '0.75rem' }}>{f}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Commercial Servings Dosage Calculator Modal */}
      {calcModalSup && (
        <div
          style={{
            position: 'fixed', inset: 0, zIndex: 1000,
            background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(8px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem',
          }}
          onClick={() => setCalcModalSup(null)}
        >
          <div
            className="glass-panel"
            style={{ maxWidth: '520px', width: '100%', padding: '2rem' }}
            onClick={e => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
              <div>
                <h3 className="text-gradient" style={{ fontSize: '1.4rem' }}>Dosificación Comercial de Raciones</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{calcModalSup.name} ({calcModalSup.brand})</p>
              </div>
              <button onClick={() => setCalcModalSup(null)} style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
                <X size={22} />
              </button>
            </div>

            <div style={{ marginBottom: '1.25rem' }}>
              <label style={{ display: 'block', color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '0.35rem' }}>Objetivo Calórico a Prescribir (kcal/día)</label>
              <input
                className="input-glass"
                type="number"
                value={targetKcal}
                onChange={e => setTargetKcal(e.target.value)}
              />
            </div>

            {(() => {
              const target = parseFloat(targetKcal) || 0;
              if (target <= 0) return null;

              const containersNeeded = target / calcModalSup.caloriesPerServing;
              const roundedContainers = Math.ceil(containersNeeded);
              const totalMl = roundedContainers * calcModalSup.containerVolumeMl;
              const totalProt = roundedContainers * calcModalSup.proteinGramsPerServing;

              return (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', padding: '1.25rem', borderRadius: 'var(--radius-md)', background: 'rgba(99,102,241,0.08)', border: '1px solid rgba(99,102,241,0.2)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Envases / Raciones requeridas:</span>
                    <span style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--accent-primary)', fontFamily: 'var(--font-heading)' }}>
                      {roundedContainers} {calcModalSup.format === 'Polvo' ? 'latas/tomas' : 'frascos/botellas'}
                    </span>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: 'var(--text-muted)', paddingTop: '0.5rem', borderTop: '1px solid var(--glass-border)' }}>
                    <span>Volumen total infundido: <strong>{totalMl} ml/día</strong></span>
                    <span>Aporte de Proteína: <strong style={{ color: '#818cf8' }}>{totalProt.toFixed(1)} g/día</strong></span>
                  </div>
                </div>
              );
            })()}

            <button className="btn-primary" style={{ width: '100%', marginTop: '1.25rem' }} onClick={() => setCalcModalSup(null)}>
              Confirmar Prescripción
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

function macroBadgeStyle(color: string) {
  return {
    padding: '0.2rem 0.5rem',
    borderRadius: 'var(--radius-sm)',
    background: `${color}15`,
    color: color,
    fontSize: '0.75rem',
    fontWeight: 600,
  };
}

function tagStyle(color: string) {
  return {
    padding: '0.15rem 0.5rem',
    borderRadius: 'var(--radius-full)',
    background: `${color}15`,
    color: color,
    fontSize: '0.7rem',
    fontWeight: 500,
  };
}
