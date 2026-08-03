import React, { useState } from 'react';
import { ScanBarcode, CheckCircle, AlertTriangle, Info, ShoppingCart, Plus, Trash2, ShieldAlert } from 'lucide-react';
import { BARCODE_DATABASE } from '../data/barcodeProducts';
import type { BarcodeProduct } from '../types';

const NOVA_INFO: Record<number, { label: string; color: string; description: string }> = {
  1: { label: 'Alimentos sin procesar o mínimamente procesados', color: '#10b981', description: 'Alimentos naturales o con mínimas modificaciones (ej. frutas, avena, verduras). Opción ideal.' },
  2: { label: 'Ingredientes culinarios procesados', color: '#14b8a6', description: 'Sustancias extraídas de alimentos naturales (ej. aceites, mantequilla, azúcar).' },
  3: { label: 'Alimentos procesados', color: '#f59e0b', description: 'Alimentos con sal, azúcar u otras sustancias añadidas. Consuma con moderación.' },
  4: { label: 'Alimentos ultra-procesados', color: '#ef4444', description: 'Formulaciones industriales con múltiples aditivos y edulcorantes. Reducir o evitar consumo.' },
};

export default function BarcodeScanner() {
  const [activeSubTab, setActiveSubTab] = useState<'scanner' | 'cart'>('scanner');
  const [barcodeInput, setBarcodeInput] = useState('');
  const [result, setResult] = useState<BarcodeProduct | null>(null);
  const [error, setError] = useState('');
  const [scanning, setScanning] = useState(false);

  // Shopping Cart for Vinculación con la Sociedad
  const [cart, setCart] = useState<{ product: BarcodeProduct; quantity: number }[]>([
    { product: BARCODE_DATABASE[0], quantity: 1 }, // Yogurt Griego (NOVA 1)
    { product: BARCODE_DATABASE[1], quantity: 2 }, // Ritz (NOVA 4)
    { product: BARCODE_DATABASE[2], quantity: 1 }, // Coca-Cola (NOVA 4)
  ]);

  const handleSearch = () => {
    setError('');
    setResult(null);
    const found = BARCODE_DATABASE.find(p => p.barcode === barcodeInput.trim());
    if (found) {
      setResult(found);
    } else {
      setError('Producto no encontrado en el catálogo. Prueba con uno de los accesos rápidos.');
    }
  };

  const simulateScan = (barcode: string) => {
    setScanning(true);
    setBarcodeInput(barcode);
    setTimeout(() => {
      setScanning(false);
      const found = BARCODE_DATABASE.find(p => p.barcode === barcode);
      if (found) setResult(found);
    }, 900);
  };

  const addToCart = (product: BarcodeProduct) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.barcode === product.barcode);
      if (existing) {
        return prev.map(item => item.product.barcode === product.barcode ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const removeFromCart = (barcode: string) => {
    setCart(prev => prev.filter(item => item.product.barcode !== barcode));
  };

  const updateQuantity = (barcode: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.product.barcode === barcode) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  // Cart Ultra-processed Calculation
  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const ultraProcessedItems = cart.filter(item => item.product.novaGroup === 4).reduce((sum, item) => sum + item.quantity, 0);
  const ultraProcessedPercentage = totalCartItems > 0 ? Math.round((ultraProcessedItems / totalCartItems) * 100) : 0;

  const nova = result ? NOVA_INFO[result.novaGroup] : null;

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

      {/* Header with Sub-tabs */}
      <div className="glass-panel" style={{ padding: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h2 style={{ fontSize: '1.75rem', marginBottom: '0.35rem' }} className="text-gradient">
              Escáner Nutricional & Carrito de Compras NOVA
            </h2>
            <p style={{ color: 'var(--text-secondary)' }}>
              Módulo de Vinculación con la Sociedad: Educación alimentaria, clasificación NOVA y cálculo de ultraprocesados en compras de supermercado (Supermaxi/Mi Comisariato).
            </p>
          </div>

          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button
              className={`tab-btn ${activeSubTab === 'scanner' ? 'active' : ''}`}
              onClick={() => setActiveSubTab('scanner')}
              style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
            >
              <ScanBarcode size={16} /> Escáner Individual
            </button>
            <button
              className={`tab-btn ${activeSubTab === 'cart' ? 'active' : ''}`}
              onClick={() => setActiveSubTab('cart')}
              style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', position: 'relative' }}
            >
              <ShoppingCart size={16} /> Carrito de Compras
              {totalCartItems > 0 && (
                <span style={{ padding: '0.1rem 0.4rem', borderRadius: 'var(--radius-full)', background: 'var(--accent-secondary)', color: 'white', fontSize: '0.7rem', fontWeight: 700 }}>
                  {totalCartItems}
                </span>
              )}
            </button>
          </div>
        </div>

        {activeSubTab === 'scanner' && (
          <div style={{ marginTop: '1.5rem' }}>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <div style={{ flex: 1, position: 'relative' }}>
                <ScanBarcode size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input
                  className="input-glass"
                  type="text"
                  placeholder="Ingresa o escanea el código de barras (EAN/UPC)..."
                  value={barcodeInput}
                  onChange={e => setBarcodeInput(e.target.value)}
                  style={{ paddingLeft: '2.75rem' }}
                  onKeyDown={e => e.key === 'Enter' && handleSearch()}
                />
              </div>
              <button className="btn-primary" onClick={handleSearch} style={{ whiteSpace: 'nowrap' }}>
                Buscar Alimento
              </button>
            </div>

            {/* Quick scan shortcuts */}
            <div style={{ marginTop: '1rem' }}>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '0.5rem' }}>Escanear producto de ejemplo:</p>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {BARCODE_DATABASE.map(p => (
                  <button
                    key={p.barcode}
                    onClick={() => simulateScan(p.barcode)}
                    style={{
                      padding: '0.35rem 0.8rem',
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
        )}
      </div>

      {/* SCANNER VIEW */}
      {activeSubTab === 'scanner' && (
        <>
          {scanning && (
            <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📷</div>
              <p style={{ color: 'var(--accent-primary)', fontWeight: 600 }}>Escaneando código de barras...</p>
            </div>
          )}

          {error && (
            <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', gap: '1rem', alignItems: 'center', borderColor: 'rgba(239,68,68,0.3)' }}>
              <AlertTriangle color="var(--accent-danger)" />
              <p style={{ color: 'var(--accent-danger)' }}>{error}</p>
            </div>
          )}

          {result && nova && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {/* Product Info */}
                <div className="glass-panel" style={{ padding: '1.5rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                    <div>
                      <h3 style={{ fontSize: '1.5rem', fontWeight: 700 }}>{result.name}</h3>
                      <p style={{ color: 'var(--text-muted)' }}>{result.brand} · {result.category}</p>
                    </div>
                    <button
                      className="btn-primary"
                      style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}
                      onClick={() => addToCart(result)}
                    >
                      <Plus size={14} /> Añadir al Carrito
                    </button>
                  </div>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', fontFamily: 'monospace' }}>
                    EAN: {result.barcode}
                  </p>
                </div>

                {/* NOVA Group Badge */}
                <div className="glass-panel" style={{ padding: '1.5rem', borderColor: `${nova.color}44` }}>
                  <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '0.75rem' }}>
                    <div style={{
                      width: '56px', height: '56px', borderRadius: '14px',
                      background: nova.color, display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '1.75rem', fontWeight: 800, color: 'white', flexShrink: 0,
                    }}>
                      {result.novaGroup}
                    </div>
                    <div>
                      <p style={{ fontWeight: 700, fontSize: '1.1rem', color: nova.color }}>Grupo NOVA {result.novaGroup}</p>
                      <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>{nova.label}</p>
                    </div>
                  </div>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{nova.description}</p>
                </div>

                {/* Warning Seals */}
                <div className="glass-panel" style={{ padding: '1.5rem', borderColor: result.warnings.length > 0 ? 'rgba(239,68,68,0.3)' : 'rgba(16,185,129,0.3)' }}>
                  <h4 style={{ color: result.warnings.length > 0 ? 'var(--accent-danger)' : 'var(--accent-success)', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    {result.warnings.length > 0 ? <AlertTriangle size={18} /> : <CheckCircle size={18} />}
                    {result.warnings.length > 0 ? 'Sellos de Advertencia Octogonales' : 'Sin sellos de advertencia'}
                  </h4>
                  {result.warnings.length > 0 ? (
                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                      {result.warnings.map(w => (
                        <span key={w} style={{ padding: '0.4rem 0.8rem', background: '#000', border: '2px solid #fff', color: '#fff', fontWeight: 800, fontSize: '0.75rem', borderRadius: '4px', textTransform: 'uppercase' }}>
                          {w}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Este producto cumple con los parámetros saludables de nutrientes críticos.</p>
                  )}
                </div>
              </div>

              {/* Right column: Nutrition table & Ingredients */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div className="glass-panel" style={{ padding: '1.5rem' }}>
                  <h4 style={{ marginBottom: '1rem', color: 'var(--text-secondary)' }}>Tabla de Composición (por 100g / 100ml)</h4>
                  {[
                    { l: 'Energía Total', v: `${result.calories100g} kcal`, c: '#6366f1' },
                    { l: 'Proteínas', v: `${result.protein100g} g`, c: '#818cf8' },
                    { l: 'Carbohidratos', v: `${result.carbs100g} g`, c: '#14b8a6' },
                    { l: 'Grasa Total', v: `${result.fat100g} g`, c: '#f59e0b' },
                    { l: 'Grasas Saturadas', v: `${result.saturatedFat100g} g`, c: '#f97316' },
                    { l: 'Sodio', v: `${result.sodium100g} mg`, c: '#ef4444' },
                  ].map(row => (
                    <div key={row.l} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0', borderBottom: '1px solid var(--glass-border)' }}>
                      <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{row.l}</span>
                      <span style={{ fontWeight: 600, color: row.c, fontSize: '0.9rem' }}>{row.v}</span>
                    </div>
                  ))}
                </div>

                <div className="glass-panel" style={{ padding: '1.5rem' }}>
                  <h4 style={{ marginBottom: '0.5rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Info size={16} /> Declaración de Ingredientes
                  </h4>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', lineHeight: 1.6 }}>
                    {result.ingredients.join(', ')}
                  </p>
                </div>
              </div>
            </div>
          )}
        </>
      )}

      {/* SHOPPING CART VIEW (VINCULACIÓN CON LA SOCIEDAD) */}
      {activeSubTab === 'cart' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '1.5rem', alignItems: 'flex-start' }}>

          {/* Cart Items List */}
          <div className="glass-panel" style={{ padding: '1.75rem' }}>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}>
              <ShoppingCart size={20} /> Productos en tu Compra de Supermercado
            </h3>

            {cart.length === 0 ? (
              <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                El carrito de compras está vacío. Vuelve al escáner para agregar productos.
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {cart.map(item => {
                  const itemNova = NOVA_INFO[item.product.novaGroup];
                  return (
                    <div key={item.product.barcode} className="glass-card" style={{ padding: '1rem 1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                        <div style={{ width: '36px', height: '36px', borderRadius: '8px', background: itemNova.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, color: '#fff' }}>
                          {item.product.novaGroup}
                        </div>
                        <div>
                          <h4 style={{ fontSize: '1rem', fontWeight: 600 }}>{item.product.name}</h4>
                          <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>{item.product.brand} · {itemNova.label.split(' ')[0]}</p>
                        </div>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(0,0,0,0.3)', borderRadius: 'var(--radius-full)', padding: '0.25rem 0.5rem' }}>
                          <button onClick={() => updateQuantity(item.product.barcode, -1)} style={{ background: 'none', border: 'none', color: 'var(--text-primary)', cursor: 'pointer', padding: '0 0.25rem' }}>-</button>
                          <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.product.barcode, 1)} style={{ background: 'none', border: 'none', color: 'var(--text-primary)', cursor: 'pointer', padding: '0 0.25rem' }}>+</button>
                        </div>

                        <button onClick={() => removeFromCart(item.product.barcode)} style={{ background: 'none', border: 'none', color: 'var(--accent-danger)', cursor: 'pointer' }}>
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Cart Summary & Ultra-processed % Diagnostic */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="glass-panel" style={{ padding: '1.75rem', borderColor: ultraProcessedPercentage > 50 ? 'rgba(239,68,68,0.4)' : 'rgba(16,185,129,0.4)' }}>
              <h3 style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>Diagnóstico de Compra</h3>

              {/* % Gauge */}
              <div style={{ textAlign: 'center', marginBottom: '1.25rem' }}>
                <div style={{ fontSize: '3rem', fontWeight: 800, color: ultraProcessedPercentage > 50 ? '#ef4444' : ultraProcessedPercentage > 25 ? '#f59e0b' : '#10b981', fontFamily: 'var(--font-heading)' }}>
                  {ultraProcessedPercentage}%
                </div>
                <div style={{ color: 'var(--text-secondary)', fontWeight: 600, fontSize: '0.9rem' }}>de productos Ultra-procesados (NOVA 4)</div>
              </div>

              {/* Bar */}
              <div style={{ height: '10px', borderRadius: '5px', background: 'var(--bg-tertiary)', overflow: 'hidden', marginBottom: '1.25rem' }}>
                <div style={{ height: '100%', width: `${ultraProcessedPercentage}%`, background: ultraProcessedPercentage > 50 ? '#ef4444' : ultraProcessedPercentage > 25 ? '#f59e0b' : '#10b981', transition: 'width 0.5s' }} />
              </div>

              {/* Feedback text */}
              {ultraProcessedPercentage > 50 ? (
                <div style={{ padding: '0.85rem', borderRadius: 'var(--radius-md)', background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', color: '#fca5a5', fontSize: '0.85rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <ShieldAlert size={20} style={{ flexShrink: 0 }} />
                  <span><strong>Alto consumo de ultraprocesados:</strong> Más de la mitad de tu compra contiene aditivos industriales. Te recomendamos sustituir por alimentos de Grupo NOVA 1.</span>
                </div>
              ) : (
                <div style={{ padding: '0.85rem', borderRadius: 'var(--radius-md)', background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.3)', color: '#6ee7b7', fontSize: '0.85rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <CheckCircle size={20} style={{ flexShrink: 0 }} />
                  <span><strong>Compra Saludable:</strong> La mayoría de tus alimentos son naturales o mínimamente procesados. ¡Excelente elección!</span>
                </div>
              )}
            </div>

            {/* Educational guide */}
            <div className="glass-panel" style={{ padding: '1.5rem' }}>
              <h4 style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '0.75rem' }}>Guía Educativa NOVA</h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', lineHeight: 1.6 }}>
                El sistema NOVA clasifica los alimentos según la extensión y el propósito del procesamiento industrial al que han sido sometidos. Evitar el consumo diario de NOVA 4 reduce el riesgo de enfermedades metabólicas.
              </p>
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
