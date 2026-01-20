import { motion } from 'framer-motion';
import { Shield, BarChart3, Flame, Target, ArrowLeft } from 'lucide-react';
import { AnimatedBackground } from '@/components/AnimatedBackground';
import { BadgeGrid } from '@/components/BadgeGrid';
import { RiskMeter } from '@/components/RiskMeter';
import { useUserStats } from '@/hooks/useUserStats';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const { stats, isLoaded } = useUserStats();

  if (!isLoaded) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  const statCards = [
    { label: 'Messages Analyzed', value: stats.messagesAnalyzed, icon: Shield },
    { label: 'Avg Risk Score', value: `${stats.averageRiskScore}%`, icon: Target },
    { label: 'Training Score', value: `${stats.trainingScore}%`, icon: BarChart3 },
    { label: 'Day Streak', value: stats.streakDays, icon: Flame },
  ];

  return (
    <div className="min-h-screen relative">
      <AnimatedBackground />
      
      <div className="relative z-10 container mx-auto px-4 py-8">
        <Link to="/" className="inline-flex items-center text-muted-foreground hover:text-primary mb-6">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Analyzer
        </Link>

        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold neon-text-cyan">Your Dashboard</h1>
          <p className="text-muted-foreground mt-1">Track your scam detection progress</p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {statCards.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-card-glow p-6 text-center"
            >
              <stat.icon className="w-8 h-8 mx-auto text-primary mb-3" />
              <div className="text-3xl font-bold font-mono neon-text-cyan">{stat.value}</div>
              <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Progress & Badges */}
        <div className="grid lg:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-card p-6"
          >
            <h2 className="font-semibold mb-6">Overall Progress</h2>
            <div className="flex items-center justify-center gap-8">
              <div className="text-center">
                <RiskMeter score={stats.trainingScore} size="lg" />
                <div className="text-sm text-muted-foreground mt-2">Training</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="glass-card p-6"
          >
            <h2 className="font-semibold mb-4">Earned Badges</h2>
            <BadgeGrid badges={stats.badges} />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
