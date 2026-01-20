import { motion } from 'framer-motion';
import { ExternalLink, AlertTriangle, CheckCircle2, XCircle, Link2 } from 'lucide-react';
import { LinkAnalysis } from '@/types/analysis';
import { cn } from '@/lib/utils';

interface LinkInspectorProps {
  analysis: LinkAnalysis;
}

export function LinkInspector({ analysis }: LinkInspectorProps) {
  const safetyConfig = {
    safe: {
      color: 'neon-green',
      icon: CheckCircle2,
      label: 'Appears Safe',
      barClass: 'bg-neon-green',
    },
    suspicious: {
      color: 'warning',
      icon: AlertTriangle,
      label: 'Suspicious',
      barClass: 'bg-warning',
    },
    dangerous: {
      color: 'neon-red',
      icon: XCircle,
      label: 'Dangerous',
      barClass: 'bg-neon-red',
    },
  };

  const config = safetyConfig[analysis.safetyLevel];
  const Icon = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card p-4"
    >
      <div className="flex items-center gap-2 mb-4">
        <Link2 className="w-4 h-4 text-primary" />
        <span className="text-sm font-medium">Link Analysis</span>
      </div>

      {/* Safety Bar */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <Icon className={cn("w-4 h-4", `text-${config.color}`)} />
            <span className={cn("text-sm font-medium", `text-${config.color}`)}>
              {config.label}
            </span>
          </div>
        </div>
        <div className="h-2 bg-muted rounded-full overflow-hidden">
          <motion.div
            className={cn("h-full rounded-full", config.barClass)}
            initial={{ width: 0 }}
            animate={{ 
              width: analysis.safetyLevel === 'safe' ? '33%' 
                   : analysis.safetyLevel === 'suspicious' ? '66%' 
                   : '100%' 
            }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            style={{
              boxShadow: `0 0 10px hsl(var(--${config.color}) / 0.5)`,
            }}
          />
        </div>
      </div>

      {/* Domain Info */}
      <div className="space-y-2 text-sm">
        <div className="flex items-center justify-between py-2 border-b border-border/30">
          <span className="text-muted-foreground">Domain</span>
          <span className="font-mono text-xs bg-muted px-2 py-1 rounded">
            {analysis.domain}
          </span>
        </div>

        {analysis.isShortened && (
          <div className="flex items-center justify-between py-2 border-b border-border/30">
            <span className="text-muted-foreground">Type</span>
            <span className="text-warning text-xs">Shortened URL</span>
          </div>
        )}

        {analysis.isFakeBrand && (
          <div className="flex items-center justify-between py-2 border-b border-border/30">
            <span className="text-muted-foreground">Impersonating</span>
            <span className="text-neon-red text-xs font-medium">
              {analysis.brandImpersonated}
            </span>
          </div>
        )}
      </div>

      {/* Warnings */}
      {analysis.warnings.length > 0 && (
        <div className="mt-4 space-y-2">
          {analysis.warnings.map((warning, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-start gap-2 text-xs"
            >
              <AlertTriangle className={cn("w-3 h-3 mt-0.5 flex-shrink-0", `text-${config.color}`)} />
              <span className="text-muted-foreground">{warning}</span>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
}
