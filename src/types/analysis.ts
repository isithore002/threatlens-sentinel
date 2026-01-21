import { ManipulationTactic, ScamCategory } from '@/data/sampleScams';

export interface AnalysisResult {
  riskScore: number;
  threatLevel: 'low' | 'medium' | 'high' | 'critical';
  confidenceScore: number;
  evidence: string[];
  category: ScamCategory | null;
  tactics: ManipulationTactic[];
  redFlags: RedFlag[];
  suspiciousPhrases: SuspiciousPhrase[];
  linkAnalysis: LinkAnalysis | null;
  safeActions: SafeAction[];
  analysisSteps: AnalysisStep[];
}

export interface RedFlag {
  id: string;
  title: string;
  description: string;
  severity: 'low' | 'medium' | 'high';
}

export interface SuspiciousPhrase {
  text: string;
  reason: string;
  startIndex: number;
  endIndex: number;
}

export interface LinkAnalysis {
  url: string;
  domain: string;
  isShortened: boolean;
  hasSuspiciousChars: boolean;
  isFakeBrand: boolean;
  brandImpersonated: string | null;
  safetyLevel: 'safe' | 'suspicious' | 'dangerous';
  warnings: string[];
}

export interface SafeAction {
  id: string;
  label: string;
  description: string;
  icon: string;
  priority: 'primary' | 'secondary';
}

export interface AnalysisStep {
  id: string;
  message: string;
  status: 'pending' | 'running' | 'complete';
  timestamp: number;
}

export interface UserStats {
  messagesAnalyzed: number;
  averageRiskScore: number;
  trainingScore: number;
  streakDays: number;
  lastActiveDate: string;
  badges: Badge[];
  trainingHistory: TrainingAttempt[];
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  earnedAt: string;
  tier: 'bronze' | 'silver' | 'gold' | 'platinum';
}

export interface TrainingAttempt {
  scenarioId: string;
  correct: boolean;
  selectedOptionId: string;
  timestamp: string;
  pointsEarned: number;
}
