import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface ThreatRadarProps {
  isScanning: boolean;
  threatLevel: 'low' | 'medium' | 'high' | 'critical' | null;
  riskScore: number | null;
}

export function ThreatRadar({ isScanning, threatLevel, riskScore }: ThreatRadarProps) {
  const getThreatColor = () => {
    switch (threatLevel) {
      case 'critical':
        return 'var(--neon-red)';
      case 'high':
        return 'var(--neon-orange)';
      case 'medium':
        return 'var(--warning)';
      case 'low':
        return 'var(--neon-green)';
      default:
        return 'var(--neon-cyan)';
    }
  };

  const threatColorClass = {
    critical: 'text-neon-red',
    high: 'text-neon-orange',
    medium: 'text-warning',
    low: 'text-neon-green',
  };

  return (
    <div className="relative w-64 h-64 mx-auto">
      {/* Outer Ring */}
      <div className="absolute inset-0 rounded-full border-2 border-muted/50" />
      
      {/* Middle Ring */}
      <div className="absolute inset-8 rounded-full border border-muted/30" />
      
      {/* Inner Ring */}
      <div className="absolute inset-16 rounded-full border border-muted/20" />
      
      {/* Center Ring */}
      <div className="absolute inset-24 rounded-full border border-muted/10" />

      {/* Grid Lines */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-0 right-0 h-px bg-muted/20" />
        <div className="absolute top-0 bottom-0 left-1/2 w-px bg-muted/20" />
        <div 
          className="absolute inset-0" 
          style={{
            background: 'conic-gradient(from 45deg, transparent 0deg, transparent 89deg, hsl(var(--muted) / 0.2) 90deg, transparent 91deg, transparent 179deg, hsl(var(--muted) / 0.2) 180deg, transparent 181deg, transparent 269deg, hsl(var(--muted) / 0.2) 270deg, transparent 271deg, transparent 359deg, hsl(var(--muted) / 0.2) 360deg)',
            borderRadius: '50%',
          }}
        />
      </div>

      {/* Scanning Sweep */}
      {isScanning && (
        <motion.div
          className="absolute inset-0 origin-center"
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
        >
          <div 
            className="absolute top-1/2 left-1/2 w-1/2 h-px origin-left"
            style={{
              background: `linear-gradient(90deg, hsl(${getThreatColor()}) 0%, transparent 100%)`,
              boxShadow: `0 0 20px hsl(${getThreatColor()} / 0.5)`,
            }}
          />
          <div 
            className="absolute top-1/2 left-1/2 origin-left"
            style={{
              width: '50%',
              height: '100%',
              marginTop: '-50%',
              background: `conic-gradient(from -90deg, hsl(${getThreatColor()} / 0.3) 0deg, transparent 60deg)`,
              borderRadius: '50%',
            }}
          />
        </motion.div>
      )}

      {/* Threat Blips */}
      {threatLevel && threatLevel !== 'low' && (
        <>
          <motion.div
            className={cn(
              "absolute w-2 h-2 rounded-full",
              threatColorClass[threatLevel]
            )}
            style={{ 
              top: '20%', 
              left: '60%',
              backgroundColor: `hsl(${getThreatColor()})`,
              boxShadow: `0 0 10px hsl(${getThreatColor()})`,
            }}
            animate={{ opacity: [1, 0.3, 1], scale: [1, 1.5, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
          {threatLevel === 'critical' && (
            <>
              <motion.div
                className="absolute w-2 h-2 rounded-full"
                style={{ 
                  top: '35%', 
                  left: '25%',
                  backgroundColor: `hsl(${getThreatColor()})`,
                  boxShadow: `0 0 10px hsl(${getThreatColor()})`,
                }}
                animate={{ opacity: [1, 0.3, 1], scale: [1, 1.5, 1] }}
                transition={{ duration: 1.2, repeat: Infinity, delay: 0.3 }}
              />
              <motion.div
                className="absolute w-2 h-2 rounded-full"
                style={{ 
                  top: '70%', 
                  left: '70%',
                  backgroundColor: `hsl(${getThreatColor()})`,
                  boxShadow: `0 0 10px hsl(${getThreatColor()})`,
                }}
                animate={{ opacity: [1, 0.3, 1], scale: [1, 1.5, 1] }}
                transition={{ duration: 1.8, repeat: Infinity, delay: 0.6 }}
              />
            </>
          )}
        </>
      )}

      {/* Center Display */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center">
          {riskScore !== null ? (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 15 }}
            >
              <div 
                className={cn(
                  "text-4xl font-bold font-mono",
                  threatLevel && threatColorClass[threatLevel]
                )}
                style={{
                  textShadow: `0 0 20px hsl(${getThreatColor()} / 0.5)`,
                }}
              >
                {riskScore}
              </div>
              <div className="text-xs text-muted-foreground uppercase tracking-widest mt-1">
                Risk Score
              </div>
            </motion.div>
          ) : isScanning ? (
            <motion.div
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="text-sm text-muted-foreground uppercase tracking-widest"
            >
              Scanning...
            </motion.div>
          ) : (
            <div className="text-sm text-muted-foreground uppercase tracking-widest">
              Ready
            </div>
          )}
        </div>
      </div>

      {/* Outer Glow */}
      {threatLevel && (
        <motion.div
          className="absolute -inset-4 rounded-full opacity-30"
          style={{
            background: `radial-gradient(circle, hsl(${getThreatColor()} / 0.3) 0%, transparent 70%)`,
          }}
          animate={{ opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      )}
    </div>
  );
}
