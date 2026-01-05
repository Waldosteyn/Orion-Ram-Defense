
import React, { useState } from 'react';
import { ScanStatus, ProcessInfo, ScanResult } from '../types';
import { MOCK_PROCESSES, MOCK_SSDT } from '../constants';
import { generateSpeech, fastHeuristicAssessment } from '../services/geminiService';
import { playRawAudio } from '../services/voiceService';
import { CheckCircle2, ShieldAlert, Zap, Loader2, Trash2, Bug, Volume2, ShieldCheck, Eye, EyeOff, Sparkles, AlertTriangle, Info } from 'lucide-react';

interface ScannerProps {
  onScanComplete: (result: ScanResult) => void;
  setIsSpeaking: (speaking: boolean) => void;
}

const Scanner: React.FC<ScannerProps> = ({ onScanComplete, setIsSpeaking }) => {
  const [status, setStatus] = useState<ScanStatus>(ScanStatus.IDLE);
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState('');
  const [log, setLog] = useState<string[]>([]);
  const [threats, setThreats] = useState<ProcessInfo[]>([]);
  const [triageResult, setTriageResult] = useState<string | null>(null);

  const addLog = (msg: string) => setLog(prev => [...prev, `[${new Date().toLocaleTimeString()}] ${msg}`].slice(-8));

  const startScan = async () => {
    setStatus(ScanStatus.SCANNING);
    setProgress(0);
    setLog([]);
    setThreats([]);
    setTriageResult(null);
    
    const steps = [
      { msg: 'Initializing Orion Memory Driver...', p: 10 },
      { msg: 'Mapping Physical RAM to Virtual Space...', p: 25 },
      { msg: 'Step A: Querying EPROCESS list from Kernel API...', p: 40 },
      { msg: 'Step B: Brute-forcing RAW RAM for _EPROCESS pools...', p: 60 },
      { msg: 'Cross-View Analysis: Comparing results...', p: 75 },
      { msg: 'Scanning System Service Descriptor Table (SSDT)...', p: 90 },
      { msg: 'Scan complete. Running Flash Heuristics...', p: 100 },
    ];

    for (const step of steps) {
      setCurrentStep(step.msg);
      addLog(step.msg);
      for (let i = progress; i <= step.p; i += 2) {
        setProgress(i);
        await new Promise(r => setTimeout(r, 40));
      }
    }

    const detected = MOCK_PROCESSES.filter(p => !p.visibleInSystem);
    setThreats(detected);
    
    const result: ScanResult = {
      processes: MOCK_PROCESSES,
      ssdtEntries: MOCK_SSDT,
      malfindRegions: [
        { address: '0x1A4000', size: '4KB', protection: 'RWX', flags: ['UNLINKED', 'EXEC'], isSuspicious: true }
      ],
      threatLevel: detected.length > 0 ? 'Critical' : 'Low',
      timestamp: new Date().toISOString(),
    };

    if (detected.length > 0) {
      setStatus(ScanStatus.THREAT_DETECTED);
      // Fast Heuristic Triage (Gemini Flash)
      const triage = await fastHeuristicAssessment(result);
      setTriageResult(triage);

      setIsSpeaking(true);
      const speech = await generateSpeech("System compromise detected. Flash heuristics suggest active kernel evasion. Review unlinked processes immediately.");
      if (speech) await playRawAudio(speech);
      setIsSpeaking(false);
    } else {
      setStatus(ScanStatus.COMPLETED);
      setIsSpeaking(true);
      const speech = await generateSpeech("Physical RAM audit complete. Cross-view analysis confirms system integrity.");
      if (speech) await playRawAudio(speech);
      setIsSpeaking(false);
    }
    
    onScanComplete(result);
  };

  const handleQuarantine = async (pid: number) => {
    setThreats(prev => prev.filter(p => p.pid !== pid));
    addLog(`Quarantined malicious process PID: ${pid}`);
    
    setIsSpeaking(true);
    const speech = await generateSpeech(`Neutralizing threat PID ${pid}. Thread activity terminated.`);
    if (speech) await playRawAudio(speech);
    setIsSpeaking(false);

    if (threats.length <= 1) setStatus(ScanStatus.COMPLETED);
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-700">
      {/* Control Panel */}
      <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 backdrop-blur-sm relative overflow-hidden shadow-2xl">
        {status === ScanStatus.SCANNING && <div className="scan-line" />}
        
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-white mb-1">RAM Deep Scan</h2>
            <p className="text-slate-400">Direct physical memory audit bypassing OS abstraction.</p>
          </div>
          <button
            onClick={startScan}
            disabled={status === ScanStatus.SCANNING}
            className={`px-8 py-4 rounded-xl font-bold flex items-center gap-3 transition-all ${
              status === ScanStatus.SCANNING 
              ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
              : 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/20 active:scale-95'
            }`}
          >
            {status === ScanStatus.SCANNING ? <Loader2 className="animate-spin" /> : <Zap />}
            {status === ScanStatus.SCANNING ? 'AUDITING...' : 'START SYSTEM SCAN'}
          </button>
        </div>

        {/* Progress UI */}
        <div className="space-y-4">
          <div className="flex justify-between text-xs font-mono text-slate-400">
            <span>{currentStep || 'Ready to scan'}</span>
            <span>{progress}%</span>
          </div>
          <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden border border-slate-700">
            <div 
              className="h-full bg-gradient-to-r from-blue-600 to-indigo-400 transition-all duration-300" 
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Forensic Disclaimer - NEW */}
      {status === ScanStatus.THREAT_DETECTED && (
        <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-4 flex gap-4 items-start animate-in zoom-in-95 duration-300">
          <div className="p-2 bg-amber-500/20 rounded-lg text-amber-500">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] font-bold text-amber-500 uppercase tracking-widest mb-1">Forensic Safety Protocol</div>
            <p className="text-xs text-amber-200/80 leading-relaxed">
              <span className="font-bold text-amber-400">Please DO NOT Purge</span> flagged items until you have run a <span className="underline decoration-amber-500/50">Neural Analysis (Deep Scan)</span>. 
              Legitimate low-level components like anti-cheat modules or specialized hardware drivers may share behavioral signatures with rootkits. Purging them prematurely could cause system instability.
            </p>
          </div>
        </div>
      )}

      {/* X-Ray Cross-View Comparison */}
      {(status === ScanStatus.THREAT_DETECTED || status === ScanStatus.COMPLETED) && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
              <Eye className="w-3 h-3" /> System API Perspective
            </div>
            <div className="space-y-1.5">
              {MOCK_PROCESSES.filter(p => p.visibleInSystem).map(p => (
                <div key={p.pid} className="flex justify-between items-center p-2 bg-slate-800/30 rounded border border-slate-700/30 text-[10px] font-mono">
                  <span className="text-slate-300">{p.name}</span>
                  <span className="text-slate-500">PID: {p.pid}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-5 relative overflow-hidden">
            <div className="scan-line opacity-10" />
            <div className="flex items-center gap-2 mb-4 text-[10px] font-bold text-blue-400 uppercase tracking-widest">
              <EyeOff className="w-3 h-3" /> Physical RAM Reality
            </div>
            <div className="space-y-1.5">
              {MOCK_PROCESSES.map(p => (
                <div key={p.pid} className={`flex justify-between items-center p-2 rounded border text-[10px] font-mono ${p.visibleInSystem ? 'bg-slate-800/30 border-slate-700/30 text-slate-300' : 'bg-red-500/20 border-red-500/50 text-red-400 font-bold'}`}>
                  <span>{p.name}</span>
                  <div className="flex items-center gap-2">
                    {!p.visibleInSystem && <span className="bg-red-500 text-white px-1 rounded-[2px] text-[8px]">DECEPTION</span>}
                    <span>PID: {p.pid}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Flash Triage Summary */}
      {triageResult && status === ScanStatus.THREAT_DETECTED && (
        <div className="bg-blue-600/10 border border-blue-500/30 rounded-2xl p-4 flex gap-4 items-start animate-in fade-in slide-in-from-left-4">
          <div className="p-2 bg-blue-600/20 rounded-lg text-blue-400">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] font-bold text-blue-400 uppercase tracking-widest mb-1">Instant Flash Triage</div>
            <p className="text-sm text-slate-300 italic">"{triageResult}"</p>
          </div>
        </div>
      )}

      {/* Threat List */}
      {status === ScanStatus.THREAT_DETECTED && threats.length > 0 && (
        <div className="bg-red-950/10 border border-red-500/20 rounded-2xl p-6 shadow-xl">
          <div className="flex items-center gap-3 mb-6">
            <ShieldAlert className="w-6 h-6 text-red-500" />
            <h3 className="text-lg font-bold text-red-400">Deceptive Kernel Objects</h3>
          </div>
          
          <div className="space-y-3">
            {threats.map((t) => (
              <div key={t.pid} className="flex items-center justify-between p-4 bg-red-950/30 border border-red-500/20 rounded-xl">
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-mono text-white text-sm">{t.name}</span>
                    <span className="text-[10px] font-bold text-red-500">RISK: {t.riskScore}%</span>
                  </div>
                  <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-red-500" style={{ width: `${t.riskScore}%` }} />
                  </div>
                </div>
                <button 
                  onClick={() => handleQuarantine(t.pid)}
                  className="ml-6 px-4 py-2 bg-red-600 hover:bg-red-500 text-white rounded-lg text-xs font-bold transition-all shadow-lg shadow-red-900/20"
                >
                  PURGE
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Scanner;
