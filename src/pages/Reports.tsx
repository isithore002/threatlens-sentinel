import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FileText, ArrowLeft, Clock, AlertTriangle, CheckCircle2, Trash2, Download, Copy } from 'lucide-react';
import { AnimatedBackground } from '@/components/AnimatedBackground';
import { Link } from 'react-router-dom';
import { getReports, clearReports, removeReport, ReportEntry } from '@/hooks/useReports';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

export default function Reports() {
  const [reports, setReports] = useState<ReportEntry[]>([]);
  const [selected, setSelected] = useState<ReportEntry | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setReports(getReports());
  }, []);

  const handleClearAll = () => {
    const confirmed = window.confirm('Are you sure you want to clear all saved reports? This action cannot be undone.');
    if (confirmed) {
      clearReports();
      setReports([]);
      toast.success('All reports cleared');
    }
  };

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getThreatStatus = (threatLevel: string) => {
    return threatLevel === 'critical' || threatLevel === 'high' ? 'threat' : 'safe';
  };

  const buildSummary = (r: ReportEntry) => {
    return [
      `ThreatLens Report`,
      `Date: ${formatDate(r.createdAt)}`,
      `Threat Level: ${r.threatLevel.toUpperCase()}`,
      `Risk Score: ${r.riskScore}/100`,
      `Category: ${r.category}`,
      r.domain ? `Domain: ${r.domain}` : "",
      r.url ? `URL: ${r.url}` : "",
      r.tactics?.length ? `Tactics: ${r.tactics.join(", ")}` : "",
      r.redFlags?.length ? `Red Flags:\n- ${r.redFlags.join("\n- ")}` : "",
      `\nMessage:\n${r.fullMessage}`,
    ]
      .filter(Boolean)
      .join("\n");
  };

  const copySummary = async (r: ReportEntry) => {
    const text = buildSummary(r);
    await navigator.clipboard.writeText(text);
    toast.success("Report summary copied to clipboard!");
  };

  const downloadJSON = (r: ReportEntry) => {
    const blob = new Blob([JSON.stringify(r, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `threatlens-report-${r.id}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    toast.success("JSON report downloaded!");
  };

  const handleDelete = (r: ReportEntry) => {
    const confirmed = window.confirm("Delete this report?");
    if (!confirmed) return;
    removeReport(r.id);
    setReports(getReports());
    setOpen(false);
    setSelected(null);
    toast.success("Report deleted");
  };

  return (
    <div className="min-h-screen relative">
      <AnimatedBackground />

      <div className="relative z-10 container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 flex items-center justify-between"
        >
          <div>
            <h1 className="text-3xl font-bold neon-text-cyan flex items-center gap-3">
              <FileText className="w-8 h-8" />
              Analysis Reports
            </h1>
            <p className="text-muted-foreground mt-1">History of your scam analysis sessions</p>
          </div>

          {reports.length > 0 && (
            <Button
              variant="destructive"
              onClick={handleClearAll}
              className="gap-2"
            >
              <Trash2 className="w-4 h-4" />
              Clear All
            </Button>
          )}
        </motion.div>

        <div className="space-y-4">
          {reports.map((report, i) => {
            const status = getThreatStatus(report.threatLevel);
            return (
              <motion.div
                key={report.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="glass-card p-4 flex items-center gap-4 hover:bg-accent/5 cursor-pointer transition-colors"
                onClick={() => {
                  setSelected(report);
                  setOpen(true);
                }}
              >
                <div className={`p-3 rounded-lg ${status === 'threat' ? 'bg-neon-red/20' : 'bg-neon-green/20'
                  }`}>
                  {status === 'threat'
                    ? <AlertTriangle className="w-5 h-5 text-neon-red" />
                    : <CheckCircle2 className="w-5 h-5 text-neon-green" />
                  }
                </div>

                <div className="flex-1 min-w-0">
                  <div className="font-medium truncate">{report.messagePreview}</div>
                  <div className="text-xs text-muted-foreground flex items-center gap-2 mt-1">
                    <Clock className="w-3 h-3" />
                    {formatDate(report.createdAt)}
                    {report.category && (
                      <>
                        <span>•</span>
                        <span className="capitalize">{report.category.replace(/_/g, ' ')}</span>
                      </>
                    )}
                  </div>
                </div>

                <div className={`text-2xl font-mono font-bold ${report.riskScore > 50 ? 'text-neon-red' : 'text-neon-green'
                  }`}>
                  {report.riskScore}%
                </div>
              </motion.div>
            );
          })}
        </div>

        {reports.length === 0 && (
          <div className="glass-card p-12 text-center">
            <FileText className="w-16 h-16 mx-auto text-muted-foreground/30 mb-4" />
            <p className="text-muted-foreground">No analysis reports yet</p>
            <Link to="/" className="text-primary hover:underline text-sm mt-2 inline-block">
              Start analyzing messages →
            </Link>
          </div>
        )}
      </div>

      {/* Report Details Modal */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Report Details</DialogTitle>
            <DialogDescription>
              {selected ? formatDate(selected.createdAt) : ""}
            </DialogDescription>
          </DialogHeader>

          {selected && (
            <div className="space-y-4">
              {/* Score + Threat */}
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary" className="text-base px-3 py-1">
                  Score: {selected.riskScore}/100
                </Badge>
                <Badge
                  variant={selected.threatLevel === 'critical' || selected.threatLevel === 'high' ? 'destructive' : 'outline'}
                  className="text-base px-3 py-1"
                >
                  Threat: {selected.threatLevel.toUpperCase()}
                </Badge>
                <Badge className="text-base px-3 py-1 capitalize border-primary/30 text-primary bg-primary/5">
                  AI Confidence: {selected.confidenceScore}%
                </Badge>
                <Badge className="text-base px-3 py-1 capitalize">
                  {selected.category.replace(/_/g, ' ')}
                </Badge>
              </div>

              {/* Evidence Breakdown */}
              {selected.evidence?.length > 0 && (
                <div className="rounded-lg border p-3 bg-primary/5 border-primary/20">
                  <div className="text-xs uppercase font-semibold text-primary mb-2">Why it was flagged</div>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {selected.evidence.map((e, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-muted-foreground">
                        <CheckCircle2 className="w-3 h-3 text-primary" />
                        {e}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* URL */}
              {(selected.url || selected.domain) && (
                <div className="rounded-lg border p-3 text-sm space-y-1 bg-muted/30">
                  {selected.domain && (
                    <div>
                      <span className="font-semibold">Domain:</span> {selected.domain}
                    </div>
                  )}
                  {selected.url && (
                    <div className="break-all">
                      <span className="font-semibold">URL:</span> {selected.url}
                    </div>
                  )}
                  {selected.linkSafety && (
                    <div>
                      <span className="font-semibold">Safety Level:</span>{' '}
                      <Badge variant={selected.linkSafety.safetyLevel === 'dangerous' ? 'destructive' : 'secondary'}>
                        {selected.linkSafety.safetyLevel}
                      </Badge>
                    </div>
                  )}
                </div>
              )}

              {/* Full Message */}
              <div className="rounded-lg border p-3 bg-muted/30">
                <div className="text-xs uppercase font-semibold opacity-70 mb-2">Message</div>
                <p className="whitespace-pre-wrap text-sm">{selected.fullMessage}</p>
              </div>

              {/* Tactics */}
              {selected.tactics?.length > 0 && (
                <div className="rounded-lg border p-3 bg-muted/30">
                  <div className="text-xs uppercase font-semibold opacity-70 mb-2">Manipulation Tactics</div>
                  <div className="flex flex-wrap gap-2">
                    {selected.tactics.map((t) => (
                      <Badge key={t} variant="secondary" className="capitalize">
                        {t}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {/* Red Flags */}
              {selected.redFlags?.length > 0 && (
                <div className="rounded-lg border p-3 bg-muted/30">
                  <div className="text-xs uppercase font-semibold opacity-70 mb-2">Red Flags Detected</div>
                  <ul className="list-disc pl-5 text-sm space-y-1">
                    {selected.redFlags.map((f, idx) => (
                      <li key={idx}>{f}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Link Safety Warnings */}
              {selected.linkSafety?.warnings?.length > 0 && (
                <div className="rounded-lg border p-3 bg-muted/30">
                  <div className="text-xs uppercase font-semibold opacity-70 mb-2">Link Safety Warnings</div>
                  <ul className="list-disc pl-5 text-sm space-y-1">
                    {selected.linkSafety.warnings.map((w, idx) => (
                      <li key={idx}>{w}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Actions */}
              <div className="flex flex-wrap gap-2 justify-end pt-2 border-t">
                <Button
                  variant="secondary"
                  onClick={() => copySummary(selected)}
                  className="gap-2"
                >
                  <Copy className="w-4 h-4" />
                  Copy Summary
                </Button>

                <Button
                  variant="secondary"
                  onClick={() => downloadJSON(selected)}
                  className="gap-2"
                >
                  <Download className="w-4 h-4" />
                  Download JSON
                </Button>

                <Button
                  variant="destructive"
                  onClick={() => handleDelete(selected)}
                  className="gap-2"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
