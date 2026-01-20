import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Shield, Zap, MessageSquare, Link2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { AnimatedBackground } from '@/components/AnimatedBackground';
import { ThreatRadar } from '@/components/ThreatRadar';
import { SecurityConsole } from '@/components/SecurityConsole';
import { RedFlagCard } from '@/components/RedFlagCard';
import { SafeActionButton } from '@/components/SafeActionButton';
import { LinkInspector } from '@/components/LinkInspector';
import { HighlightedMessage } from '@/components/HighlightedMessage';
import { RiskMeter } from '@/components/RiskMeter';
import { analyzeMessage } from '@/lib/analyzer';
import { getRandomScam, categoryLabels, tacticLabels } from '@/data/sampleScams';
import { AnalysisResult } from '@/types/analysis';
import { useUserStats } from '@/hooks/useUserStats';
import { Link } from 'react-router-dom';

export default function Index() {
  const [message, setMessage] = useState('');
  const [url, setUrl] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const { recordAnalysis } = useUserStats();

  const handleAnalyze = async () => {
    if (!message.trim()) return;
    
    setIsAnalyzing(true);
    setResult(null);
    setCurrentStep(0);

    const analysisResult = analyzeMessage(message, url || undefined);
    
    // Simulate step-by-step analysis
    for (let i = 0; i < analysisResult.analysisSteps.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 200));
      setCurrentStep(i);
    }

    await new Promise(resolve => setTimeout(resolve, 300));
    setResult(analysisResult);
    setIsAnalyzing(false);
    recordAnalysis(analysisResult.riskScore);
  };

  const handleDemoMode = () => {
    const scam = getRandomScam();
    setMessage(scam.message);
    setUrl('');
  };

  return (
    <div className="min-h-screen relative">
      <AnimatedBackground />
      
      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Shield className="w-10 h-10 text-primary" />
            <h1 className="text-4xl font-bold neon-text-cyan">FraudLens</h1>
          </div>
          <p className="text-muted-foreground max-w-xl mx-auto">
            AI-powered scam detection for India. Analyze suspicious messages and protect yourself from fraud.
          </p>
          <div className="flex justify-center gap-4 mt-6">
            <Link to="/training">
              <Button variant="outline" className="btn-neon">Training Simulator</Button>
            </Link>
            <Link to="/dashboard">
              <Button variant="outline" className="btn-neon">Dashboard</Button>
            </Link>
          </div>
        </motion.div>

        {/* Main Grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Panel - Input */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-card-glow p-6"
          >
            <div className="flex items-center gap-2 mb-4">
              <MessageSquare className="w-5 h-5 text-primary" />
              <h2 className="font-semibold">Message Input</h2>
            </div>

            <Textarea
              placeholder="Paste suspicious message here..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="min-h-[200px] bg-background/50 border-border/50 mb-4 font-mono text-sm"
            />

            <div className="flex items-center gap-2 mb-4">
              <Link2 className="w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Optional: Enter URL to analyze"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="bg-background/50 border-border/50"
              />
            </div>

            <div className="flex gap-3">
              <Button 
                onClick={handleAnalyze} 
                disabled={isAnalyzing || !message.trim()}
                className="flex-1 btn-neon bg-primary text-primary-foreground"
              >
                <Shield className="w-4 h-4 mr-2" />
                {isAnalyzing ? 'Analyzing...' : 'Analyze'}
              </Button>
              <Button 
                variant="outline" 
                onClick={handleDemoMode}
                className="btn-neon"
              >
                <Zap className="w-4 h-4 mr-2" />
                Demo
              </Button>
            </div>

            {/* Console */}
            {(isAnalyzing || result) && (
              <div className="mt-6">
                <SecurityConsole 
                  steps={result?.analysisSteps || []}
                  currentStep={currentStep}
                  isComplete={!!result}
                />
              </div>
            )}
          </motion.div>

          {/* Center Panel - Radar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-card-glow p-6 flex flex-col items-center justify-center"
          >
            <ThreatRadar 
              isScanning={isAnalyzing}
              threatLevel={result?.threatLevel || null}
              riskScore={result?.riskScore ?? null}
            />

            {result && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-6 text-center"
              >
                <div className="text-sm text-muted-foreground mb-2">Category Detected</div>
                <div className="text-lg font-semibold text-primary">
                  {result.category ? categoryLabels[result.category] : 'Unknown'}
                </div>
                
                {result.tactics.length > 0 && (
                  <div className="mt-4">
                    <div className="text-xs text-muted-foreground mb-2">Tactics Used</div>
                    <div className="flex flex-wrap justify-center gap-2">
                      {result.tactics.map(tactic => (
                        <span key={tactic} className="text-xs px-2 py-1 rounded bg-secondary/50 text-secondary-foreground">
                          {tacticLabels[tactic]}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </motion.div>

          {/* Right Panel - Results */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-4"
          >
            {result ? (
              <>
                {/* Red Flags */}
                <div className="glass-card p-4">
                  <h3 className="font-semibold mb-3 text-sm">Red Flags Detected</h3>
                  <div className="space-y-2">
                    {result.redFlags.map((flag, i) => (
                      <RedFlagCard key={flag.id} flag={flag} index={i} />
                    ))}
                  </div>
                </div>

                {/* Link Analysis */}
                {result.linkAnalysis && (
                  <LinkInspector analysis={result.linkAnalysis} />
                )}

                {/* Safe Actions */}
                <div className="glass-card p-4">
                  <h3 className="font-semibold mb-3 text-sm">Recommended Actions</h3>
                  <div className="space-y-2">
                    {result.safeActions.slice(0, 3).map((action, i) => (
                      <SafeActionButton key={action.id} action={action} index={i} />
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <div className="glass-card p-8 text-center">
                <Shield className="w-16 h-16 mx-auto text-muted-foreground/30 mb-4" />
                <p className="text-muted-foreground">
                  Paste a message and click Analyze to see results
                </p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
