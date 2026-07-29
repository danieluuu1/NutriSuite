import React, { useState, useEffect } from 'react';
import { Activity, ScanBarcode, Database, Stethoscope, Syringe, Globe, Wifi, WifiOff } from 'lucide-react';

type TabType = 'supplements' | 'barcode' | 'composition' | 'clinical' | 'enteral-parenteral' | 'observatory';
import SupplementDatabase from './components/SupplementDatabase';
import BarcodeScanner from './components/BarcodeScanner';
import FoodCompositionPlanner from './components/FoodCompositionPlanner';
import ClinicalAssessmentPES from './components/ClinicalAssessmentPES';
import EnteralParenteralCalculator from './components/EnteralParenteralCalculator';
import NationalObservatory from './components/NationalObservatory';

function App() {
  const [activeTab, setActiveTab] = useState<TabType>('supplements');
  const [isOnline, setIsOnline] = useState<boolean>(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const tabs: { id: TabType; label: string; icon: React.ReactNode }[] = [
    { id: 'supplements', label: 'Suplementos', icon: <Database size={16} /> },
    { id: 'barcode', label: 'Escáner NOVA', icon: <ScanBarcode size={16} /> },
    { id: 'composition', label: 'Requerimientos', icon: <Activity size={16} /> },
    { id: 'clinical', label: 'Clínica ABCD', icon: <Stethoscope size={16} /> },
    { id: 'enteral-parenteral', label: 'NPT / Enteral', icon: <Syringe size={16} /> },
    { id: 'observatory', label: 'Observatorio', icon: <Globe size={16} /> },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'supplements': return <SupplementDatabase />;
      case 'barcode': return <BarcodeScanner />;
      case 'composition': return <FoodCompositionPlanner />;
      case 'clinical': return <ClinicalAssessmentPES />;
      case 'enteral-parenteral': return <EnteralParenteralCalculator />;
      case 'observatory': return <NationalObservatory />;
      default: return null;
    }
  };

  return (
    <div className="app-container">
      {/* Top Navigation */}
      <header className="header animate-fade-in">
        <div className="brand">
          <div className="brand-icon">
            <Activity size={22} />
          </div>
          <div>
            <h1 style={{ fontSize: '1.4rem', lineHeight: 1.1 }}>NutriSuite</h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>Nacional & Clínica · Ecuador</p>
          </div>
        </div>

        <nav className="tabs-container" style={{ flex: 1, margin: '0 2rem' }}>
          {tabs.map(tab => (
            <button
              key={tab.id}
              className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
              style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </nav>

        <div
          className="glass-card"
          style={{
            padding: '0.45rem 1rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.45rem',
            color: isOnline ? 'var(--accent-success)' : 'var(--text-muted)',
            flexShrink: 0,
          }}
        >
          {isOnline ? <Wifi size={14} /> : <WifiOff size={14} />}
          <span style={{ fontSize: '0.8rem', fontWeight: 500 }}>
            {isOnline ? 'Online' : 'Offline'}
          </span>
        </div>
      </header>

      {/* Main Content */}
      <main key={activeTab} className="animate-fade-in">
        {renderContent()}
      </main>

      {/* Footer */}
      <footer style={{ textAlign: 'center', padding: '1rem 0', color: 'var(--text-muted)', fontSize: '0.8rem', borderTop: '1px solid var(--glass-border)' }}>
        NutriSuite v1.0 · Plataforma Integral de Nutrición Clínica y Epidemiológica · Ecuador
      </footer>
    </div>
  );
}

export default App;
