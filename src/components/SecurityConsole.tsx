import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Loader2, Terminal } from 'lucide-react';
import { AnalysisStep } from '@/types/analysis';
import { cn } from '@/lib/utils';

interface SecurityConsoleProps {
  steps: AnalysisStep[];
  currentStep: number;
  isComplete: boolean;
}

export function SecurityConsole({ steps, currentStep, isComplete }: SecurityConsoleProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [currentStep]);

  return (
    <div className="glass-card overflow-hidden">
      {/* Header */}
      <div className="flex items-center gap-2 px-4 py-2 border-b border-border/50 bg-background/50">
        <Terminal className="w-4 h-4 text-primary" />
        <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider">
          Security Console
        </span>
        <div className="ml-auto flex gap-1">
          <div className="w-2 h-2 rounded-full bg-neon-red/60" />
          <div className="w-2 h-2 rounded-full bg-warning/60" />
          <div className="w-2 h-2 rounded-full bg-neon-green/60" />
        </div>
      </div>

      {/* Console Output */}
      <div 
        ref={scrollRef}
        className="p-4 h-48 overflow-y-auto scrollbar-thin font-mono text-sm"
      >
        <AnimatePresence>
          {steps.slice(0, currentStep + 1).map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className="flex items-start gap-2 mb-2"
            >
              <span className="text-muted-foreground text-xs mt-0.5">
                [{String(index + 1).padStart(2, '0')}]
              </span>
              
              <div className="flex-1">
                <span className={cn(
                  "console-text",
                  index < currentStep && "text-neon-green",
                  index === currentStep && !isComplete && "text-primary"
                )}>
                  {step.message}
                </span>
              </div>

              <div className="w-4 h-4 flex-shrink-0">
                {index < currentStep || (index === currentStep && isComplete) ? (
                  <CheckCircle2 className="w-4 h-4 text-neon-green" />
                ) : index === currentStep ? (
                  <Loader2 className="w-4 h-4 text-primary animate-spin" />
                ) : null}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {isComplete && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-4 pt-4 border-t border-border/30"
          >
            <span className="text-neon-green">
              {'>'} Analysis complete. Threat assessment ready.
            </span>
            <motion.span
              className="inline-block w-2 h-4 bg-primary ml-1"
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            />
          </motion.div>
        )}
      </div>
    </div>
  );
}
