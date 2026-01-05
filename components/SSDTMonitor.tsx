
import React from 'react';
import { SSDTEntry } from '../types';
import { ICONS } from '../constants';
import { AlertCircle, ShieldCheck } from 'lucide-react';

interface SSDTMonitorProps {
  entries: SSDTEntry[];
}

const SSDTMonitor: React.FC<SSDTMonitorProps> = ({ entries }) => {
  return (
    <div className="space-y-6">
      <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6">
        <h2 className="text-xl font-bold text-white mb-4">SSDT Hooks Monitor</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-slate-500 text-xs font-bold uppercase tracking-wider">
                <th className="py-4 px-4">System Function</th>
                <th className="py-4 px-4">Current Address</th>
                <th className="py-4 px-4">Original Address</th>
                <th className="py-4 px-4">Module Source</th>
                <th className="py-4 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {entries.map((entry, i) => (
                <tr key={i} className={`group hover:bg-slate-800/30 transition-colors ${entry.isHooked ? 'bg-red-950/10' : ''}`}>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-2 h-2 rounded-full ${entry.isHooked ? 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.5)]' : 'bg-green-500'}`} />
                      <span className="font-mono text-sm text-slate-300">{entry.functionName}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 font-mono text-xs text-slate-400">
                    <span className={entry.isHooked ? 'text-red-400 font-bold' : ''}>{entry.address}</span>
                  </td>
                  <td className="py-4 px-4 font-mono text-xs text-slate-500">
                    {entry.originalAddress}
                  </td>
                  <td className="py-4 px-4">
                    <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase ${entry.isHooked ? 'bg-red-500/20 text-red-400 border border-red-500/30' : 'bg-slate-800 text-slate-400'}`}>
                      {entry.module}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    {entry.isHooked ? (
                      <div className="flex items-center gap-2 text-red-500 text-xs font-bold">
                        <AlertCircle className="w-4 h-4" /> HOOKED
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 text-emerald-500 text-xs font-bold">
                        <ShieldCheck className="w-4 h-4" /> STABLE
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-2xl">
          <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-4">How this works</h3>
          <p className="text-sm text-slate-400 leading-relaxed">
            The System Service Descriptor Table (SSDT) is the Windows "Phone Book" for kernel functions. 
            Rootkits change these pointers to redirect OS operations (like <code className="text-blue-400">NtQuerySystemInformation</code>) 
            to their own code to filter out malicious processes from the list.
          </p>
        </div>
        <div className="p-6 bg-blue-600/10 border border-blue-500/20 rounded-2xl">
          <h3 className="text-sm font-bold text-blue-400 uppercase tracking-widest mb-4">Baseline Analysis</h3>
          <div className="flex items-center justify-between text-xs text-slate-300">
            <span>Clean Kernel Addresses Match:</span>
            <span className="font-mono text-emerald-400">80% (WARN)</span>
          </div>
          <div className="w-full bg-slate-800 h-1 rounded-full mt-2">
            <div className="bg-emerald-500 h-full w-[80%]" />
          </div>
          <p className="text-xs text-slate-500 mt-4">Note: Hooks in unknown modules are 100% indicative of rootkit activity.</p>
        </div>
      </div>
    </div>
  );
};

export default SSDTMonitor;
