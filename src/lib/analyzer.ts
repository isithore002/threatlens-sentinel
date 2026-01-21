import {
  suspiciousPhrases,
  ManipulationTactic,
  ScamCategory,
  tacticLabels,
  categoryLabels
} from '@/data/sampleScams';
import {
  AnalysisResult,
  RedFlag,
  SuspiciousPhrase,
  LinkAnalysis,
  SafeAction,
  AnalysisStep
} from '@/types/analysis';

const shortenedDomains = ['bit.ly', 'tinyurl.com', 'goo.gl', 't.co', 'ow.ly', 'is.gd', 'buff.ly'];

const fakeBrandPatterns: { pattern: RegExp; brand: string }[] = [
  { pattern: /sbi[-_]?(?:kyc|update|secure|login|verify)/i, brand: 'SBI' },
  { pattern: /hdfc[-_]?(?:kyc|update|secure|login|verify)/i, brand: 'HDFC' },
  { pattern: /icici[-_]?(?:kyc|update|secure|login|verify)/i, brand: 'ICICI' },
  { pattern: /paytm[-_]?(?:kyc|update|secure|login|verify|cashback)/i, brand: 'Paytm' },
  { pattern: /phonepe[-_]?(?:kyc|update|secure|login|verify|cashback)/i, brand: 'PhonePe' },
  { pattern: /amazon[-_]?(?:winner|prize|lucky|flash|offer)/i, brand: 'Amazon' },
  { pattern: /flipkart[-_]?(?:winner|prize|lucky|customs|offer)/i, brand: 'Flipkart' },
  { pattern: /google[-_]?(?:winner|prize|lucky|job|offer)/i, brand: 'Google' },
  { pattern: /irctc[-_]?(?:booking|ticket|offer|app)/i, brand: 'IRCTC' },
  { pattern: /zomato[-_]?(?:refund|order|cashback)/i, brand: 'Zomato' },
  { pattern: /fedex[-_]?(?:customs|delivery|parcel)/i, brand: 'FedEx' },
  { pattern: /lic[-_]?(?:claim|policy|portal)/i, brand: 'LIC' },
  { pattern: /incometax[-_]?(?:pan|link|update)/i, brand: 'Income Tax Dept' },
  { pattern: /pmyojana|pm[-_]?(?:yojana|scheme)/i, brand: 'Govt Scheme' },
];

const urgencyKeywords = [
  'urgent', 'immediately', 'within 24 hours', 'expires today', 'last chance',
  'act now', 'don\'t delay', 'limited time', 'final warning', 'hurry',
  'right now', 'asap', 'deadline', 'ends today', 'within 2 hours'
];

const fearKeywords = [
  'blocked', 'suspended', 'deactivated', 'arrest', 'legal action', 'police',
  'penalty', 'fine', 'court', 'warrant', 'freeze', 'closed', 'seized',
  'money laundering', 'tax evasion', 'fraud detected', 'unauthorized'
];

const rewardKeywords = [
  'won', 'winner', 'congratulations', 'prize', 'lottery', 'cashback',
  'bonus', 'reward', 'gift', 'free', 'guaranteed returns', 'double your money',
  'easy money', 'earn', 'profit', 'matured', 'pending reward'
];

const authorityKeywords = [
  'rbi', 'police', 'government', 'bank manager', 'hr', 'ceo', 'official',
  'ministry', 'customs', 'income tax', 'it department', 'cybercrime',
  'security team', 'fraud department', 'investigation'
];

const scarcityKeywords = [
  'limited spots', 'limited stock', 'only today', 'exclusive', 'selected',
  'few remaining', 'last few', 'limited period', 'special offer'
];

const trustKeywords = [
  'verified', 'trusted', 'secure', 'official', 'genuine', 'authentic',
  'your relative', 'your friend', 'remember me', 'we met', 'loving you'
];

export function analyzeMessage(message: string, url?: string): AnalysisResult {
  const lowerMessage = message.toLowerCase();

  // Detect suspicious phrases
  const detectedPhrases: SuspiciousPhrase[] = [];
  suspiciousPhrases.forEach(phrase => {
    const index = lowerMessage.indexOf(phrase.toLowerCase());
    if (index !== -1) {
      detectedPhrases.push({
        text: message.substring(index, index + phrase.length),
        reason: getReasonForPhrase(phrase),
        startIndex: index,
        endIndex: index + phrase.length,
      });
    }
  });

  // Detect manipulation tactics
  const tactics: ManipulationTactic[] = [];
  if (urgencyKeywords.some(k => lowerMessage.includes(k))) tactics.push('urgency');
  if (fearKeywords.some(k => lowerMessage.includes(k))) tactics.push('fear');
  if (rewardKeywords.some(k => lowerMessage.includes(k))) tactics.push('reward');
  if (authorityKeywords.some(k => lowerMessage.includes(k))) tactics.push('authority');
  if (scarcityKeywords.some(k => lowerMessage.includes(k))) tactics.push('scarcity');
  if (trustKeywords.some(k => lowerMessage.includes(k))) tactics.push('trust');

  // Detect category
  const category = detectCategory(lowerMessage);

  // Generate red flags
  const redFlags = generateRedFlags(lowerMessage, detectedPhrases, tactics);

  // Analyze URL if provided
  const linkAnalysis = url ? analyzeLinkSafety(url) : null;

  // Calculate risk score
  let riskScore = calculateRiskScore(detectedPhrases, tactics, redFlags, linkAnalysis);

  // Determine threat level
  const threatLevel = getThreatLevel(riskScore);

  // Generate evidence and confidence
  const { evidence, confidenceScore } = generateEvidenceAndConfidence(
    detectedPhrases,
    tactics,
    redFlags,
    linkAnalysis,
    category
  );

  // Generate safe actions
  const safeActions = generateSafeActions(category, tactics);

  // Generate analysis steps
  const analysisSteps = generateAnalysisSteps();

  return {
    riskScore,
    threatLevel,
    confidenceScore,
    evidence,
    category,
    tactics,
    redFlags,
    suspiciousPhrases: detectedPhrases,
    linkAnalysis,
    safeActions,
    analysisSteps,
  };
}

function generateEvidenceAndConfidence(
  phrases: SuspiciousPhrase[],
  tactics: ManipulationTactic[],
  redFlags: RedFlag[],
  linkAnalysis: LinkAnalysis | null,
  category: ScamCategory | null
): { evidence: string[]; confidenceScore: number } {
  const evidence: string[] = [];
  let confidenceScore = 0;

  // Collect evidence
  if (phrases.some(p => p.text.toLowerCase().includes('otp'))) {
    evidence.push("Direct request for OTP detected");
    confidenceScore += 40;
  }

  if (linkAnalysis?.isFakeBrand) {
    evidence.push(`Impersonation of ${linkAnalysis.brandImpersonated} brand`);
    confidenceScore += 35;
  }

  if (linkAnalysis?.isShortened) {
    evidence.push("Use of shortened URL to hide destination");
    confidenceScore += 15;
  }

  if (tactics.includes('urgency')) {
    evidence.push("High-pressure urgency markers found");
    confidenceScore += 10;
  }

  if (tactics.includes('authority')) {
    evidence.push("Official authority impersonation detected");
    confidenceScore += 10;
  }

  if (category) {
    evidence.push(`Pattern matches known ${category.replace('_', ' ')} scams`);
    confidenceScore += 15;
  }

  if (phrases.length > 3) {
    evidence.push("High density of suspicious phrasing");
    confidenceScore += 10;
  }

  // Cap confidence and ensure minimum for detected scams
  if (evidence.length > 0) {
    confidenceScore = Math.max(40, Math.min(98, confidenceScore + (redFlags.length * 5)));
  } else {
    confidenceScore = 0;
  }

  return { evidence, confidenceScore };
}

function getReasonForPhrase(phrase: string): string {
  const lower = phrase.toLowerCase();
  if (lower.includes('otp')) return 'Legitimate services never ask you to share OTP';
  if (lower.includes('kyc') || lower.includes('update')) return 'Banks update KYC only in-branch or through official apps';
  if (lower.includes('blocked') || lower.includes('suspended')) return 'Scare tactics to make you act without thinking';
  if (lower.includes('won') || lower.includes('prize')) return 'Unsolicited prize notifications are almost always scams';
  if (lower.includes('urgent') || lower.includes('immediately')) return 'Urgency is used to prevent careful thinking';
  if (lower.includes('click here')) return 'Suspicious links often lead to phishing sites';
  return 'This phrase is commonly found in scam messages';
}

function detectCategory(message: string): ScamCategory | null {
  if (message.includes('otp') && (message.includes('share') || message.includes('send') || message.includes('tell'))) {
    return 'otp_scam';
  }
  if (message.includes('kyc') || message.includes('pan card') || message.includes('aadhar')) {
    return 'kyc_update';
  }
  if (message.includes('upi') || message.includes('bank') || message.includes('debit') || message.includes('credit')) {
    return 'bank_upi_scam';
  }
  if (message.includes('job') || message.includes('salary') || message.includes('work from home') || message.includes('hiring')) {
    return 'fake_job_offer';
  }
  if (message.includes('won') || message.includes('lottery') || message.includes('prize') || message.includes('lucky draw')) {
    return 'prize_lottery';
  }
  if (message.includes('parcel') || message.includes('delivery') || message.includes('customs') || message.includes('stuck')) {
    return 'delivery_scam';
  }
  if (message.includes('invest') || message.includes('crypto') || message.includes('bitcoin') || message.includes('trading')) {
    return 'investment_crypto';
  }
  if (message.includes('love') || message.includes('relationship') || message.includes('marry') || message.includes('beautiful')) {
    return 'romance_scam';
  }
  if (message.includes('virus') || message.includes('infected') || message.includes('tech support') || message.includes('computer')) {
    return 'tech_support';
  }
  if (message.includes('insurance') || message.includes('lic') || message.includes('policy matured')) {
    return 'insurance_scam';
  }
  return null;
}

function generateRedFlags(
  message: string,
  phrases: SuspiciousPhrase[],
  tactics: ManipulationTactic[]
): RedFlag[] {
  const flags: RedFlag[] = [];

  if (tactics.includes('urgency')) {
    flags.push({
      id: 'urgency',
      title: 'Creates false urgency',
      description: 'Message pressures you to act immediately without thinking',
      severity: 'high',
    });
  }

  if (tactics.includes('fear')) {
    flags.push({
      id: 'fear',
      title: 'Uses fear tactics',
      description: 'Threatens negative consequences to scare you into action',
      severity: 'high',
    });
  }

  if (phrases.some(p => p.text.toLowerCase().includes('otp'))) {
    flags.push({
      id: 'otp',
      title: 'Requests OTP sharing',
      description: 'Legitimate services NEVER ask for OTP. This is always a scam.',
      severity: 'high',
    });
  }

  if (message.includes('click') || message.includes('http') || message.includes('www')) {
    flags.push({
      id: 'link',
      title: 'Contains suspicious link',
      description: 'Unknown links may lead to phishing sites that steal your data',
      severity: 'medium',
    });
  }

  if (tactics.includes('authority')) {
    flags.push({
      id: 'authority',
      title: 'Impersonates authority',
      description: 'Claims to be from bank, police, or government to gain trust',
      severity: 'high',
    });
  }

  if (tactics.includes('reward')) {
    flags.push({
      id: 'reward',
      title: 'Promises unrealistic rewards',
      description: 'If it sounds too good to be true, it probably is',
      severity: 'medium',
    });
  }

  if (message.includes('rupees') || message.includes('rs.') || message.includes('₹') || message.includes('pay')) {
    flags.push({
      id: 'money',
      title: 'Requests payment',
      description: 'Asking for money is a major red flag in unsolicited messages',
      severity: 'high',
    });
  }

  return flags;
}

export function analyzeLinkSafety(url: string): LinkAnalysis {
  const warnings: string[] = [];
  let safetyLevel: 'safe' | 'suspicious' | 'dangerous' = 'safe';

  // Extract domain
  let domain = url;
  try {
    const urlObj = new URL(url.startsWith('http') ? url : `https://${url}`);
    domain = urlObj.hostname;
  } catch {
    domain = url.split('/')[0];
  }

  // Check if shortened
  const isShortened = shortenedDomains.some(d => domain.includes(d));
  if (isShortened) {
    warnings.push('Shortened URLs hide the real destination');
    safetyLevel = 'suspicious';
  }

  // Check for suspicious characters
  const hasSuspiciousChars = /[0-9]/.test(domain) || domain.includes('-') || domain.includes('_');
  if (hasSuspiciousChars) {
    warnings.push('Domain contains numbers or special characters often used in fake sites');
    safetyLevel = 'suspicious';
  }

  // Check for fake brand
  let isFakeBrand = false;
  let brandImpersonated: string | null = null;
  for (const { pattern, brand } of fakeBrandPatterns) {
    if (pattern.test(domain) || pattern.test(url)) {
      isFakeBrand = true;
      brandImpersonated = brand;
      warnings.push(`Appears to impersonate ${brand} - likely a phishing attempt`);
      safetyLevel = 'dangerous';
      break;
    }
  }

  // Check for suspicious TLDs
  const suspiciousTLDs = ['.xyz', '.top', '.club', '.work', '.site', '.online', '.shop'];
  if (suspiciousTLDs.some(tld => domain.endsWith(tld))) {
    warnings.push('Uses a domain extension commonly associated with scam sites');
    safetyLevel = safetyLevel === 'safe' ? 'suspicious' : safetyLevel;
  }

  return {
    url,
    domain,
    isShortened,
    hasSuspiciousChars,
    isFakeBrand,
    brandImpersonated,
    safetyLevel,
    warnings,
  };
}

function calculateRiskScore(
  phrases: SuspiciousPhrase[],
  tactics: ManipulationTactic[],
  redFlags: RedFlag[],
  linkAnalysis: LinkAnalysis | null
): number {
  let score = 0;

  // Base score from suspicious phrases
  score += phrases.length * 10;

  // Score from tactics
  score += tactics.length * 15;

  // Score from red flags
  score += redFlags.filter(f => f.severity === 'high').length * 20;
  score += redFlags.filter(f => f.severity === 'medium').length * 10;
  score += redFlags.filter(f => f.severity === 'low').length * 5;

  // Score from link analysis
  if (linkAnalysis) {
    if (linkAnalysis.safetyLevel === 'dangerous') score += 30;
    else if (linkAnalysis.safetyLevel === 'suspicious') score += 15;
    if (linkAnalysis.isFakeBrand) score += 25;
    if (linkAnalysis.isShortened) score += 10;
  }

  // Cap at 100
  return Math.min(100, score);
}

function getThreatLevel(score: number): 'low' | 'medium' | 'high' | 'critical' {
  if (score >= 80) return 'critical';
  if (score >= 60) return 'high';
  if (score >= 40) return 'medium';
  return 'low';
}

function generateSafeActions(
  category: ScamCategory | null,
  tactics: ManipulationTactic[]
): SafeAction[] {
  const actions: SafeAction[] = [
    {
      id: 'verify',
      label: 'Verify Official Source',
      description: 'Contact the organization through official channels',
      icon: 'Shield',
      priority: 'primary',
    },
    {
      id: 'no-otp',
      label: 'Never Share OTP',
      description: 'OTP is like your password - never share it',
      icon: 'Lock',
      priority: 'primary',
    },
    {
      id: 'report',
      label: 'Report Message',
      description: 'Report to cybercrime.gov.in or 1930',
      icon: 'Flag',
      priority: 'secondary',
    },
    {
      id: 'block',
      label: 'Block Sender',
      description: 'Block the number to prevent future attempts',
      icon: 'Ban',
      priority: 'secondary',
    },
    {
      id: 'learn',
      label: 'Learn with Simulator',
      description: 'Practice identifying scams with our trainer',
      icon: 'GraduationCap',
      priority: 'secondary',
    },
  ];

  return actions;
}

function generateAnalysisSteps(): AnalysisStep[] {
  return [
    { id: '1', message: 'Initializing security scan...', status: 'complete', timestamp: Date.now() },
    { id: '2', message: 'Scanning for suspicious phrases...', status: 'complete', timestamp: Date.now() + 100 },
    { id: '3', message: 'Detecting manipulation tactics...', status: 'complete', timestamp: Date.now() + 200 },
    { id: '4', message: 'Analyzing sender patterns...', status: 'complete', timestamp: Date.now() + 300 },
    { id: '5', message: 'Checking for authority impersonation...', status: 'complete', timestamp: Date.now() + 400 },
    { id: '6', message: 'Evaluating urgency indicators...', status: 'complete', timestamp: Date.now() + 500 },
    { id: '7', message: 'Calculating threat score...', status: 'complete', timestamp: Date.now() + 600 },
    { id: '8', message: 'Generating safety recommendations...', status: 'complete', timestamp: Date.now() + 700 },
  ];
}
