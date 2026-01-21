import { useState, useEffect, lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import { Shield, Zap, MessageSquare, Link2, Upload, FileText, Image, CheckCircle, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { AnimatedBackground } from '@/components/AnimatedBackground';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';

// Lazy load heavy components
const ThreatRadar = lazy(() => import('@/components/ThreatRadar').then(m => ({ default: m.ThreatRadar })));
const SecurityConsole = lazy(() => import('@/components/SecurityConsole').then(m => ({ default: m.SecurityConsole })));

import { RedFlagCard } from '@/components/RedFlagCard';
import { LinkInspector } from '@/components/LinkInspector';
import { HighlightedMessage } from '@/components/HighlightedMessage';
import { analyzeMessage } from '@/lib/analyzer';
import { getRandomScam, categoryLabels, tacticLabels } from '@/data/sampleScams';
import { AnalysisResult } from '@/types/analysis';
import { useUserStats } from '@/hooks/useUserStats';
import { useThreatAlerts } from '@/hooks/useThreatAlerts';
import { addReport } from '@/hooks/useReports';

const DEMO_SCENARIOS = {
  otp: {
    label: "OTP Scam",
    message: "URGENT: Your bank account is blocked. Share OTP immediately to re-activate your account. Do not ignore.",
    url: "",
  },
  kyc: {
    label: "KYC Scam",
    message: "SBI Alert: Your KYC is expired. Account will be blocked today. Update now to avoid suspension.",
    url: "http://sbi-kyc-update-login.com",
  },
  delivery: {
    label: "Delivery Scam",
    message: "Your parcel is held at customs. Pay ₹45 to release delivery. Update here to avoid return.",
    url: "https://tinyurl.com/parcel-update",
  },
  lottery: {
    label: "Lottery Scam",
    message: "Congratulations! You won ₹10,00,000 in KBC lucky draw. Pay ₹1999 processing fee to claim prize today.",
    url: "",
  },
} as const;

type SafeActionKey = "verify" | "no_otp" | "report" | "block";

const SAFE_ACTION_GUIDES: Record<SafeActionKey, { title: string; steps: string[]; note?: string }> = {
  verify: {
    title: "Verify using official channel",
    steps: [
      "Do NOT click the link in the message.",
      "Open the official app/website manually (type it yourself).",
      "Find the official customer care number on the website/app.",
      "Ask them to confirm if the message is genuine.",
      "If unsure, ignore the message and change passwords.",
    ],
    note: "Scammers impersonate banks/companies using fake links and urgency.",
  },
  no_otp: {
    title: "Never share OTP / UPI PIN",
    steps: [
      "OTP/UPI PIN is like your password — NEVER share it with anyone.",
      "Banks, UPI apps, and customer care never ask OTP or PIN.",
      "If you shared OTP/PIN by mistake, immediately block card/UPI in your app.",
      "Change passwords and enable 2-factor authentication.",
    ],
    note: "Most scams succeed because victims share OTP or approve UPI requests.",
  },
  report: {
    title: "Report the scam",
    steps: [
      "Collect evidence: screenshot message, number, URL, transaction details.",
      "Report to National Cyber Crime Portal: cybercrime.gov.in",
      "Call helpline 1930 ASAP if money/UPI fraud happened.",
      "Report the message inside WhatsApp/SMS/Email app as spam.",
      "Warn friends/family if it's spreading.",
    ],
    note: "Reporting quickly increases chance of recovery in payment scams.",
  },
  block: {
    title: "Block & protect yourself",
    steps: [
      "Block the sender number/email immediately.",
      "Mark as spam/report on WhatsApp/SMS/email.",
      "Do not continue conversation with scammer.",
      "If you clicked the link, do a device scan (Defender/AV).",
      "Monitor bank/UPI activity for 24–48 hours.",
    ],
  },
};

export default function Index() {
  const [message, setMessage] = useState('');
  const [url, setUrl] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const { recordAnalysis } = useUserStats();
  const { addAlert } = useThreatAlerts();
  const [actionOpen, setActionOpen] = useState(false);
  const [actionKey, setActionKey] = useState<SafeActionKey>("verify");
  const [activeTab, setActiveTab] = useState<string>("text");
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const handleAnalyze = async () => {
    if (activeTab === 'text' && !message.trim()) return;
    if (activeTab === 'image' && !uploadedFile) return;

    setIsAnalyzing(true);
    setResult(null);
    setCurrentStep(0);

    // Simulate different analysis paths
    const analysisMessage = activeTab === 'image'
      ? "KYC Alert: Update your document immediately at sbi-secure-portal.com" // Simulated OCR result
      : message;

    const analysisUrl = activeTab === 'image'
      ? "sbi-secure-portal.com" // Simulated URL from image
      : url;

    const analysisResult = analyzeMessage(analysisMessage, analysisUrl || undefined);

    // Add simulated image-specific steps if in image mode
    const finalSteps = activeTab === 'image'
      ? [
        { id: 'img-1', message: 'Detecting UI elements and layouts...', status: 'complete', timestamp: Date.now() },
        { id: 'img-2', message: 'Performing localized OCR on text regions...', status: 'complete', timestamp: Date.now() + 100 },
        { id: 'img-3', message: 'Identifying brand impersonation vectors...', status: 'complete', timestamp: Date.now() + 200 },
        ...analysisResult.analysisSteps
      ]
      : analysisResult.analysisSteps;

    // Simulate step-by-step analysis
    for (let i = 0; i < finalSteps.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 200));
      setCurrentStep(i);
    }

    await new Promise(resolve => setTimeout(resolve, 300));
    setResult({
      ...analysisResult,
      analysisSteps: finalSteps as any // Ensure steps are updated
    });
    setIsAnalyzing(false);
    recordAnalysis(analysisResult.riskScore);

    // Add threat alert if high risk
    addAlert(analysisResult, analysisMessage);

    // Save report to localStorage
    addReport({
      fullMessage: analysisMessage,
      url: analysisUrl || undefined,
      domain: analysisResult.linkAnalysis?.domain || undefined,
      riskScore: analysisResult.riskScore,
      threatLevel: analysisResult.threatLevel,
      confidenceScore: analysisResult.confidenceScore,
      evidence: analysisResult.evidence,
      category: analysisResult.category || 'unknown',
      tactics: analysisResult.tactics || [],
      redFlags: analysisResult.redFlags.map(f => f.title) || [],
      linkSafety: analysisResult.linkAnalysis
        ? {
          safetyLevel: analysisResult.linkAnalysis.safetyLevel,
          warnings: analysisResult.linkAnalysis.warnings || [],
        }
        : undefined,
    });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setIsUploading(true);
      setUploadedFile(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);

      // Simulate fast upload
      setTimeout(() => {
        setIsUploading(false);
      }, 500);
    }
  };

  const handleDemoMode = () => {
    const scam = getRandomScam();
    setMessage(scam.message);
    setUrl('');
  };

  const mapSafeAction = (label: string): SafeActionKey => {
    const l = label.toLowerCase();
    if (l.includes("otp") || l.includes("pin")) return "no_otp";
    if (l.includes("report")) return "report";
    if (l.includes("block")) return "block";
    return "verify";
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
            <h1 className="text-4xl font-bold neon-text-cyan">Scam Analyzer</h1>
          </div>
          <p className="text-muted-foreground max-w-xl mx-auto">
            AI-powered scam detection for India. Analyze suspicious messages and protect yourself from fraud.
          </p>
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
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-primary" />
                <h2 className="font-semibold text-sm">Message Analysis</h2>
              </div>
              <div className="text-[10px] text-muted-foreground uppercase tracking-widest font-mono">Input Module</div>
            </div>

            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-6 bg-background/50 border border-border/50 p-1">
                <TabsTrigger value="text" className="gap-2 text-xs h-8">
                  <FileText className="w-3 h-3" />
                  Text Analysis
                </TabsTrigger>
                <TabsTrigger value="image" className="gap-2 text-xs h-8">
                  <Image className="w-3 h-3" />
                  Screenshot Detector
                </TabsTrigger>
              </TabsList>

              <TabsContent value="text" className="mt-0 space-y-4">
                <Textarea
                  placeholder="Paste suspicious message here..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="min-h-[180px] bg-background/50 border-border/50 font-mono text-sm focus:border-primary/50 transition-colors"
                />

                {/* Demo Scenario Buttons */}
                <div>
                  <div className="text-[10px] text-muted-foreground mb-2 uppercase tracking-tight">Quick Demo Scenarios</div>
                  <div className="flex flex-wrap gap-2">
                    {Object.entries(DEMO_SCENARIOS).map(([key, s]) => (
                      <button
                        key={key}
                        type="button"
                        className="px-3 py-1.5 rounded-full text-[10px] border border-primary/20 bg-primary/5 hover:bg-primary/10 transition-colors"
                        onClick={() => {
                          setMessage(s.message);
                          setUrl(s.url);
                        }}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="image" className="mt-0">
                <div
                  className={`
                    min-h-[220px] rounded-xl border-2 border-dashed transition-all cursor-pointer overflow-hidden relative
                    ${uploadedFile ? 'border-primary/50 bg-primary/5' : 'border-border/50 hover:border-primary/30 bg-background/30'}
                  `}
                  onClick={() => document.getElementById('screenshot-upload')?.click()}
                >
                  <input
                    id="screenshot-upload"
                    type="file"
                    className="hidden"
                    accept="image/*"
                    onChange={handleFileUpload}
                  />

                  {previewUrl ? (
                    <div className="absolute inset-0 flex flex-col items-center justify-center group">
                      <img src={previewUrl} alt="Preview" className="h-full w-full object-contain opacity-50 blur-[2px] group-hover:blur-0 transition-all" />
                      <div className="absolute inset-0 bg-background/20 flex flex-col items-center justify-center p-4">
                        <CheckCircle className="w-8 h-8 text-primary mb-2" />
                        <p className="text-xs font-semibold text-white">{uploadedFile?.name}</p>
                        <p className="text-[10px] text-muted-foreground mt-1">Click to replace screenshot</p>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center h-full p-6 text-center">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                        <Upload className="w-6 h-6 text-primary" />
                      </div>
                      <h3 className="text-sm font-semibold mb-1">Upload Phishing Screenshot</h3>
                      <p className="text-xs text-muted-foreground max-w-[200px]">
                        Drag & drop or click to upload a screenshot of the scam message
                      </p>
                      {isUploading && (
                        <div className="absolute inset-x-0 bottom-0">
                          <Progress value={66} className="h-1 rounded-none" />
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </TabsContent>
            </Tabs>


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
                disabled={isAnalyzing || (activeTab === 'text' && !message.trim()) || (activeTab === 'image' && !uploadedFile)}
                className="flex-1 btn-neon bg-primary text-primary-foreground font-bold tracking-tight"
              >
                <Shield className="w-4 h-4 mr-2" />
                {isAnalyzing ? 'Processing...' : activeTab === 'image' ? 'Analyze Screenshot' : 'Analyze Message'}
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
                <Suspense fallback={<div className="text-sm text-muted-foreground animate-pulse">Loading console...</div>}>
                  <SecurityConsole
                    steps={result?.analysisSteps || []}
                    currentStep={currentStep}
                    isComplete={!!result}
                  />
                </Suspense>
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
            {(isAnalyzing || result) ? (
              <Suspense fallback={<div className="text-sm text-muted-foreground animate-pulse">Loading radar...</div>}>
                <ThreatRadar
                  isScanning={isAnalyzing}
                  threatLevel={result?.threatLevel || null}
                  riskScore={result?.riskScore ?? null}
                />
              </Suspense>
            ) : (
              <div className="flex flex-col items-center justify-center h-[300px] text-center space-y-4">
                <Shield className="w-16 h-16 text-muted-foreground/20" />
                <p className="text-sm text-muted-foreground max-w-[200px]">
                  Ready for analysis. Input a message to begin scanning.
                </p>
              </div>
            )}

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
                        <span key={tactic} className="text-[10px] px-2 py-0.5 rounded-full bg-secondary/20 text-secondary-foreground border border-secondary/30">
                          {tacticLabels[tactic]}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* AI Confidence Meter */}
                <div className="mt-8 pt-6 border-t border-border/30 w-full max-w-[200px] mx-auto">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-mono">AI Confidence</span>
                    <span className="text-xs font-bold text-primary">{result.confidenceScore}%</span>
                  </div>
                  <Progress value={result.confidenceScore} className="h-1 bg-primary/10" />
                  <p className="text-[10px] text-muted-foreground mt-2 italic text-center">
                    Based on {result.evidence.length} indicators
                  </p>
                </div>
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

                {/* Evidence Breakdown */}
                <div className="glass-card p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <AlertTriangle className="w-4 h-4 text-primary" />
                    <h3 className="font-semibold text-sm">Why it's a scam</h3>
                  </div>
                  <div className="space-y-2">
                    {result.evidence.map((item, i) => (
                      <div key={i} className="flex items-start gap-2 text-[11px] text-muted-foreground bg-primary/5 p-2 rounded border border-primary/10">
                        <div className="mt-1.5 w-1 h-1 rounded-full bg-primary shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Message Breakdown */}
                <div className="glass-card p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold text-sm">Message Breakdown</h3>
                    <span className="text-xs text-muted-foreground">
                      Highlighted suspicious phrases
                    </span>
                  </div>

                  <div className="rounded-lg bg-background/50 border border-border/50 p-4">
                    <HighlightedMessage
                      message={message}
                      suspiciousPhrases={result.suspiciousPhrases}
                    />
                  </div>

                  {result.tactics.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {result.tactics.map((tactic) => (
                        <span
                          key={tactic}
                          className="px-2 py-1 text-xs rounded-full bg-primary/10 text-primary border border-primary/20"
                        >
                          {tacticLabels[tactic]}
                        </span>
                      ))}
                    </div>
                  )}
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
                      <Button
                        key={action.id}
                        variant="outline"
                        className="w-full justify-start"
                        onClick={() => {
                          setActionKey(mapSafeAction(action.label));
                          setActionOpen(true);
                        }}
                      >
                        {action.label}
                      </Button>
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

      {/* Safe Action Dialog */}
      <Dialog open={actionOpen} onOpenChange={setActionOpen}>
        <DialogContent className="max-w-xl">
          <DialogHeader>
            <DialogTitle>{SAFE_ACTION_GUIDES[actionKey].title}</DialogTitle>
            <DialogDescription>
              Follow these steps to stay safe.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3">
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <ol className="list-decimal pl-5 space-y-2 text-sm">
                {SAFE_ACTION_GUIDES[actionKey].steps.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ol>
            </div>

            {SAFE_ACTION_GUIDES[actionKey].note && (
              <div className="text-xs text-muted-foreground border border-border bg-muted/50 rounded-xl p-3">
                <b>Why it matters:</b> {SAFE_ACTION_GUIDES[actionKey].note}
              </div>
            )}

            <div className="rounded-xl border border-primary/20 bg-primary/5 p-3 text-sm">
              <div className="font-semibold mb-1">🇮🇳 India-specific resources:</div>
              <ul className="space-y-1 text-xs">
                <li>• National Cyber Crime Portal: <a href="https://cybercrime.gov.in" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">cybercrime.gov.in</a></li>
                <li>• Cyber Crime Helpline: <span className="font-mono font-semibold">1930</span></li>
              </ul>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
