import { motion } from 'framer-motion';
import { 
  Search, 
  Eye, 
  Shield, 
  GraduationCap, 
  Award, 
  Star, 
  Flame, 
  Zap, 
  Crown,
  LucideIcon
} from 'lucide-react';
import { Badge } from '@/types/analysis';
import { cn } from '@/lib/utils';

const iconMap: Record<string, LucideIcon> = {
  Search,
  Eye,
  Shield,
  GraduationCap,
  Award,
  Star,
  Flame,
  Zap,
  Crown,
};

const tierColors = {
  bronze: {
    bg: 'bg-orange-900/30',
    border: 'border-orange-600/50',
    text: 'text-orange-400',
    glow: 'shadow-[0_0_15px_-3px_rgb(234,88,12,0.4)]',
  },
  silver: {
    bg: 'bg-slate-400/20',
    border: 'border-slate-400/50',
    text: 'text-slate-300',
    glow: 'shadow-[0_0_15px_-3px_rgb(148,163,184,0.4)]',
  },
  gold: {
    bg: 'bg-yellow-500/20',
    border: 'border-yellow-500/50',
    text: 'text-yellow-400',
    glow: 'shadow-[0_0_15px_-3px_rgb(234,179,8,0.4)]',
  },
  platinum: {
    bg: 'bg-cyan-400/20',
    border: 'border-cyan-400/50',
    text: 'text-cyan-300',
    glow: 'shadow-[0_0_20px_-3px_rgb(34,211,238,0.5)]',
  },
};

interface BadgeGridProps {
  badges: Badge[];
}

export function BadgeGrid({ badges }: BadgeGridProps) {
  if (badges.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        <Shield className="w-12 h-12 mx-auto mb-3 opacity-30" />
        <p className="text-sm">No badges earned yet</p>
        <p className="text-xs mt-1">Start analyzing messages to earn badges!</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
      {badges.map((badge, index) => {
        const Icon = iconMap[badge.icon] || Shield;
        const tier = tierColors[badge.tier];

        return (
          <motion.div
            key={badge.id}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className={cn(
              "relative p-4 rounded-xl border-2",
              "flex flex-col items-center text-center",
              tier.bg,
              tier.border,
              tier.glow
            )}
          >
            <div className={cn(
              "w-12 h-12 rounded-full flex items-center justify-center mb-2",
              tier.bg,
              "border",
              tier.border
            )}>
              <Icon className={cn("w-6 h-6", tier.text)} />
            </div>
            <h4 className={cn("font-semibold text-sm", tier.text)}>
              {badge.name}
            </h4>
            <p className="text-xs text-muted-foreground mt-1">
              {badge.description}
            </p>
            <span className={cn(
              "absolute top-2 right-2 text-[10px] font-mono uppercase px-2 py-0.5 rounded",
              tier.bg,
              tier.text
            )}>
              {badge.tier}
            </span>
          </motion.div>
        );
      })}
    </div>
  );
}
