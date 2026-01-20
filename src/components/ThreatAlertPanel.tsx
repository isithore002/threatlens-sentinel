import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, X, ShieldAlert, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ThreatAlert } from '@/hooks/useThreatAlerts';

interface ThreatAlertPanelProps {
  alerts: ThreatAlert[];
  isCollapsed: boolean;
  onDismiss: (id: string) => void;
}

export function ThreatAlertPanel({ alerts, isCollapsed, onDismiss }: ThreatAlertPanelProps) {
  if (alerts.length === 0) return null;

  const formatTime = (timestamp: number) => {
    const diff = Date.now() - timestamp;
    if (diff < 60000) return 'Just now';
    if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
    return `${Math.floor(diff / 3600000)}h ago`;
  };

  const getThreatColor = (level: ThreatAlert['threatLevel']) => {
    switch (level) {
      case 'critical': return 'neon-red';
      case 'high': return 'neon-red';
      case 'medium': return 'neon-yellow';
      default: return 'neon-cyan';
    }
  };

  return (
    <div className={cn(
      "px-3 py-2",
      isCollapsed ? "hidden" : ""
    )}>
      <div className="flex items-center gap-2 mb-2">
        <ShieldAlert className="w-4 h-4 text-neon-red" />
        <span className="text-xs font-medium text-neon-red uppercase tracking-wide">
          Threat Alerts ({alerts.length})
        </span>
      </div>

      <div className="space-y-2 max-h-[200px] overflow-y-auto scrollbar-thin">
        <AnimatePresence mode="popLayout">
          {alerts.map((alert) => (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, x: -20, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -20, scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              className={cn(
                "relative p-3 rounded-lg border",
                "bg-background/50 backdrop-blur-sm",
                alert.isNew 
                  ? `border-${getThreatColor(alert.threatLevel)}/50 shadow-[0_0_15px_rgba(255,0,50,0.2)]`
                  : "border-border/50"
              )}
            >
              {/* New Alert Pulse */}
              {alert.isNew && (
                <motion.div
                  className="absolute inset-0 rounded-lg border-2 border-neon-red/30"
                  animate={{ opacity: [0.5, 0, 0.5] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
              )}

              <div className="flex items-start gap-2">
                <motion.div
                  animate={alert.isNew ? { scale: [1, 1.2, 1] } : {}}
                  transition={{ duration: 0.5, repeat: alert.isNew ? Infinity : 0 }}
                >
                  <AlertTriangle className={cn(
                    "w-4 h-4 mt-0.5",
                    alert.threatLevel === 'critical' || alert.threatLevel === 'high' 
                      ? "text-neon-red" 
                      : "text-neon-yellow"
                  )} />
                </motion.div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className={cn(
                      "text-xs font-bold uppercase",
                      alert.threatLevel === 'critical' ? "text-neon-red" :
                      alert.threatLevel === 'high' ? "text-neon-red" :
                      "text-neon-yellow"
                    )}>
                      {alert.threatLevel} ({alert.riskScore}%)
                    </span>
                    <button
                      onClick={() => onDismiss(alert.id)}
                      className="p-0.5 rounded hover:bg-muted/50 transition-colors"
                    >
                      <X className="w-3 h-3 text-muted-foreground" />
                    </button>
                  </div>

                  <div className="text-xs font-medium text-foreground mt-1">
                    {alert.category}
                  </div>

                  <p className="text-[10px] text-muted-foreground mt-1 line-clamp-2">
                    "{alert.message}"
                  </p>

                  <div className="flex items-center gap-1 mt-2 text-[10px] text-muted-foreground">
                    <Clock className="w-3 h-3" />
                    <span>{formatTime(alert.timestamp)}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
