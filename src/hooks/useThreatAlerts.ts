import { createContext, useContext } from 'react';
import { AnalysisResult } from '@/types/analysis';
import { categoryLabels } from '@/data/sampleScams';

export interface ThreatAlert {
  id: string;
  riskScore: number;
  threatLevel: 'low' | 'medium' | 'high' | 'critical';
  category: string;
  message: string;
  timestamp: number;
  isNew: boolean;
}

export interface ThreatAlertsContextType {
  alerts: ThreatAlert[];
  addAlert: (result: AnalysisResult, messagePreview: string) => void;
  dismissAlert: (id: string) => void;
  clearAlerts: () => void;
}

export const ThreatAlertsContext = createContext<ThreatAlertsContextType | null>(null);

export function useThreatAlerts() {
  const context = useContext(ThreatAlertsContext);
  if (!context) {
    throw new Error('useThreatAlerts must be used within a ThreatAlertsProvider');
  }
  return context;
}

export function createAlertFromResult(result: AnalysisResult, messagePreview: string): ThreatAlert | null {
  // Only create alerts for high or critical threats
  if (result.riskScore < 60) return null;
  
  return {
    id: `alert-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    riskScore: result.riskScore,
    threatLevel: result.threatLevel,
    category: result.category ? categoryLabels[result.category] : 'Unknown Threat',
    message: messagePreview.slice(0, 80) + (messagePreview.length > 80 ? '...' : ''),
    timestamp: Date.now(),
    isNew: true,
  };
}
