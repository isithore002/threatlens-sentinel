import { useState, ReactNode, useCallback } from 'react';
import { ThreatAlertsContext, ThreatAlert, createAlertFromResult } from '@/hooks/useThreatAlerts';
import { AnalysisResult } from '@/types/analysis';

interface ThreatAlertsProviderProps {
  children: ReactNode;
}

export function ThreatAlertsProvider({ children }: ThreatAlertsProviderProps) {
  const [alerts, setAlerts] = useState<ThreatAlert[]>([]);

  const addAlert = useCallback((result: AnalysisResult, messagePreview: string) => {
    const alert = createAlertFromResult(result, messagePreview);
    if (alert) {
      setAlerts(prev => [alert, ...prev].slice(0, 10)); // Keep max 10 alerts
      
      // Mark as not new after 5 seconds
      setTimeout(() => {
        setAlerts(prev => 
          prev.map(a => a.id === alert.id ? { ...a, isNew: false } : a)
        );
      }, 5000);
    }
  }, []);

  const dismissAlert = useCallback((id: string) => {
    setAlerts(prev => prev.filter(a => a.id !== id));
  }, []);

  const clearAlerts = useCallback(() => {
    setAlerts([]);
  }, []);

  return (
    <ThreatAlertsContext.Provider value={{ alerts, addAlert, dismissAlert, clearAlerts }}>
      {children}
    </ThreatAlertsContext.Provider>
  );
}
