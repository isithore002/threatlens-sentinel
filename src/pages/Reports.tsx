import { motion } from 'framer-motion';
import { FileText, ArrowLeft, Clock, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { AnimatedBackground } from '@/components/AnimatedBackground';
import { Link } from 'react-router-dom';

export default function Reports() {
  // Mock data for reports
  const reports = [
    { id: 1, date: '2024-01-15', type: 'KYC Scam', riskScore: 95, status: 'threat' },
    { id: 2, date: '2024-01-14', type: 'Job Scam', riskScore: 88, status: 'threat' },
    { id: 3, date: '2024-01-14', type: 'Legitimate', riskScore: 12, status: 'safe' },
    { id: 4, date: '2024-01-13', type: 'OTP Scam', riskScore: 97, status: 'threat' },
  ];

  return (
    <div className="min-h-screen relative">
      <AnimatedBackground />
      
      <div className="relative z-10 container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold neon-text-cyan flex items-center gap-3">
            <FileText className="w-8 h-8" />
            Analysis Reports
          </h1>
          <p className="text-muted-foreground mt-1">History of your scam analysis sessions</p>
        </motion.div>

        <div className="space-y-4">
          {reports.map((report, i) => (
            <motion.div
              key={report.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-4 flex items-center gap-4"
            >
              <div className={`p-3 rounded-lg ${
                report.status === 'threat' ? 'bg-neon-red/20' : 'bg-neon-green/20'
              }`}>
                {report.status === 'threat' 
                  ? <AlertTriangle className="w-5 h-5 text-neon-red" />
                  : <CheckCircle2 className="w-5 h-5 text-neon-green" />
                }
              </div>
              
              <div className="flex-1">
                <div className="font-medium">{report.type}</div>
                <div className="text-xs text-muted-foreground flex items-center gap-2">
                  <Clock className="w-3 h-3" />
                  {report.date}
                </div>
              </div>
              
              <div className={`text-2xl font-mono font-bold ${
                report.riskScore > 50 ? 'text-neon-red' : 'text-neon-green'
              }`}>
                {report.riskScore}%
              </div>
            </motion.div>
          ))}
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
    </div>
  );
}
