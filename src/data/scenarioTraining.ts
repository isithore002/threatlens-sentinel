export interface TrainingScenario {
  id: string;
  message: string;
  sender: string;
  timestamp: string;
  options: ScenarioOption[];
  correctOptionId: string;
  explanation: string;
  redFlags: string[];
  category: string;
  points: number;
}

export interface ScenarioOption {
  id: string;
  label: string;
  description: string;
  isCorrect: boolean;
}

export const trainingScenarios: TrainingScenario[] = [
  {
    id: '1',
    message: 'Dear Customer, Your SBI account will be blocked within 24 hours. Click here to update KYC: sbi-kyc-secure.com. Regards, SBI Team',
    sender: 'SBI-ALERTS',
    timestamp: '10:32 AM',
    options: [
      { id: 'a', label: 'Click the link', description: 'Click and update KYC to save account', isCorrect: false },
      { id: 'b', label: 'Reply with details', description: 'Send account details to verify', isCorrect: false },
      { id: 'c', label: 'Verify officially', description: 'Call official SBI helpline or visit branch', isCorrect: true },
      { id: 'd', label: 'Ignore message', description: 'Delete without any action', isCorrect: false },
    ],
    correctOptionId: 'c',
    explanation: 'Banks never send KYC update links via SMS. The domain "sbi-kyc-secure.com" is fake. Always visit the official SBI website directly or contact your branch. Ignoring is not ideal as you should report such messages.',
    redFlags: ['Unofficial domain', 'Creates urgency with deadline', 'Generic greeting'],
    category: 'KYC Scam',
    points: 100,
  },
  {
    id: '2',
    message: 'Congratulations! You won Rs 50,00,000 in Amazon Lucky Draw! Claim your prize: amazon-winner2024.com. Enter details within 1 hour!',
    sender: '+91 9876543210',
    timestamp: '2:15 PM',
    options: [
      { id: 'a', label: 'Claim prize', description: 'Click link to get the money', isCorrect: false },
      { id: 'b', label: 'Report as spam', description: 'Report and block the number', isCorrect: true },
      { id: 'c', label: 'Share with friends', description: 'Tell others about this opportunity', isCorrect: false },
      { id: 'd', label: 'Call the number', description: 'Call to verify if prize is real', isCorrect: false },
    ],
    correctOptionId: 'b',
    explanation: 'Legitimate companies never announce winners via random SMS with suspicious links. Amazon would never use "amazon-winner2024.com" - this is a phishing domain. Report such messages to protect others.',
    redFlags: ['Unsolicited prize', 'Unknown sender number', 'Fake domain', 'Extreme urgency'],
    category: 'Lottery Scam',
    points: 100,
  },
  {
    id: '3',
    message: 'This is Mumbai Police. Your Aadhar card is used in money laundering case. Share details to clear your name or face arrest. Call: 9876543210',
    sender: 'MUMPOL',
    timestamp: '11:45 AM',
    options: [
      { id: 'a', label: 'Call immediately', description: 'Call to clarify the situation', isCorrect: false },
      { id: 'b', label: 'Share Aadhar', description: 'Provide details to prove innocence', isCorrect: false },
      { id: 'c', label: 'Ignore & report', description: 'Report to cyber crime portal', isCorrect: true },
      { id: 'd', label: 'Pay to settle', description: 'Offer money to make it go away', isCorrect: false },
    ],
    correctOptionId: 'c',
    explanation: 'Police never contact via SMS threatening arrest. They don\'t ask for personal details over phone. This is a classic fear-based scam. Report to cybercrime.gov.in immediately.',
    redFlags: ['Threatening arrest', 'Asking for personal details', 'Fear tactics', 'Unofficial communication'],
    category: 'Authority Impersonation',
    points: 150,
  },
  {
    id: '4',
    message: 'Your OTP for Rs 49,999 transaction is 847293. If not done by you, share this OTP to our executive to cancel: 9988776655',
    sender: 'VM-BANKXY',
    timestamp: '4:20 PM',
    options: [
      { id: 'a', label: 'Share OTP', description: 'Give OTP to stop the transaction', isCorrect: false },
      { id: 'b', label: 'Call the number', description: 'Verify with the given number', isCorrect: false },
      { id: 'c', label: 'Block & report', description: 'Never share OTP, report to bank', isCorrect: true },
      { id: 'd', label: 'Wait and watch', description: 'See if money actually gets debited', isCorrect: false },
    ],
    correctOptionId: 'c',
    explanation: 'NEVER share OTP with anyone, even to "cancel" a transaction. Banks never ask for OTP to cancel transactions. If concerned, call your bank\'s official number directly.',
    redFlags: ['Asking for OTP', 'Fake urgency', 'Providing unofficial number'],
    category: 'OTP Scam',
    points: 150,
  },
  {
    id: '5',
    message: 'Hi, I am HR from TCS. Your resume is selected. Salary: Rs 75,000/month. Work from home. Deposit Rs 5,000 for laptop security. WhatsApp: 9876543210',
    sender: '+91 7654321098',
    timestamp: '9:00 AM',
    options: [
      { id: 'a', label: 'Pay deposit', description: 'Pay to secure the job', isCorrect: false },
      { id: 'b', label: 'Ask for details', description: 'Reply asking for more information', isCorrect: false },
      { id: 'c', label: 'Verify on LinkedIn', description: 'Check TCS official careers page', isCorrect: true },
      { id: 'd', label: 'WhatsApp the HR', description: 'Connect on WhatsApp for discussion', isCorrect: false },
    ],
    correctOptionId: 'c',
    explanation: 'Legitimate companies never ask for deposits during hiring. TCS and other MNCs have official recruitment processes. Always verify job offers through official company websites and LinkedIn.',
    redFlags: ['Asking for deposit', 'Unsolicited job offer', 'WhatsApp for official HR', 'Too good salary'],
    category: 'Job Scam',
    points: 100,
  },
  {
    id: '6',
    message: 'Your parcel from UK is stuck at customs. Pay Rs 999 customs duty within 2 hours or it will be returned. Pay: fedex-customs.co.in/pay',
    sender: 'FD-CUSTOMS',
    timestamp: '3:30 PM',
    options: [
      { id: 'a', label: 'Pay duty', description: 'Pay to release the parcel', isCorrect: false },
      { id: 'b', label: 'Click to check', description: 'Visit link to verify parcel status', isCorrect: false },
      { id: 'c', label: 'Verify officially', description: 'Check on official FedEx website', isCorrect: true },
      { id: 'd', label: 'Reply to sender', description: 'Ask who sent the parcel', isCorrect: false },
    ],
    correctOptionId: 'c',
    explanation: 'FedEx and courier companies don\'t use domains like "fedex-customs.co.in". Real customs duties are paid through official channels. Always track parcels on official courier websites.',
    redFlags: ['Unofficial domain', 'Unexpected parcel', 'Small payment amount', 'Extreme urgency'],
    category: 'Delivery Scam',
    points: 100,
  },
  {
    id: '7',
    message: 'Invest Rs 10,000 in our crypto trading bot. Guaranteed 50% returns weekly! Already 10,000+ investors. Join: cryptobot-profits.com/invest',
    sender: '+91 8765432109',
    timestamp: '6:45 PM',
    options: [
      { id: 'a', label: 'Invest now', description: 'Start with small amount to test', isCorrect: false },
      { id: 'b', label: 'Ask for proof', description: 'Request investment proof from sender', isCorrect: false },
      { id: 'c', label: 'Report scam', description: 'Report to cyber crime and block', isCorrect: true },
      { id: 'd', label: 'Research online', description: 'Google the website for reviews', isCorrect: false },
    ],
    correctOptionId: 'c',
    explanation: 'No legitimate investment can guarantee 50% weekly returns - that\'s 2500% annually! This is a classic Ponzi scheme structure. Report such scams to protect others.',
    redFlags: ['Guaranteed returns', 'Unrealistic percentages', 'Pressure to invest', 'Unregistered platform'],
    category: 'Investment Scam',
    points: 150,
  },
  {
    id: '8',
    message: 'Hey, I am stuck abroad and lost my wallet. Need Rs 30,000 urgently for hotel and flight. Will return double when I reach. Please help - your cousin Rahul',
    sender: '+1 555-123-4567',
    timestamp: '11:00 PM',
    options: [
      { id: 'a', label: 'Send money', description: 'Help family in emergency', isCorrect: false },
      { id: 'b', label: 'Ask for proof', description: 'Request video call verification', isCorrect: false },
      { id: 'c', label: 'Call known number', description: 'Contact Rahul on his saved number', isCorrect: true },
      { id: 'd', label: 'Ignore message', description: 'Don\'t respond to unknown number', isCorrect: false },
    ],
    correctOptionId: 'c',
    explanation: 'Scammers impersonate family members to create urgency. Always verify by calling the person\'s known phone number or contacting other family members. Never send money based on messages alone.',
    redFlags: ['Unknown international number', 'Emergency money request', 'Promise to return more', 'Late night message'],
    category: 'Impersonation Scam',
    points: 150,
  },
];

export const getScenarioById = (id: string): TrainingScenario | undefined => {
  return trainingScenarios.find(scenario => scenario.id === id);
};
