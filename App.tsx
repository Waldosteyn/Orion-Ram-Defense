
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Scanner from './components/Scanner';
import SSDTMonitor from './components/SSDTMonitor';
import AnalysisPanel from './components/AnalysisPanel';
import Splashscreen from './components/Splashscreen';
import { ScanResult } from './types';
import { MOCK_SSDT } from './constants';
import { generateSpeech } from './services/geminiService';
import { playRawAudio, setGlobalMute } from './services/voiceService';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Cpu, Server, Activity, ShieldCheck, ShieldAlert } from 'lucide-react';

const memoryData = [
  { time: '00:00', usage: 32 },
  { time: '04:00', usage: 35 },
  { time: '08:00', usage: 48 },
  { time: '12:00', usage: 52 },
  { time: '16:00', usage: 41 },
  { time: '20:00', usage: 38 },
  { time: '24:00', usage: 34 },
];

const App: React.FC = () => {
  const [isBooting, setIsBooting] = useState(true);
  const [activeTab, setActiveTab] = useState('summary');
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [isOrionSpeaking, setIsOrionSpeaking] = useState(false);

  useEffect(() => {
    setGlobalMute(isMuted);
  }, [isMuted]);

  const handleBootComplete = async () => {
    setIsBooting(false);
    setIsOrionSpeaking(true);
    const audio = await generateSpeech("Orion Defense Agent online. Physical RAM scan ready. Baseline is stable.");
    if (audio) await playRawAudio(audio);
    setIsOrionSpeaking(false);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'summary':
        return (
          <div className="space-y-8 animate-in fade-in duration-1000">
            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard 
                title="Active Hooks" 
                value={MOCK_SSDT.filter(e => e.isHooked).length.toString()} 
                sub="Critical" 
                icon={<ShieldAlert className="text-red-500" />} 
                color="red"
              />
              <StatCard 
                title="RAM Usage" 
                value="4.2 GB" 
                sub="System Peak" 
                icon={<Cpu className="text-blue-500" />} 
                color="blue"
              />
              <StatCard 
                title="Last Scan" 
                value={scanResult ? 'Recent' : 'N/A'} 
                sub={scanResult?.timestamp ? new Date(scanResult.timestamp).toLocaleTimeString() : 'No data'} 
                icon={<Activity className="text-emerald-500" />} 
                color="emerald"
              />
              <StatCard 
                title="Health Status" 
                value={scanResult?.threatLevel === 'Critical' ? 'THREAT' : 'OPTIMAL'} 
                sub="Kernel Guard Active" 
                icon={<ShieldCheck className="text-indigo-500" />} 
                color="indigo"
              />
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 shadow-xl">
                <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                  <Server className="w-5 h-5 text-blue-500" />
                  Memory Load (24h)
                </h3>
                <div className="h-[250px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={memoryData}>
                      <defs>
                        <linearGradient id="colorUsage" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                      <XAxis dataKey="time" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                      <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px' }}
                        itemStyle={{ color: '#f8fafc' }}
                      />
                      <Area type="monotone" dataKey="usage" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorUsage)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 shadow-xl">
                <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                  <ShieldAlert className="w-5 h-5 text-amber-500" />
                  Threat Distribution
                </h3>
                <div className="h-[250px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={[
                      { name: 'Rootkits', count: scanResult?.threatLevel === 'Critical' ? 2 : 0 },
                      { name: 'Spyware', count: 0 },
                      { name: 'DKOM', count: 0 },
                      { name: 'Hooks', count: MOCK_SSDT.filter(e => e.isHooked).length },
                    ]}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                      <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                      <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px' }}
                        itemStyle={{ color: '#f8fafc' }}
                      />
                      <Bar dataKey="count" fill="#6366f1" radius={[4, 4, 0, 0]} barSize={40} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-indigo-600/10 border border-indigo-500/20 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-6 shadow-lg shadow-indigo-600/5">
              <div className="flex items-center gap-4">
                <div className="p-4 bg-indigo-600/20 rounded-2xl border border-indigo-500/20">
                  <Activity className="w-8 h-8 text-indigo-400" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white">System Heartbeat Monitor</h4>
                  <p className="text-sm text-slate-400">Continuous background polling disabled for performance. Manual scan recommended every 4 hours.</p>
                </div>
              </div>
              <button 
                onClick={() => setActiveTab('scanner')}
                className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold transition-all shadow-lg shadow-indigo-600/20 active:scale-95"
              >
                GOTO SCANNER
              </button>
            </div>
          </div>
        );
      case 'scanner':
        return <Scanner onScanComplete={setScanResult} setIsSpeaking={setIsOrionSpeaking} />;
      case 'ssdt':
        return <SSDTMonitor entries={MOCK_SSDT} />;
      case 'analysis':
        return <AnalysisPanel scanResult={scanResult} isOrionSpeaking={isOrionSpeaking} setIsOrionSpeaking={setIsOrionSpeaking} />;
      default:
        return null;
    }
  };

  return (
    <>
      {isBooting && <Splashscreen onComplete={handleBootComplete} />}
      <Layout 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        isMuted={isMuted} 
        setIsMuted={setIsMuted}
        isOrionSpeaking={isOrionSpeaking}
      >
        {renderContent()}
      </Layout>
    </>
  );
};

interface StatCardProps {
  title: string;
  value: string;
  sub: string;
  icon: React.ReactNode;
  color: 'red' | 'blue' | 'emerald' | 'indigo';
}

const StatCard: React.FC<StatCardProps> = ({ title, value, sub, icon, color }) => {
  const colorClasses = {
    red: 'bg-red-500/10 border-red-500/20 text-red-500',
    blue: 'bg-blue-500/10 border-blue-500/20 text-blue-500',
    emerald: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500',
    indigo: 'bg-indigo-500/10 border-indigo-500/20 text-indigo-500',
  };

  return (
    <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl flex flex-col justify-between hover:border-slate-700 transition-all group shadow-lg">
      <div className="flex justify-between items-start mb-4">
        <div className={`p-2 rounded-xl border ${colorClasses[color]}`}>
          {icon}
        </div>
        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{title}</span>
      </div>
      <div>
        <div className="text-3xl font-extrabold text-white tracking-tight">{value}</div>
        <div className="text-xs text-slate-500 font-semibold mt-1">{sub}</div>
      </div>
    </div>
  );
};

export default App;
