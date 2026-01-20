import { useState, useEffect, useCallback } from 'react';
import { UserStats, Badge, TrainingAttempt } from '@/types/analysis';

const STORAGE_KEY = 'fraudlens_user_stats';

const defaultStats: UserStats = {
  messagesAnalyzed: 0,
  averageRiskScore: 0,
  trainingScore: 0,
  streakDays: 0,
  lastActiveDate: '',
  badges: [],
  trainingHistory: [],
};

const availableBadges: Omit<Badge, 'earnedAt'>[] = [
  {
    id: 'first_scan',
    name: 'First Scan',
    description: 'Analyzed your first message',
    icon: 'Search',
    tier: 'bronze',
  },
  {
    id: 'scanner_10',
    name: 'Vigilant Scanner',
    description: 'Analyzed 10 messages',
    icon: 'Eye',
    tier: 'silver',
  },
  {
    id: 'scanner_50',
    name: 'Security Expert',
    description: 'Analyzed 50 messages',
    icon: 'Shield',
    tier: 'gold',
  },
  {
    id: 'training_start',
    name: 'Student',
    description: 'Completed first training scenario',
    icon: 'GraduationCap',
    tier: 'bronze',
  },
  {
    id: 'training_complete',
    name: 'Graduate',
    description: 'Completed all training scenarios',
    icon: 'Award',
    tier: 'gold',
  },
  {
    id: 'perfect_score',
    name: 'Perfect Score',
    description: 'Got 100% in training',
    icon: 'Star',
    tier: 'platinum',
  },
  {
    id: 'streak_3',
    name: 'Consistent',
    description: '3 day streak',
    icon: 'Flame',
    tier: 'bronze',
  },
  {
    id: 'streak_7',
    name: 'Dedicated',
    description: '7 day streak',
    icon: 'Zap',
    tier: 'silver',
  },
  {
    id: 'streak_30',
    name: 'Shield Master',
    description: '30 day streak',
    icon: 'Crown',
    tier: 'platinum',
  },
];

export function useUserStats() {
  const [stats, setStats] = useState<UserStats>(defaultStats);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setStats(parsed);
      } catch {
        setStats(defaultStats);
      }
    }
    setIsLoaded(true);
  }, []);

  const saveStats = useCallback((newStats: UserStats) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newStats));
    setStats(newStats);
  }, []);

  const updateStreak = useCallback(() => {
    const today = new Date().toDateString();
    const lastActive = stats.lastActiveDate;
    
    if (lastActive === today) {
      return stats.streakDays;
    }

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    
    if (lastActive === yesterday.toDateString()) {
      return stats.streakDays + 1;
    }

    return 1;
  }, [stats]);

  const checkAndAwardBadges = useCallback((updatedStats: UserStats): Badge[] => {
    const newBadges: Badge[] = [...updatedStats.badges];
    const earnedIds = new Set(newBadges.map(b => b.id));

    availableBadges.forEach(badge => {
      if (earnedIds.has(badge.id)) return;

      let shouldEarn = false;

      switch (badge.id) {
        case 'first_scan':
          shouldEarn = updatedStats.messagesAnalyzed >= 1;
          break;
        case 'scanner_10':
          shouldEarn = updatedStats.messagesAnalyzed >= 10;
          break;
        case 'scanner_50':
          shouldEarn = updatedStats.messagesAnalyzed >= 50;
          break;
        case 'training_start':
          shouldEarn = updatedStats.trainingHistory.length >= 1;
          break;
        case 'training_complete':
          const uniqueScenarios = new Set(updatedStats.trainingHistory.map(t => t.scenarioId));
          shouldEarn = uniqueScenarios.size >= 8;
          break;
        case 'perfect_score':
          shouldEarn = updatedStats.trainingScore === 100;
          break;
        case 'streak_3':
          shouldEarn = updatedStats.streakDays >= 3;
          break;
        case 'streak_7':
          shouldEarn = updatedStats.streakDays >= 7;
          break;
        case 'streak_30':
          shouldEarn = updatedStats.streakDays >= 30;
          break;
      }

      if (shouldEarn) {
        newBadges.push({
          ...badge,
          earnedAt: new Date().toISOString(),
        });
      }
    });

    return newBadges;
  }, []);

  const recordAnalysis = useCallback((riskScore: number) => {
    const newStreak = updateStreak();
    const newMessagesAnalyzed = stats.messagesAnalyzed + 1;
    const newAverageRiskScore = Math.round(
      ((stats.averageRiskScore * stats.messagesAnalyzed) + riskScore) / newMessagesAnalyzed
    );

    const updatedStats: UserStats = {
      ...stats,
      messagesAnalyzed: newMessagesAnalyzed,
      averageRiskScore: newAverageRiskScore,
      streakDays: newStreak,
      lastActiveDate: new Date().toDateString(),
    };

    updatedStats.badges = checkAndAwardBadges(updatedStats);
    saveStats(updatedStats);
  }, [stats, updateStreak, checkAndAwardBadges, saveStats]);

  const recordTrainingAttempt = useCallback((attempt: TrainingAttempt) => {
    const newStreak = updateStreak();
    const newHistory = [...stats.trainingHistory, attempt];
    
    // Calculate training score
    const correctAttempts = newHistory.filter(t => t.correct).length;
    const newTrainingScore = Math.round((correctAttempts / newHistory.length) * 100);

    const updatedStats: UserStats = {
      ...stats,
      trainingScore: newTrainingScore,
      trainingHistory: newHistory,
      streakDays: newStreak,
      lastActiveDate: new Date().toDateString(),
    };

    updatedStats.badges = checkAndAwardBadges(updatedStats);
    saveStats(updatedStats);
  }, [stats, updateStreak, checkAndAwardBadges, saveStats]);

  const resetStats = useCallback(() => {
    saveStats(defaultStats);
  }, [saveStats]);

  return {
    stats,
    isLoaded,
    recordAnalysis,
    recordTrainingAttempt,
    resetStats,
  };
}
