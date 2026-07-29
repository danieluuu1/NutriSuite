import React, { useState, useEffect } from 'react';
import type { TabType } from '../types';
import { 
  Pill, 
  Barcode, 
  Apple, 
  Stethoscope, 
  Syringe, 
  BarChart3, 
  Wifi, 
  WifiOff, 
  ShieldCheck
} from 'lucide-react';

interface NavbarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab }) => {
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

  const navItems: { id: TabType; label: string; icon: React.ReactNode }[] = [
    { id: 'supplements', label: 'Suplementos Nacionales', icon: <Pill className="w-4 h-4" /> },
    { id: 'barcode', label: 'Escáner & NOVA', icon: <Barcode className="w-4 h-4" /> },
    { id: 'composition', label: 'Tabla de Alimentos & Menús', icon: <Apple className="w-4 h-4" /> },
    { id: 'clinical', label: 'Evaluación Clínica & PES', icon: <Stethoscope className="w-4 h-4" /> },
    { id: 'enteral-parenteral', label: 'Enteral & Parenteral (NPT)', icon: <Syringe className="w-4 h-4" /> },
    { id: 'observatory', label: 'Observatorio Nacional', icon: <BarChart3 className="w-4 h-4" /> }
  ];

  return (
    <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Title */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('supplements')}>
            <div className="bg-gradient-to-tr from-emerald-500 to-teal-400 p-2 rounded-xl text-slate-950 font-bold shadow-md shadow-emerald-500/20">
              <Apple className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xl font-extrabold text-white tracking-tight">Nutri<span className="text-emerald-400">Suite</span></span>
                <span className="bg-emerald-500/10 text-emerald-400 text-xs font-semibold px-2 py-0.5 rounded-full border border-emerald-500/30">Nacional & Clínica</span>
              </div>
              <p className="text-[11px] text-slate-400 font-medium">Perú • Ecuador • INCAP • México</p>
            </div>
          </div>

          {/* Connection & Offline Status */}
          <div className="flex items-center space-x-3">
            <div className={`flex items-center space-x-1.5 text-xs font-medium px-3 py-1 rounded-full border ${
              isOnline 
                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' 
                : 'bg-amber-500/10 text-amber-400 border-amber-500/30'
            }`}>
              {isOnline ? (
                <>
                  <Wifi className="w-3.5 h-3.5" />
                  <span>En Línea</span>
                </>
              ) : (
                <>
                  <WifiOff className="w-3.5 h-3.5 animate-pulse" />
                  <span>Modo Offline Activo (IndexedDB)</span>
                </>
              )}
            </div>

            <div className="hidden md:flex items-center space-x-1 text-slate-400 text-xs bg-slate-800/80 px-2.5 py-1 rounded-md border border-slate-700">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Base Validada</span>
            </div>
          </div>

        </div>

        {/* Navigation Tabs */}
        <nav className="flex space-x-1 overflow-x-auto pb-2 scrollbar-none border-t border-slate-800/60 pt-2">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
                  isActive
                    ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20 font-bold'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/80'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
