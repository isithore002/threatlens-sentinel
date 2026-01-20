import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GraduationCap, ChevronRight, CheckCircle2, XCircle, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AnimatedBackground } from '@/components/AnimatedBackground';
import { trainingScenarios, TrainingScenario } from '@/data/scenarioTraining';
import { useUserStats } from '@/hooks/useUserStats';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

export default function Training() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const { recordTrainingAttempt } = useUserStats();

  const scenario = trainingScenarios[currentIndex];
  const isComplete = currentIndex >= trainingScenarios.length;

  const handleSelect = (optionId: string) => {
    if (showResult) return;
    setSelectedOption(optionId);
  };

  const handleSubmit = () => {
    if (!selectedOption) return;
    
    const isCorrect = selectedOption === scenario.correctOptionId;
    const pointsEarned = isCorrect ? scenario.points : 0;
    
    if (isCorrect) setScore(s => s + pointsEarned);
    
    recordTrainingAttempt({
      scenarioId: scenario.id,
      correct: isCorrect,
      selectedOptionId: selectedOption,
      timestamp: new Date().toISOString(),
      pointsEarned,
    });
    
    setShowResult(true);
  };

  const handleNext = () => {
    setCurrentIndex(i => i + 1);
    setSelectedOption(null);
    setShowResult(false);
  };

  if (isComplete) {
    return (
      <div className="min-h-screen relative flex items-center justify-center">
        <AnimatedBackground />
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card-glow p-8 text-center max-w-md mx-4"
        >
          <GraduationCap className="w-16 h-16 mx-auto text-primary mb-4" />
          <h2 className="text-2xl font-bold neon-text-cyan mb-2">Training Complete!</h2>
          <p className="text-muted-foreground mb-4">Your Score: {score} points</p>
          <div className="flex gap-3 justify-center">
            <Button onClick={() => { setCurrentIndex(0); setScore(0); }} className="btn-neon">
              Retry
            </Button>
            <Link to="/">
              <Button variant="outline" className="btn-neon">Home</Button>
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative">
      <AnimatedBackground />
      
      <div className="relative z-10 container mx-auto px-4 py-8 max-w-2xl">
        <Link to="/" className="inline-flex items-center text-muted-foreground hover:text-primary mb-6">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Analyzer
        </Link>

        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold neon-text-cyan">Scam Training</h1>
          <span className="text-sm text-muted-foreground">
            {currentIndex + 1} / {trainingScenarios.length}
          </span>
        </div>

        <motion.div
          key={scenario.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-card-glow p-6 mb-6"
        >
          <div className="text-xs text-muted-foreground mb-2">From: {scenario.sender} • {scenario.timestamp}</div>
          <p className="text-foreground font-mono text-sm bg-background/50 p-4 rounded-lg">
            {scenario.message}
          </p>
        </motion.div>

        <div className="space-y-3 mb-6">
          {scenario.options.map(option => (
            <button
              key={option.id}
              onClick={() => handleSelect(option.id)}
              disabled={showResult}
              className={cn(
                "w-full p-4 rounded-lg border text-left transition-all",
                "glass-card hover:border-primary/50",
                selectedOption === option.id && "border-primary neon-border-cyan",
                showResult && option.isCorrect && "border-neon-green bg-neon-green/10",
                showResult && selectedOption === option.id && !option.isCorrect && "border-neon-red bg-neon-red/10"
              )}
            >
              <div className="font-medium text-sm">{option.label}</div>
              <div className="text-xs text-muted-foreground mt-1">{option.description}</div>
            </button>
          ))}
        </div>

        <AnimatePresence>
          {showResult && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                "p-4 rounded-lg mb-6",
                selectedOption === scenario.correctOptionId 
                  ? "bg-neon-green/10 border border-neon-green/30" 
                  : "bg-neon-red/10 border border-neon-red/30"
              )}
            >
              <div className="flex items-center gap-2 mb-2">
                {selectedOption === scenario.correctOptionId 
                  ? <CheckCircle2 className="w-5 h-5 text-neon-green" />
                  : <XCircle className="w-5 h-5 text-neon-red" />
                }
                <span className="font-semibold">
                  {selectedOption === scenario.correctOptionId ? 'Correct!' : 'Incorrect'}
                </span>
              </div>
              <p className="text-sm text-muted-foreground">{scenario.explanation}</p>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex gap-3">
          {!showResult ? (
            <Button onClick={handleSubmit} disabled={!selectedOption} className="flex-1 btn-neon bg-primary">
              Submit Answer
            </Button>
          ) : (
            <Button onClick={handleNext} className="flex-1 btn-neon bg-primary">
              Next <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
