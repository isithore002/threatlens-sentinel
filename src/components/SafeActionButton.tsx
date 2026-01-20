import { motion } from 'framer-motion';
import { 
  Shield, 
  Lock, 
  Flag, 
  Ban, 
  GraduationCap,
  LucideIcon 
} from 'lucide-react';
import { SafeAction } from '@/types/analysis';
import { cn } from '@/lib/utils';

const iconMap: Record<string, LucideIcon> = {
  Shield,
  Lock,
  Flag,
  Ban,
  GraduationCap,
};

interface SafeActionButtonProps {
  action: SafeAction;
  index: number;
  onClick?: () => void;
}

export function SafeActionButton({ action, index, onClick }: SafeActionButtonProps) {
  const Icon = iconMap[action.icon] || Shield;
  const isPrimary = action.priority === 'primary';

  return (
    <motion.button
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      onClick={onClick}
      className={cn(
        "group relative w-full p-4 rounded-lg border transition-all duration-300",
        "flex items-start gap-3 text-left",
        isPrimary 
          ? "bg-primary/10 border-primary/30 hover:bg-primary/20 hover:border-primary/50"
          : "bg-muted/30 border-border/50 hover:bg-muted/50 hover:border-border"
      )}
    >
      {/* Hover Glow */}
      <div className={cn(
        "absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300",
        isPrimary 
          ? "shadow-[0_0_20px_-5px_hsl(var(--primary)/0.4)]"
          : "shadow-[0_0_15px_-5px_hsl(var(--neon-cyan)/0.2)]"
      )} />

      <div className={cn(
        "relative p-2 rounded-lg transition-colors duration-300",
        isPrimary 
          ? "bg-primary/20 text-primary group-hover:bg-primary/30" 
          : "bg-muted text-muted-foreground group-hover:text-primary"
      )}>
        <Icon className="w-4 h-4" />
      </div>

      <div className="relative flex-1 min-w-0">
        <h4 className={cn(
          "font-semibold text-sm transition-colors duration-300",
          isPrimary ? "text-primary" : "text-foreground group-hover:text-primary"
        )}>
          {action.label}
        </h4>
        <p className="text-xs text-muted-foreground mt-0.5">
          {action.description}
        </p>
      </div>
    </motion.button>
  );
}
