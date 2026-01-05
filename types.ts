
export enum ScanStatus {
  IDLE = 'IDLE',
  SCANNING = 'SCANNING',
  COMPLETED = 'COMPLETED',
  THREAT_DETECTED = 'THREAT_DETECTED'
}

export interface ProcessInfo {
  pid: number;
  name: string;
  visibleInSystem: boolean;
  visibleInRAM: boolean;
  suspicious: boolean;
  riskScore: number; // 0-100
  threads?: number;
}

export interface SSDTEntry {
  functionName: string;
  address: string;
  originalAddress: string;
  isHooked: boolean;
  module: string;
}

export interface MemoryRegion {
  address: string;
  size: string;
  protection: string;
  flags: string[];
  isSuspicious: boolean;
}

export interface ScanResult {
  processes: ProcessInfo[];
  ssdtEntries: SSDTEntry[];
  malfindRegions: MemoryRegion[];
  threatLevel: 'Low' | 'Medium' | 'High' | 'Critical';
  timestamp: string;
}
