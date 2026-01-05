
import React, { useState } from 'react';
import { ScanResult } from '../types';
import { analyzeScanResults, generateSpeech } from '../services/geminiService';
import { playRawAudio } from '../services/voiceService';
import { Brain, Sparkles, MessageSquare, Loader2, Volume2, ShieldAlert } from 'lucide-react';

interface AnalysisPanelProps {
  scanResult: ScanResult | null;
  isOrionSpeaking: boolean;
  setIsOrionSpeaking: (speaking: boolean) => void;
}

const AnalysisPanel: React.FC<AnalysisPanelProps> = ({ scanResult, isOrionSpeaking, setIsOrionSpeaking }) => {
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [tier, setTier] = useState<'flash' | 'pro' | null>(null);

  const performAudit = async (modelTier: 'pro') => {
    if (!scanResult) return;
    setLoading(true);
    setTier(modelTier);
    const result = await analyzeScanResults(scanResult);
    setAnalysis(result);
    setLoading(false);
    
    setIsOrionSpeaking(true);
    const speech = await generateSpeech("Deep forensic audit complete. Reviewing kernel module integrity and hook origins.");
    if (speech) await playRawAudio(speech);
    setIsOrionSpeaking(false);
  };

  const speakAnalysis = async () => {
    if (!analysis) return;
    setIsOrionSpeaking(true);
    const summaryLines = analysis.split('\n');
    const speech = await generateSpeech(summaryLines[0] + ". " + (summaryLines.find(l => l.includes('Verdict')) || ""));
    if (speech) await playRawAudio(speech);
    setIsOrionSpeaking(false);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-8 text-center relative overflow-hidden shadow-2xl">
        <div className="w-16 h-16 bg-indigo-600/10 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-indigo-500/20 shadow-lg shadow-indigo-600/10">
          <Brain className="w-8 h-8 text-indigo-400" />
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">Neural Forensic Core</h2>
        <p className="text-slate-400 max-w-lg mx-auto mb-8 text-sm">
          Run a comprehensive deep-dive into physical RAM structures. This process uses Gemini 3 Pro to verify potential false positives.
        </p>
        
        {!analysis && !loading && (
          <button
            onClick={() => performAudit('pro')}
            disabled={!scanResult}
            className={`px-8 py-4 rounded-xl font-bold flex items-center gap-3 mx-auto transition-all ${
              !scanResult 
              ? 'bg-slate-800 text-slate-600 cursor-not-allowed' 
              : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-xl shadow-indigo-600/30'
            }`}
          >
            <ShieldAlert className="w-5 h-5" />
            DOUBLE CHECK ANALYSIS (PRO)
          </button>
        )}

        {loading && (
          <div className="flex flex-col items-center gap-4 py-4">
            <Loader2 className="w-10 h-10 text-indigo-400 animate-spin" />
            <p className="text-indigo-400 font-mono text-xs animate-pulse tracking-widest uppercase">Invoking Pro Neural Processor...</p>
          </div>
        )}
      </div>

      {analysis && (
        <div className="bg-slate-900/80 border border-indigo-500/20 rounded-2xl p-8 backdrop-blur-md relative shadow-2xl">
          <div className="flex items-center justify-between mb-6 pb-6 border-b border-slate-800">
            <div className="flex items-center gap-3">
              <Sparkles className="w-5 h-5 text-indigo-400" />
              <h3 className="text-xl font-bold text-white m-0 tracking-tight">Forensic Deep-Check Report</h3>
            </div>
            <button 
              onClick={speakAnalysis}
              disabled={isOrionSpeaking}
              className={`p-3 rounded-xl border transition-all ${isOrionSpeaking ? 'bg-indigo-600/20 border-indigo-500 text-indigo-400' : 'bg-slate-800 hover:bg-slate-700 text-blue-400 border-slate-700'}`}
            >
              <Volume2 className={`w-5 h-5 ${isOrionSpeaking ? 'animate-pulse' : ''}`} />
            </button>
          </div>
          <div className="text-slate-300 text-sm leading-relaxed space-y-4 max-w-none prose prose-invert prose-indigo">
            {analysis.split('\n').map((line, i) => (
              <p key={i} className="mb-2 last:mb-0">{line}</p>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AnalysisPanel;
