import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface RiskMeterProps {
  score: number;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

export function RiskMeter({ score, size = 'md', showLabel = true }: RiskMeterProps) {
  const getThreatLevel = () => {
    if (score >= 80) return { label: 'CRITICAL', color: 'neon-red' };
    if (score >= 60) return { label: 'HIGH', color: 'neon-orange' };
    if (score >= 40) return { label: 'MEDIUM', color: 'warning' };
    return { label: 'LOW', color: 'neon-green' };
  };

  const { label, color } = getThreatLevel();

  const sizeClasses = {
    sm: 'w-24 h-24',
    md: 'w-32 h-32',
    lg: 'w-40 h-40',
  };

  const strokeWidth = size === 'sm' ? 6 : size === 'md' ? 8 : 10;
  const radius = size === 'sm' ? 40 : size === 'md' ? 52 : 65;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className={cn("relative", sizeClasses[size])}>
      <svg className="w-full h-full -rotate-90" viewBox="0 0 140 140">
        {/* Background Circle */}
        <circle
          cx="70"
          cy="70"
          r={radius}
          fill="none"
          stroke="hsl(var(--muted))"
          strokeWidth={strokeWidth}
          className="opacity-30"
        />
        
        {/* Progress Circle */}
        <motion.circle
          cx="70"
          cy="70"
          r={radius}
          fill="none"
          stroke={`hsl(var(--${color}))`}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 1, ease: 'easeOut' }}
          style={{
            filter: `drop-shadow(0 0 10px hsl(var(--${color}) / 0.5))`,
          }}
        />
      </svg>

      {/* Center Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.span
          className={cn(
            "font-mono font-bold",
            size === 'sm' ? 'text-xl' : size === 'md' ? 'text-2xl' : 'text-3xl',
            `text-${color}`
          )}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5, type: 'spring' }}
          style={{
            textShadow: `0 0 15px hsl(var(--${color}) / 0.5)`,
          }}
        >
          {score}%
        </motion.span>
        {showLabel && (
          <span className={cn(
            "uppercase tracking-wider font-medium mt-1",
            size === 'sm' ? 'text-[8px]' : 'text-[10px]',
            `text-${color}`
          )}>
            {label}
          </span>
        )}
      </div>

      {/* Glow Effect */}
      <div 
        className="absolute -inset-2 rounded-full opacity-20 blur-xl"
        style={{
          background: `radial-gradient(circle, hsl(var(--${color})) 0%, transparent 70%)`,
        }}
      />
    </div>
  );
}
