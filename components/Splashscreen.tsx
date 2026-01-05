
import React, { useEffect, useState } from 'react';
import { Shield, Lock, Terminal, Cpu } from 'lucide-react';

interface SplashscreenProps {
  onComplete: () => void;
}

const Splashscreen: React.FC<SplashscreenProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState('Initializing Kernel...');
  const [logs, setLogs] = useState<string[]>([]);

  const bootLogs = [
    'Loading Orion Core v4.2.0...',
    'Mounting physical RAM drivers...',
    'Scanning SSDT baselines...',
    'Establishing neural bridge to Aura...',
    'Initializing Cross-View Analysis Engine...',
    'Bypassing OS abstraction layer...',
    'Orion Defense Agent Online.'
  ];

  useEffect(() => {
    let currentLogIndex = 0;
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 800);
          return 100;
        }
        
        // Update logs based on progress
        const logThreshold = (currentLogIndex + 1) * (100 / bootLogs.length);
        if (prev >= logThreshold && currentLogIndex < bootLogs.length) {
          setLogs(prevLogs => [...prevLogs, bootLogs[currentLogIndex]]);
          setStatus(bootLogs[currentLogIndex]);
          currentLogIndex++;
        }
        
        return prev + 1.5;
      });
    }, 40);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[100] bg-[#020617] flex flex-col items-center justify-center p-6 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 cyber-grid opacity-30"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600/10 blur-[120px] rounded-full"></div>
      
      <div className="relative z-10 w-full max-w-md flex flex-col items-center">
        {/* Animated Shield Logo */}
        <div className="relative mb-12">
          <div className="absolute inset-0 bg-blue-500 blur-2xl opacity-20 animate-pulse"></div>
          <div className="relative p-6 bg-slate-900 border border-blue-500/50 rounded-3xl shadow-2xl shadow-blue-900/40">
            <Shield className="w-20 h-20 text-blue-500 animate-[bounce_3s_infinite]" />
          </div>
        </div>

        {/* Brand */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-extrabold tracking-[0.2em] text-white mb-2">ORION</h1>
          <div className="flex items-center justify-center gap-2">
            <div className="h-[1px] w-8 bg-blue-500/50"></div>
            <p className="text-blue-400 text-xs font-bold uppercase tracking-widest">Aura Defense Agent</p>
            <div className="h-[1px] w-8 bg-blue-500/50"></div>
          </div>
        </div>

        {/* Progress Section */}
        <div className="w-full space-y-3 mb-8">
          <div className="flex justify-between text-[10px] font-mono font-bold text-slate-500 tracking-wider">
            <span>{status.toUpperCase()}</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="h-1.5 w-full bg-slate-900 rounded-full border border-slate-800 overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-blue-600 via-indigo-400 to-blue-400 transition-all duration-100 ease-out"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Terminal Simulation */}
        <div className="w-full bg-black/40 border border-slate-800 rounded-xl p-4 font-mono text-[10px] leading-relaxed h-32 overflow-hidden shadow-inner">
          {logs.map((log, i) => (
            <div key={i} className="text-blue-400/80 mb-1 flex gap-2">
              <span className="text-slate-600">[OK]</span>
              <span>{log}</span>
            </div>
          ))}
          <div className="text-white animate-pulse">_</div>
        </div>
      </div>

      {/* Footer Decals */}
      <div className="absolute bottom-10 left-10 flex items-center gap-4 text-slate-600 opacity-50">
        <Cpu className="w-4 h-4" />
        <span className="text-[10px] font-mono tracking-tighter">RAM_AUDIT_ENABLED</span>
      </div>
      <div className="absolute bottom-10 right-10 flex items-center gap-4 text-slate-600 opacity-50">
        <span className="text-[10px] font-mono tracking-tighter">SECURE_BOOT_v2</span>
        <Lock className="w-4 h-4" />
      </div>
    </div>
  );
};

export default Splashscreen;
