export interface PackageTier {
  duration: string;
  price: string;
}

export interface ServicePackage {
  id: string;
  name: string;
  segment: 'Bullion' | 'Energy' | 'Base Metals' | 'Multi-Commodity';
  frequency: string;
  subtitle: string;
  featured?: boolean;
  pricing: PackageTier[];
  deliverables: string[];
  idealFor: string;
}

export interface SampleCall {
  id: string;
  date: string;
  instrument: string;
  contract: string;
  segment: 'Bullion' | 'Energy' | 'Base Metals';
  action: 'BUY' | 'SELL';
  entryZone: string;
  target: string;
  stopLoss: string;
  status: 'Target Achieved' | 'SL Hit';
  rationale: string;
}

export interface Testimonial {
  id: string;
  name: string;
  city: string;
  role: string;
  packageUsed: string;
  quote: string;
  rating: number;
}

export interface MethodologyPillar {
  title: string;
  metric: string;
  description: string;
}

export interface GrievanceRow {
  source: string;
  pendingLastMonth: number;
  received: number;
  resolved: number;
  totalPending: number;
  pendingOver3Months: number;
  avgResolutionDays: string;
}

export const siteConfig = {
  brand: {
    name: 'ApexBullion Research',
    shortName: 'ApexBullion',
    tagline: 'Data-Driven MCX & Commodity Insights',
    description:
      'Independent technical and macroeconomic research advisory focused on Indian MCX Bullion, Energy, and Base Metals contracts with disciplined risk parameters.',
    domain: 'apexbullion-demo.in',
    copyrightYear: 2026,
  },

  contact: {
    phoneDisplay: '+91 76684 53658',
    phoneHref: 'tel:+917668453658',
    whatsappDisplay: '+91 76684 53658',
    whatsappNumber: '917668453658',
    whatsappPrefill:
      'Hello ApexBullion Research team, I would like to enquire about your MCX Commodity Research Packages and request a sample research brief.',
    email: 'MCXCALLTIP@gmail.com',
    complianceEmail: 'MCXCALLTIP@gmail.com',
    hours: 'Mon–Fri: 9:00 AM – 11:30 PM IST (MCX Market Hours)',
    shortHours: 'Mon–Fri: 9:00 AM – 11:30 PM IST',
  },

  regulatory: {
    registeredName: 'ApexBullion Research Advisory (Demo)',
    sebiRegNo: 'INH000000000 (Placeholder)',
    sebiBadgeShort: 'SEBI Reg: INH000000000 (Demo)',
    bseEnlistment: '0000',
    registrationType: 'Research Analyst (Individual / Corporate Placeholder)',
    validity: 'Perpetual',
    address: '402 Financial Tower, Sector 44, Gurugram, Haryana 122003',
    principalOfficer: 'Raghavendra Kulkarni (Demo Placeholder)',
    complianceOfficer: 'Meenakshi Sharma (Demo Placeholder)',
    grievanceOfficer: 'Compliance & Investor Desk (Demo Placeholder)',
    sebiScoresUrl: 'https://scores.sebi.gov.in/',
    smartOdrUrl: 'https://smartodr.in/',
    standardDisclaimer:
      'Investment in securities and commodities market are subject to market risks. Read all the related documents carefully before investing. Registration granted by SEBI, enlistment with BSE, and certification from NISM in no way guarantee performance of the intermediary or provide any assurance of returns to investors. All content on this demo website is for informational and illustrative purposes only.',
    demoNotice:
      'Demo Notice: All registration numbers, sample market calls, grievance figures, and contact details shown on this website are placeholder demonstration data.',
  },

  navigation: [
    { label: 'Packages', href: '/#packages' },
    { label: 'Methodology', href: '/#about' },
    { label: 'Compliance', href: '/#compliance' },
  ],

  legalLinks: [
    { label: 'Disclaimer & Disclosures', href: '/disclaimer/' },
    { label: 'Investor Charter & Grievance', href: '/investor-charter/' },
    { label: 'Terms & Conditions', href: '/terms/' },
    { label: 'Privacy & Refund Policy', href: '/privacy-refund/' },
  ],

  hero: {
    headline: 'Structured MCX Commodity Research for Disciplined Indian Traders',
    subheadline:
      'Actionable intraday and positional insights across Gold, Silver, Crude Oil, Natural Gas, and Base Metals—backed by global COMEX correlation and clearly defined stop-loss levels.',
    bullets: [
      'MCX Bullion coverage: Gold, Gold Mini, Silver & Silver Micro setups aligned with COMEX & USD/INR cues.',
      'Energy & Base Metals research: Crude Oil, Natural Gas, Copper, Zinc & Aluminium with EIA inventory briefs.',
      'Every research alert specifies entry zone, target levels, and strict stop-loss with live follow-up updates.',
    ],
    trustBadges: [
      { label: 'SEBI Reg Placeholder', value: 'INH000000000' },
      { label: 'MCX Session Coverage', value: '9:00 AM – 11:30 PM' },
      { label: 'Risk Framework', value: 'Fixed SL per Call' },
    ],
  },

  packages: [
    {
      id: 'all-mcx',
      name: 'All MCX',
      segment: 'Multi-Commodity',
      frequency: '20–25 calls/month',
      subtitle: 'Complete all-in-one MCX research spanning Bullion, Energy & Base Metals under one desk.',
      featured: true,
      pricing: [
        { duration: '1 Month', price: '₹19,999/-' },
        { duration: '3 Months', price: '₹50,000/-' },
        { duration: '1 Year', price: '₹99,999/-' },
      ],
      deliverables: [
        'Covers Bullion (Gold & Silver), Energy & Base Metals contracts',
        '20–25 cross-commodity MCX research alerts per month',
        'Morning & US-session technical level briefs with live follow-up',
        'Priority support desk during MCX market hours',
      ],
      idealFor: 'Full-time multi-commodity MCX market participants',
    },
    {
      id: 'mcx-gold-silver',
      name: 'MCX Gold & Silver',
      segment: 'Bullion',
      frequency: '18–22 calls/month',
      subtitle: 'Dedicated intraday & positional bullion setups with full entry-to-exit follow-up.',
      featured: true,
      pricing: [
        { duration: '1 Month', price: '₹15,000/-' },
        { duration: '3 Months', price: '₹40,000/-' },
        { duration: '1 Year', price: '₹80,000/-' },
      ],
      deliverables: [
        '18–22 researched MCX Gold & Silver calls per month',
        'Entry-to-exit live follow-up and trailing SL alerts',
        'Pre-market COMEX & USD/INR bullion outlook note',
        'Key US Fed, CPI & payroll event impact briefs',
      ],
      idealFor: 'Active MCX Gold, Gold Mini & Silver traders',
    },
    {
      id: 'mcx-base-metal',
      name: 'MCX Base Metal',
      segment: 'Base Metals',
      frequency: '12–15 calls/month',
      subtitle: 'Focused technical and industrial-demand research for Copper, Zinc & Aluminium.',
      pricing: [
        { duration: '1 Month', price: '₹11,999/-' },
        { duration: '3 Months', price: '₹29,999/-' },
        { duration: '1 Year', price: '₹50,000/-' },
      ],
      deliverables: [
        '12–15 setups across Zinc, Aluminium & Copper',
        'Global metal inventory & industrial demand tracking',
        'Clear entry zone, target & mandatory stop-loss',
        'Timely profit-booking & exit revision messages',
      ],
      idealFor: 'Traders focused on Copper, Zinc & Aluminium contracts',
    },
    {
      id: 'mcx-energy-oil',
      name: 'MCX Energy / Oil',
      segment: 'Energy',
      frequency: '12–15 calls/month',
      subtitle: 'Structured Crude Oil & Natural Gas setups integrating weekly inventory data and price action.',
      pricing: [
        { duration: '1 Month', price: '₹12,999/-' },
        { duration: '3 Months', price: '₹32,000/-' },
        { duration: '1 Year', price: '₹45,000/-' },
      ],
      deliverables: [
        '12–15 MCX Crude Oil & Natural Gas calls per month',
        'Weekly EIA & API inventory event positioning notes',
        'Structured technical breakout & pullback zones',
        'Defined risk-to-reward ratio on every setup',
      ],
      idealFor: 'Intraday & evening-session Crude Oil and Natural Gas traders',
    },
  ] as ServicePackage[],

  sampleCalls: [
    {
      id: 'SC-1042',
      date: '14 Oct (Illustrative)',
      instrument: 'MCX Gold Mini',
      contract: 'GOLDM FUT',
      segment: 'Bullion',
      action: 'BUY',
      entryZone: '₹76,120 – ₹76,180',
      target: '₹76,650 / ₹76,920',
      stopLoss: '₹75,840',
      status: 'Target Achieved',
      rationale: 'COMEX breakout above intraday VWAP with softer US 10Y yields and INR stability.',
    },
    {
      id: 'SC-1043',
      date: '16 Oct (Illustrative)',
      instrument: 'MCX Crude Oil',
      contract: 'CRUDEOIL FUT',
      segment: 'Energy',
      action: 'SELL',
      entryZone: '₹5,960 – ₹5,975',
      target: '₹5,880 / ₹5,830',
      stopLoss: '₹6,025',
      status: 'Target Achieved',
      rationale: 'Rejection near supply resistance following higher-than-expected EIA crude build.',
    },
    {
      id: 'SC-1044',
      date: '18 Oct (Illustrative)',
      instrument: 'MCX Zinc',
      contract: 'ZINC FUT',
      segment: 'Base Metals',
      action: 'BUY',
      entryZone: '₹284.50 – ₹285.10',
      target: '₹289.00',
      stopLoss: '₹282.40',
      status: 'SL Hit',
      rationale: 'Opening momentum faded after Dollar Index spiked; strict SL honored without averaging.',
    },
  ] as SampleCall[],

  about: {
    title: 'Institutional Research Discipline for Commodity Markets',
    summary:
      'Commodity contracts on MCX react rapidly to global macro releases, currency swings, and inventory reports. Our research desk combines multi-timeframe technical structure with real-time global cues so traders receive clear, structured plans rather than noise.',
    workflowSteps: [
      {
        step: '01',
        title: 'Global Macro & Inventory Screening',
        detail:
          'We track COMEX bullion flows, global metal inventory trends, OPEC+ updates, EIA/API releases, and USD/INR sensitivity before every session.',
      },
      {
        step: '02',
        title: 'Technical Structure & Confluence',
        detail:
          'Only setups aligning higher-timeframe trend, volume profile zones, and clean invalidation levels qualify for client circulation.',
      },
      {
        step: '03',
        title: 'Defined Risk & Live Follow-Up',
        detail:
          'Every alert carries a pre-defined entry band, target milestones, and non-negotiable stop-loss with active updates until closure.',
      },
    ],
    pillars: [
      {
        title: 'Dedicated Support',
        metric: '9:00 AM – 11:30 PM',
        description:
          'Responsive query handling throughout domestic morning and US evening MCX trading hours.',
      },
      {
        title: 'Timely Alerts',
        metric: 'Entry-to-Exit Updates',
        description:
          'Structured calls with exact contract details, entry zones, trailing SL revisions, and exit notifications.',
      },
      {
        title: 'Strict Risk Management',
        metric: 'Zero Averaging Policy',
        description:
          'Transparent stop-loss discipline on every trade—prioritizing capital protection over trade frequency.',
      },
    ] as MethodologyPillar[],
  },

  testimonials: [
    {
      id: 't-1',
      name: 'Rajeshwar Deshmukh',
      city: 'Pune, Maharashtra',
      role: 'Independent MCX Bullion Trader',
      packageUsed: 'MCX Gold & Silver Pack',
      quote:
        'What sets ApexBullion apart is the clarity before US economic data. Every Gold Mini alert comes with a sensible entry zone and stop-loss, so I never have to chase candles.',
      rating: 5,
    },
    {
      id: 't-2',
      name: 'Harshad Patel',
      city: 'Ahmedabad, Gujarat',
      role: 'Business Owner & Swing Trader',
      packageUsed: 'HNI Gold Positional Pack',
      quote:
        'I cannot watch the screen all day. Receiving 10–12 well-researched positional Gold setups a month with proper follow-up messages fits my schedule and risk appetite well.',
      rating: 5,
    },
    {
      id: 't-3',
      name: 'Karthik Subramanian',
      city: 'Bengaluru, Karnataka',
      role: 'Evening-Session Energy Trader',
      packageUsed: 'Crude Oil & Natural Gas Pack',
      quote:
        'Their Wednesday EIA inventory notes and clear stop-loss updates on Crude Oil have helped me avoid emotional over-trading during volatile US sessions.',
      rating: 5,
    },
  ] as Testimonial[],

  grievanceBoard: {
    reportingMonth: 'Placeholder Month (Illustrative Demo Data)',
    rows: [
      {
        source: 'Directly from Investors',
        pendingLastMonth: 0,
        received: 0,
        resolved: 0,
        totalPending: 0,
        pendingOver3Months: 0,
        avgResolutionDays: 'N/A',
      },
      {
        source: 'SEBI (SCORES)',
        pendingLastMonth: 0,
        received: 0,
        resolved: 0,
        totalPending: 0,
        pendingOver3Months: 0,
        avgResolutionDays: 'N/A',
      },
      {
        source: 'Other Sources (if any)',
        pendingLastMonth: 0,
        received: 0,
        resolved: 0,
        totalPending: 0,
        pendingOver3Months: 0,
        avgResolutionDays: 'N/A',
      },
      {
        source: 'Grand Total',
        pendingLastMonth: 0,
        received: 0,
        resolved: 0,
        totalPending: 0,
        pendingOver3Months: 0,
        avgResolutionDays: 'N/A',
      },
    ] as GrievanceRow[],
  },
} as const;

export function getWhatsAppUrl(customMessage?: string): string {
  const message = encodeURIComponent(customMessage || siteConfig.contact.whatsappPrefill);
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${message}`;
}
