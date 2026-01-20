import { motion } from 'framer-motion';
import { AlertTriangle, AlertCircle, Info } from 'lucide-react';
import { RedFlag } from '@/types/analysis';
import { cn } from '@/lib/utils';

interface RedFlagCardProps {
  flag: RedFlag;
  index: number;
}

export function RedFlagCard({ flag, index }: RedFlagCardProps) {
  const severityConfig = {
    high: {
      icon: AlertTriangle,
      bgClass: 'bg-neon-red/10',
      borderClass: 'border-neon-red/30',
      iconClass: 'text-neon-red',
      glowClass: 'shadow-[0_0_15px_-3px_hsl(var(--neon-red)/0.3)]',
    },
    medium: {
      icon: AlertCircle,
      bgClass: 'bg-warning/10',
      borderClass: 'border-warning/30',
      iconClass: 'text-warning',
      glowClass: 'shadow-[0_0_15px_-3px_hsl(var(--warning)/0.3)]',
    },
    low: {
      icon: Info,
      bgClass: 'bg-primary/10',
      borderClass: 'border-primary/30',
      iconClass: 'text-primary',
      glowClass: 'shadow-[0_0_15px_-3px_hsl(var(--primary)/0.3)]',
    },
  };

  const config = severityConfig[flag.severity];
  const Icon = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1 }}
      className={cn(
        "p-4 rounded-lg border backdrop-blur-sm",
        config.bgClass,
        config.borderClass,
        config.glowClass
      )}
    >
      <div className="flex items-start gap-3">
        <div className={cn(
          "p-2 rounded-lg",
          config.bgClass
        )}>
          <Icon className={cn("w-4 h-4", config.iconClass)} />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-sm text-foreground">
            {flag.title}
          </h4>
          <p className="text-xs text-muted-foreground mt-1">
            {flag.description}
          </p>
        </div>
        <span className={cn(
          "text-[10px] font-mono uppercase px-2 py-0.5 rounded",
          config.bgClass,
          config.iconClass
        )}>
          {flag.severity}
        </span>
      </div>
    </motion.div>
  );
}
