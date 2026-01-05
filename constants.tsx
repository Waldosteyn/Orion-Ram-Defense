
import React from 'react';
import { Shield, Bug, Activity, Cpu, FileSearch, Zap, AlertTriangle, Layers } from 'lucide-react';

export const ICONS = {
  Shield: <Shield className="w-5 h-5" />,
  Bug: <Bug className="w-5 h-5" />,
  Activity: <Activity className="w-5 h-5" />,
  Cpu: <Cpu className="w-5 h-5" />,
  Search: <FileSearch className="w-5 h-5" />,
  Zap: <Zap className="w-5 h-5" />,
  Alert: <AlertTriangle className="w-5 h-5 text-amber-500" />,
  Layers: <Layers className="w-5 h-5" />
};

export const MOCK_PROCESSES = [
  { pid: 0, name: 'System Idle Process', visibleInSystem: true, visibleInRAM: true, suspicious: false, riskScore: 0, threads: 1 },
  { pid: 4, name: 'System', visibleInSystem: true, visibleInRAM: true, suspicious: false, riskScore: 5, threads: 240 },
  { pid: 144, name: 'wininit.exe', visibleInSystem: true, visibleInRAM: true, suspicious: false, riskScore: 2, threads: 5 },
  { pid: 720, name: 'lsass.exe', visibleInSystem: true, visibleInRAM: true, suspicious: false, riskScore: 10, threads: 12 },
  { pid: 1024, name: 'svchost.exe', visibleInSystem: true, visibleInRAM: true, suspicious: false, riskScore: 5, threads: 32 },
  { pid: 4280, name: 'explorer.exe', visibleInSystem: true, visibleInRAM: true, suspicious: false, riskScore: 2, threads: 28 },
  { pid: 9999, name: 'hidden_svc.sys', visibleInSystem: false, visibleInRAM: true, suspicious: true, riskScore: 98, threads: 3 },
  { pid: 1337, name: 'kernel_payload.exe', visibleInSystem: false, visibleInRAM: true, suspicious: true, riskScore: 92, threads: 1 },
];

export const MOCK_SSDT = [
  { functionName: 'NtOpenProcess', address: '0xFFFFF800042A1000', originalAddress: '0xFFFFF800042A1000', isHooked: false, module: 'ntoskrnl.exe' },
  { functionName: 'NtQuerySystemInformation', address: '0xFFFFFA800C412000', originalAddress: '0xFFFFF800042A5000', isHooked: true, module: 'UNKNOWN/HIDDEN' },
  { functionName: 'NtTerminateProcess', address: '0xFFFFF800042A3200', originalAddress: '0xFFFFF800042A3200', isHooked: false, module: 'ntoskrnl.exe' },
  { functionName: 'NtCreateFile', address: '0xFFFFF800042A6800', originalAddress: '0xFFFFF800042A6800', isHooked: false, module: 'ntoskrnl.exe' },
  { functionName: 'NtWriteVirtualMemory', address: '0xFFFFFA800D114000', originalAddress: '0xFFFFF800042A9000', isHooked: true, module: 'shadow_gate.sys' },
];
