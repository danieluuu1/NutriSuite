import React, { useState } from 'react';
import { ScanBarcode, CheckCircle, AlertTriangle, Info, X } from 'lucide-react';

interface BarcodeProduct {
  barcode: string;
  name: string;
  brand: string;
  category: string;
  novaGroup: 1 | 2 | 3 | 4;
  warnings: string[];
  nutritionPer100: {
    energy: number;
    fat: number;
    saturatedFat: number;
    carbs: number;
    sugars: number;
    fiber: number;
    protein: number;
    sodium: number;
  };
  ingredients: string;
}

const BARCODE_DB: BarcodeProduct[] = [
  {
    barcode: '7750101001234',
    name: 'Yogurt Griego Natural 0% Grasa',
    brand: 'Toni / Alpina',
    category: 'Lácteos',
    novaGroup: 1,
    warnings: [],
    nutritionPer100: { energy: 59, fat: 0.2, saturatedFat: 0.1, carbs: 3.6, sugars: 3.6, fiber: 0, protein: 10.0, sodium: 36 },
    ingredients: 'Leche descremada, cultivos lácticos activos (L. bulgaricus, S. thermophilus).',
  },
  {
    barcode: '7750101005678',
    name: 'Galletas Ritz Clásicas',
    brand: 'Nabisco / Mondelez',
    category: 'Snacks',
    novaGroup: 4,
    warnings: ['Exceso de sodio', 'Exceso de grasas saturadas', 'Contiene grasas trans'],
    nutritionPer100: { energy: 483, fat: 21.0, saturatedFat: 9.0, carbs: 67.0, sugars: 7.0, fiber: 1.5, protein: 7.0, sodium: 680 },
    ingredients: 'Harina de trigo enriquecida, aceites vegetales parcialmente hidrogenados (trans), sal, jarabe de maíz, extracto de malta de cebada, bicarbonato de amonio.',
  },
  {
    barcode: '7750102009876',
    name: 'Coca-Cola Original',
    brand: 'The Coca-Cola Company',
    category: 'Bebidas',
    novaGroup: 4,
    warnings: ['Exceso de azúcar', 'Alto en calorías vacías'],
    nutritionPer100: { energy: 42, fat: 0, saturatedFat: 0, carbs: 10.6, sugars: 10.6, fiber: 0, protein: 0, sodium: 10 },
    ingredients: 'Agua carbonatada, azúcar, colorante (E150d), ácido fosfórico, aromas naturales, cafeína.',
  },
  {
    barcode: '7750103001122',
    name: 'Avena Quaker Tradicional',
    brand: 'Quaker / PepsiCo',
    category: 'Cereales',
    novaGroup: 2,
    warnings: [],
    nutritionPer100: { energy: 373, fat: 7.0, saturatedFat: 1.4, carbs: 65.0, sugars: 1.0, fiber: 10.0, protein: 13.7, sodium: 3 },
    ingredients: 'Avena integral 100%.',
  },
  {
    barcode: '7750104003344',
    name: 'Hot Dog de Pollo',
    brand: 'Plumrose / Pronaca',
    category: 'Embutidos',
    novaGroup: 4,
    warnings: ['Exceso de sodio', 'Alto en grasas saturadas', 'Contiene nitritos'],
    nutritionPer100: { energy: 240, fat: 19.0, saturatedFat: 6.0, carbs: 4.0, sugars: 1.5, fiber: 0, protein: 12.0, sodium: 890 },
    ingredients: 'Carne de pollo (65%), agua, proteína de soya texturizada, fécula de maíz, sal, azúcar, especias, nitritos de sodio (E250), eritorbato de sodio.',
  },
];

const NOVA_INFO: Record<number, { label: string; color: string; description: string }> = {
  1: { label: 'Alimentos sin procesar o mínimamente procesados', color: '#10b981', description: 'Alimentos naturales o con mínimas modificaciones. Opción ideal.' },
  2: { label: 'Ingredientes culinarios procesados', color: '#14b8a6', description: 'Sustancias extraídas de alimentos naturales. Usados en cocina.' },
  3: { label: 'Alimentos procesados', color: '#f59e0b', description: 'Alimentos con sal, azúcar u otras sustancias añadidas. Consuma con moderación.' },
  4: { label: 'Alimentos ultra-procesados', color: '#ef4444', description: 'Formulaciones industriales con múltiples aditivos. Consumo ocasional.' },
};

export default function BarcodeScanner() {
  const [barcodeInput, setBarcodeInput] = useState('');
  const [result, setResult] = useState<BarcodeProduct | null>(null);
  const [error, setError] = useState('');
  const [scanning, setScanning] = useState(false);

  const handleSearch = () => {
    setError('');
    setResult(null);
    const found = BARCODE_DB.find(p => p.barcode === barcodeInput.trim());
    if (found) {
      setResult(found);
    } else {
      setError('Producto no encontrado en la base de datos. Intenta con uno de los códigos de ejemplo.');
    }
  };

  const simulateScan = (barcode: string) => {
    setScanning(true);
    setBarcodeInput(barcode);
    setTimeout(() => {
      setScanning(false);
      const found = BARCODE_DB.find(p => p.barcode === barcode);
      if (found) setResult(found);
    }, 1200);
  };

  const nova = result ? NOVA_INFO[result.novaGroup] : null;

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

      {/* Header */}
      <div className="glass-panel" style={{ padding: '2rem' }}>
        <h2 style={{ fontSize: '1.75rem', marginBottom: '0.35rem' }} className="text-gradient">
          Escáner Nutricional
        </h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
          Escanea o ingresa el código de barras de un alimento para ver su etiquetado nutricional, ingredientes y clasificación NOVA.
        </p>

        <div style={{ display: 'flex', gap: '1rem' }}>
          <div style={{ flex: 1, position: 'relative' }}>
            <ScanBarcode size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              className="input-glass"
              type="text"
              placeholder="Ingresa el código de barras..."
              value={barcodeInput}
              onChange={e => setBarcodeInput(e.target.value)}
              style={{ paddingLeft: '2.75rem' }}
              onKeyDown={e => e.key === 'Enter' && handleSearch()}
            />
          </div>
          <button className="btn-primary" onClick={handleSearch} style={{ whiteSpace: 'nowrap' }}>
            Buscar
          </button>
        </div>

        {/* Quick scan demos */}
        <div style={{ marginTop: '1rem' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '0.5rem' }}>Escanear ejemplo rápido:</p>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {BARCODE_DB.map(p => (
              <button
                key={p.barcode}
                onClick={() => simulateScan(p.barcode)}
                style={{
                  padding: '0.3rem 0.8rem',
                  borderRadius: 'var(--radius-full)',
                  border: '1px solid var(--glass-border)',
                  background: 'transparent',
                  color: 'var(--text-secondary)',
                  fontSize: '0.8rem',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                }}
              >
                {p.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Scanner animation */}
      {scanning && (
        <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem', animation: 'fadeIn 0.5s ease infinite alternate' }}>📷</div>
          <p style={{ color: 'var(--accent-primary)', fontWeight: 500 }}>Escaneando código de barras...</p>
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', gap: '1rem', alignItems: 'center', borderColor: 'rgba(239, 68, 68, 0.3)' }}>
          <AlertTriangle color="var(--accent-danger)" />
          <p style={{ color: 'var(--accent-danger)' }}>{error}</p>
        </div>
      )}

      {/* Result */}
      {result && nova && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>

          {/* Left column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {/* Product header */}
            <div className="glass-panel" style={{ padding: '1.5rem' }}>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>{result.name}</h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>{result.brand} · {result.category}</p>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', fontFamily: 'monospace' }}>
                EAN/UPC: {result.barcode}
              </p>
            </div>

            {/* NOVA */}
            <div className="glass-panel" style={{ padding: '1.5rem', borderColor: `${nova.color}44` }}>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '0.75rem' }}>
                <div style={{
                  width: '52px', height: '52px', borderRadius: '12px',
                  background: nova.color, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.5rem', fontWeight: 800, color: 'white', flexShrink: 0,
                }}>
                  {result.novaGroup}
                </div>
                <div>
                  <p style={{ fontWeight: 700, fontSize: '1rem', color: nova.color }}>Grupo NOVA {result.novaGroup}</p>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>{nova.label}</p>
                </div>
              </div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{nova.description}</p>
            </div>

            {/* Warnings */}
            {result.warnings.length > 0 && (
              <div className="glass-panel" style={{ padding: '1.5rem', borderColor: 'rgba(239, 68, 68, 0.3)' }}>
                <h4 style={{ color: 'var(--accent-danger)', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <AlertTriangle size={18} /> Sellos de Advertencia
                </h4>
                {result.warnings.map((w, i) => (
                  <div key={i} style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', padding: '0.5rem 0', borderBottom: '1px solid var(--glass-border)' }}>
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--accent-danger)', flexShrink: 0 }} />
                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{w}</span>
                  </div>
                ))}
              </div>
            )}
            {result.warnings.length === 0 && (
              <div className="glass-panel" style={{ padding: '1.5rem', borderColor: 'rgba(16, 185, 129, 0.3)' }}>
                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                  <CheckCircle size={24} color="var(--accent-success)" />
                  <p style={{ color: 'var(--accent-success)', fontWeight: 500 }}>Sin sellos de advertencia</p>
                </div>
              </div>
            )}
          </div>

          {/* Right column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {/* Nutrition table */}
            <div className="glass-panel" style={{ padding: '1.5rem' }}>
              <h4 style={{ marginBottom: '1rem', color: 'var(--text-secondary)' }}>Información Nutricional <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>(por 100g/100ml)</span></h4>
              {([
                ['Energía', `${result.nutritionPer100.energy} kcal`, '#6366f1'],
                ['Grasa total', `${result.nutritionPer100.fat} g`, '#f59e0b'],
                ['- Grasas saturadas', `${result.nutritionPer100.saturatedFat} g`, '#f97316'],
                ['Carbohidratos', `${result.nutritionPer100.carbs} g`, '#14b8a6'],
                ['- Azúcares', `${result.nutritionPer100.sugars} g`, '#ec4899'],
                ['Fibra', `${result.nutritionPer100.fiber} g`, '#10b981'],
                ['Proteínas', `${result.nutritionPer100.protein} g`, '#818cf8'],
                ['Sodio', `${result.nutritionPer100.sodium} mg`, '#ef4444'],
              ] as [string, string, string][]).map(([label, value, color]) => (
                <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0', borderBottom: '1px solid var(--glass-border)', alignItems: 'center' }}>
                  <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{label}</span>
                  <span style={{ fontWeight: 600, color, fontSize: '0.9rem' }}>{value}</span>
                </div>
              ))}
            </div>

            {/* Ingredients */}
            <div className="glass-panel" style={{ padding: '1.5rem' }}>
              <h4 style={{ marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}>
                <Info size={18} /> Ingredientes
              </h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', lineHeight: 1.7 }}>{result.ingredients}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
