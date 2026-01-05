
import React from 'react';
import { ICONS } from '../constants';
import { Volume2, VolumeX, Activity } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isMuted: boolean;
  setIsMuted: (muted: boolean) => void;
  isOrionSpeaking: boolean;
}

const Layout: React.FC<LayoutProps> = ({ 
  children, 
  activeTab, 
  setActiveTab, 
  isMuted, 
  setIsMuted,
  isOrionSpeaking 
}) => {
  const menuItems = [
    { id: 'summary', label: 'Summary', icon: ICONS.Activity },
    { id: 'scanner', label: 'RAM Scanner', icon: ICONS.Search },
    { id: 'ssdt', label: 'SSDT Monitor', icon: ICONS.Layers },
    { id: 'analysis', label: 'Neural Analysis', icon: ICONS.Cpu },
  ];

  return (
    <div className="flex h-screen w-screen bg-[#020617] text-slate-200 overflow-hidden cyber-grid">
      {/* Sidebar */}
      <aside className="w-64 border-r border-slate-800 bg-[#020617]/80 backdrop-blur-md flex flex-col">
        <div className="p-6 border-b border-slate-800 flex items-center gap-3">
          <div className="p-2 bg-blue-600/20 border border-blue-500 rounded-lg">
            {ICONS.Shield}
          </div>
          <div>
            <h1 className="text-xl font-extrabold tracking-tighter text-white">ORION</h1>
            <p className="text-[10px] text-blue-400 font-bold uppercase tracking-widest">Aura Defense Agent</p>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                activeTab === item.id
                  ? 'bg-blue-600/10 border border-blue-500/50 text-blue-400'
                  : 'hover:bg-slate-800/50 text-slate-400 hover:text-slate-200'
              }`}
            >
              {item.icon}
              <span className="font-semibold">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-800">
          <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-bold text-slate-500">KERNEL STATUS</span>
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            </div>
            <p className="text-[10px] text-slate-400 font-mono">Build 10.0.19041</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-y-auto">
        <header className="h-16 border-b border-slate-800 bg-[#020617]/50 backdrop-blur-md px-8 flex items-center justify-between sticky top-0 z-20">
          <div className="flex items-center gap-4">
            <span className="text-slate-500">Dashboard</span>
            <span className="text-slate-700">/</span>
            <span className="text-blue-400 font-semibold">{menuItems.find(i => i.id === activeTab)?.label}</span>
          </div>
          
          <div className="flex items-center gap-6">
            {isOrionSpeaking && (
              <div className="flex items-center gap-2 px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full animate-pulse">
                <Activity className="w-3 h-3 text-blue-400" />
                <span className="text-[10px] text-blue-400 font-bold uppercase tracking-widest">Orion Speaking...</span>
              </div>
            )}

            <button 
              onClick={() => setIsMuted(!isMuted)}
              className={`p-2 rounded-lg border transition-all ${isMuted ? 'bg-slate-800 text-slate-500 border-slate-700' : 'bg-blue-600/10 text-blue-400 border-blue-500/30'}`}
              title={isMuted ? "Unmute Orion" : "Mute Orion"}
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>

            <div className="w-px h-8 bg-slate-800" />
            <div className="flex flex-col items-end">
              <span className="text-xs font-bold text-slate-500">UPTIME</span>
              <span className="text-xs font-mono">142:12:04</span>
            </div>
            <div className="w-px h-8 bg-slate-800" />
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center font-bold text-white shadow-lg shadow-blue-600/40">O</div>
              <span className="text-sm font-semibold">Admin</span>
            </div>
          </div>
        </header>

        <div className="p-8 flex-1">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
