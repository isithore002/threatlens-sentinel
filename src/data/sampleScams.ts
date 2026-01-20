export interface ScamMessage {
  id: string;
  message: string;
  category: ScamCategory;
  riskScore: number;
  redFlags: string[];
  tactics: ManipulationTactic[];
}

export type ScamCategory = 
  | 'otp_scam'
  | 'bank_upi_scam'
  | 'fake_job_offer'
  | 'prize_lottery'
  | 'delivery_scam'
  | 'investment_crypto'
  | 'romance_scam'
  | 'tech_support'
  | 'kyc_update'
  | 'insurance_scam';

export type ManipulationTactic = 
  | 'urgency'
  | 'fear'
  | 'reward'
  | 'authority'
  | 'scarcity'
  | 'trust';

export const categoryLabels: Record<ScamCategory, string> = {
  otp_scam: 'OTP Scam',
  bank_upi_scam: 'Bank/UPI Scam',
  fake_job_offer: 'Fake Job Offer',
  prize_lottery: 'Prize/Lottery Scam',
  delivery_scam: 'Delivery Scam',
  investment_crypto: 'Investment/Crypto Scam',
  romance_scam: 'Romance Scam',
  tech_support: 'Tech Support Scam',
  kyc_update: 'KYC Update Scam',
  insurance_scam: 'Insurance Scam',
};

export const tacticLabels: Record<ManipulationTactic, string> = {
  urgency: 'Urgency',
  fear: 'Fear',
  reward: 'Reward/Greed',
  authority: 'Authority Impersonation',
  scarcity: 'Scarcity',
  trust: 'Trust Manipulation',
};

export const suspiciousPhrases = [
  'share otp',
  'send otp',
  'tell otp',
  'otp is required',
  'verify your account',
  'account will be blocked',
  'account suspended',
  'click here immediately',
  'urgent action required',
  'limited time offer',
  'you have won',
  'congratulations',
  'claim your prize',
  'bank account will be closed',
  'kyc expired',
  'update kyc',
  'pan card',
  'aadhar update',
  'refund pending',
  'work from home',
  'earn money online',
  'guaranteed returns',
  'double your money',
  'investment opportunity',
  'crypto trading',
  'bitcoin investment',
  'lottery winner',
  'lucky draw',
  'free gift',
  'parcel stuck',
  'delivery failed',
  'customs clearance',
  'pay small fee',
  'processing fee',
  'confirm your identity',
  'suspicious activity',
  'unauthorized transaction',
  'call this number immediately',
  'do not ignore',
  'final warning',
  'legal action',
  'police complaint',
  'arrest warrant',
  'tax evasion',
  'money laundering',
];

export const sampleScams: ScamMessage[] = [
  {
    id: '1',
    message: 'Dear Customer, Your SBI account will be blocked in 24 hours due to incomplete KYC. Click here to update: sbi-kyc-update.com. Share OTP sent to your mobile for verification.',
    category: 'kyc_update',
    riskScore: 95,
    redFlags: ['Fake bank domain', 'Asks for OTP', 'Creates urgency with deadline'],
    tactics: ['urgency', 'fear', 'authority'],
  },
  {
    id: '2',
    message: 'Congratulations! You have won Rs. 25,00,000 in Jio Lucky Draw! Claim now by sending Rs. 500 processing fee to this UPI: lucky@paytm. Offer expires today!',
    category: 'prize_lottery',
    riskScore: 98,
    redFlags: ['Unsolicited prize', 'Asks for money to claim', 'Creates urgency'],
    tactics: ['reward', 'urgency', 'scarcity'],
  },
  {
    id: '3',
    message: 'Your Flipkart order is stuck at customs. Pay Rs. 99 customs duty to release. Click: flipkart-customs.in/pay. Your parcel will be returned in 2 hours if not paid.',
    category: 'delivery_scam',
    riskScore: 92,
    redFlags: ['Fake delivery issue', 'Suspicious domain', 'Demands immediate payment'],
    tactics: ['urgency', 'fear'],
  },
  {
    id: '4',
    message: 'URGENT: This is RBI calling. Suspicious transaction detected on your account. Share your debit card number and CVV to block the transaction. Call now: 9876543210',
    category: 'bank_upi_scam',
    riskScore: 99,
    redFlags: ['RBI never calls for card details', 'Asks for CVV', 'Creates panic'],
    tactics: ['fear', 'authority', 'urgency'],
  },
  {
    id: '5',
    message: 'Hi, I am HR from Google India. We found your resume impressive. Work from home job: Rs. 50,000/month. No experience needed. Pay Rs. 1000 registration fee. WhatsApp: 9876543210',
    category: 'fake_job_offer',
    riskScore: 94,
    redFlags: ['Too good to be true salary', 'Asks for registration fee', 'WhatsApp for official communication'],
    tactics: ['reward', 'trust', 'authority'],
  },
  {
    id: '6',
    message: 'Your Amazon Prime membership expires today. Renew now to avoid losing benefits. Click: amazon-prime-renew.xyz. Use code PRIME50 for 50% off!',
    category: 'bank_upi_scam',
    riskScore: 88,
    redFlags: ['Suspicious domain (.xyz)', 'Creates urgency', 'Unsolicited renewal notice'],
    tactics: ['urgency', 'scarcity', 'trust'],
  },
  {
    id: '7',
    message: 'Dear valued customer, Rs. 15,000 debited from your HDFC account for online purchase. If not you, call 1800-XXX-XXXX immediately to reverse transaction. Share OTP when asked.',
    category: 'bank_upi_scam',
    riskScore: 96,
    redFlags: ['Fake transaction alert', 'Asks for OTP', 'Creates panic'],
    tactics: ['fear', 'urgency', 'authority'],
  },
  {
    id: '8',
    message: 'CRYPTO ALERT: Bitcoin is crashing! Transfer your funds to our secure wallet NOW. Guaranteed 200% returns in 7 days. Limited spots: cryptosafe-india.com',
    category: 'investment_crypto',
    riskScore: 97,
    redFlags: ['Guaranteed returns promise', 'Creates panic', 'Suspicious domain'],
    tactics: ['fear', 'reward', 'urgency', 'scarcity'],
  },
  {
    id: '9',
    message: 'Your PAN card has been deactivated by IT Dept. Link Aadhar immediately to avoid penalty of Rs. 10,000. Visit: incometax-panlink.in. Deadline: Today 6 PM.',
    category: 'kyc_update',
    riskScore: 93,
    redFlags: ['Fake government notice', 'Suspicious domain', 'Unrealistic deadline'],
    tactics: ['fear', 'authority', 'urgency'],
  },
  {
    id: '10',
    message: 'Hey beautiful! I saw your profile and fell in love. I am a US Army officer. Need Rs. 50,000 for emergency medical treatment. Will repay 10x when I come to India. Send to gpay@love123',
    category: 'romance_scam',
    riskScore: 99,
    redFlags: ['Love bombing from stranger', 'Emergency money request', 'Promise of repayment'],
    tactics: ['trust', 'urgency', 'reward'],
  },
  {
    id: '11',
    message: 'Microsoft Security Alert: Your computer has been infected with 47 viruses! Call our tech support immediately: 1800-XXX-XXXX. Do not turn off your computer!',
    category: 'tech_support',
    riskScore: 91,
    redFlags: ['Fake virus alert', 'Creates panic', 'Unsolicited tech support'],
    tactics: ['fear', 'urgency', 'authority'],
  },
  {
    id: '12',
    message: 'Your electricity connection will be disconnected in 2 hours due to pending bill of Rs. 500. Pay now: paytm.me/electricity. Ignore if already paid.',
    category: 'bank_upi_scam',
    riskScore: 87,
    redFlags: ['Unrealistic disconnection timeline', 'Suspicious payment link', 'Small amount to seem legitimate'],
    tactics: ['fear', 'urgency'],
  },
  {
    id: '13',
    message: 'IRCTC Special Offer: Book any train ticket for just Rs. 10! Limited period offer. Download our app: irctc-booking-app.com. Use code TRAIN10.',
    category: 'prize_lottery',
    riskScore: 85,
    redFlags: ['Unrealistic discount', 'Fake IRCTC domain', 'App download from unknown source'],
    tactics: ['reward', 'scarcity'],
  },
  {
    id: '14',
    message: 'Your PhonePe cashback of Rs. 1,500 is pending. Claim now before it expires: phonepe-cashback.in/claim. Enter your UPI PIN to verify.',
    category: 'bank_upi_scam',
    riskScore: 96,
    redFlags: ['Fake cashback claim', 'Asks for UPI PIN', 'Suspicious domain'],
    tactics: ['reward', 'urgency'],
  },
  {
    id: '15',
    message: 'Dear Sir, I am prince from Nigeria. I have $10 million to transfer. Need your bank account for safe keeping. Will give you 40% share. Reply with account details.',
    category: 'prize_lottery',
    riskScore: 99,
    redFlags: ['Classic Nigerian prince scam', 'Asks for bank details', 'Unrealistic offer'],
    tactics: ['reward', 'trust'],
  },
  {
    id: '16',
    message: 'Your Paytm wallet has been suspended due to suspicious activity. Verify your identity: paytm-verify.xyz. Share Aadhar number and OTP for reactivation.',
    category: 'kyc_update',
    riskScore: 94,
    redFlags: ['Fake suspension notice', 'Asks for Aadhar and OTP', 'Suspicious domain'],
    tactics: ['fear', 'urgency', 'authority'],
  },
  {
    id: '17',
    message: 'FINAL WARNING: Legal action initiated against you for tax evasion. Case ID: TXN/2024/9876. Pay Rs. 25,000 to settle. Arrest warrant will be issued if ignored.',
    category: 'bank_upi_scam',
    riskScore: 92,
    redFlags: ['Fake legal threat', 'Demands payment', 'Threatening language'],
    tactics: ['fear', 'authority', 'urgency'],
  },
  {
    id: '18',
    message: 'Start earning Rs. 5,000 daily from home! Just invest Rs. 500 in our trading app. 100% guaranteed profits. Join now: easy-money-app.com. 50,000+ happy customers!',
    category: 'investment_crypto',
    riskScore: 95,
    redFlags: ['Guaranteed profit promise', 'Low investment high return', 'Suspicious app link'],
    tactics: ['reward', 'trust', 'scarcity'],
  },
  {
    id: '19',
    message: 'Your LIC policy has matured. Bonus of Rs. 5,00,000 waiting. Submit documents at lic-claim-portal.in. Pay Rs. 2,500 processing fee to receive amount.',
    category: 'insurance_scam',
    riskScore: 93,
    redFlags: ['Fake maturity claim', 'Asks for processing fee', 'Suspicious domain'],
    tactics: ['reward', 'authority', 'trust'],
  },
  {
    id: '20',
    message: 'Hi, this is your relative from Dubai. I lost my phone and wallet. Need Rs. 20,000 urgently for hotel and flight. Will return when I reach. Send to gpay@help123',
    category: 'romance_scam',
    riskScore: 88,
    redFlags: ['Impersonating relative', 'Emergency money request', 'Generic UPI ID'],
    tactics: ['trust', 'urgency'],
  },
  {
    id: '21',
    message: 'Exclusive: Get iPhone 15 Pro for just Rs. 9,999! Flash sale ends in 1 hour. Order now: apple-flashsale.shop. Limited stock available!',
    category: 'prize_lottery',
    riskScore: 90,
    redFlags: ['Unrealistic price', 'Fake Apple domain', 'Extreme urgency'],
    tactics: ['reward', 'scarcity', 'urgency'],
  },
  {
    id: '22',
    message: 'Your Zomato order refund of Rs. 847 is pending. Click to claim: zomato-refund.co.in. Enter card details for direct credit to your account.',
    category: 'delivery_scam',
    riskScore: 91,
    redFlags: ['Unsolicited refund claim', 'Asks for card details', 'Suspicious domain'],
    tactics: ['reward', 'urgency'],
  },
  {
    id: '23',
    message: 'ICICI Bank: Your net banking will be deactivated. Update mobile number by clicking: icici-update.net. Failure to update will result in account freeze.',
    category: 'bank_upi_scam',
    riskScore: 89,
    redFlags: ['Fake bank notice', 'Suspicious domain', 'Threatens account freeze'],
    tactics: ['fear', 'urgency', 'authority'],
  },
  {
    id: '24',
    message: 'Government PM Yojana: Get Rs. 2,00,000 direct to your account! Register now: pmyojana-registration.in. Only for limited beneficiaries. Aadhar required.',
    category: 'prize_lottery',
    riskScore: 94,
    redFlags: ['Fake government scheme', 'Suspicious domain', 'Asks for Aadhar'],
    tactics: ['reward', 'authority', 'scarcity'],
  },
  {
    id: '25',
    message: 'Your OTP for SBI transaction is 847293. DO NOT share with anyone. Note: If you did not initiate, call this number to cancel: 98765XXXXX and share the OTP to verify.',
    category: 'otp_scam',
    riskScore: 97,
    redFlags: ['Contradicts itself about OTP', 'Fake customer care number', 'Creates confusion'],
    tactics: ['urgency', 'fear', 'trust'],
  },
];

export const getRandomScam = (): ScamMessage => {
  return sampleScams[Math.floor(Math.random() * sampleScams.length)];
};
