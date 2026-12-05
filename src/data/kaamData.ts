import {
  DirectoryWorker,
  EmployerSubMode,
  JobListing,
  RadiusOption,
  SearchCenter,
  SortOption,
  TradeType,
  VoiceFilter,
  WorkerProfile,
} from '../types';

export const LANGUAGES = ['English', 'हिन्दी', 'ಕನ್ನಡ'] as const;

export const TRADES: TradeType[] = ['Electrician', 'Plumber', 'Painter', 'Mason', 'Helper'];

export const METROPOLITAN_CITIES = [
  'Pune',
  'Bengaluru',
  'Mumbai',
  'Delhi',
  'Hyderabad',
  'Chennai',
] as const;

export const CITY_COORDS: Record<string, { lat: number; lng: number }> = {
  Pune: { lat: 18.5204, lng: 73.8567 },
  Bengaluru: { lat: 12.9352, lng: 77.6245 },
  Mumbai: { lat: 19.076, lng: 72.8777 },
  Delhi: { lat: 28.6139, lng: 77.209 },
  Hyderabad: { lat: 17.4399, lng: 78.3908 },
  Chennai: { lat: 13.0827, lng: 80.2707 },
};

export const AREA_COORDS: Record<string, { lat: number; lng: number }> = {
  // Pune
  Kothrud: { lat: 18.5074, lng: 73.8077 },
  Aundh: { lat: 18.558, lng: 73.8075 },
  Baner: { lat: 18.559, lng: 73.7868 },
  Deccan: { lat: 18.5158, lng: 73.8415 },
  Wakad: { lat: 18.5987, lng: 73.7688 },
  'Viman Nagar': { lat: 18.5679, lng: 73.9143 },
  Hinjewadi: { lat: 18.5913, lng: 73.7389 },
  'Karve Nagar': { lat: 18.4898, lng: 73.818 },
  'FC Road': { lat: 18.5227, lng: 73.8413 },
  Hadapsar: { lat: 18.5089, lng: 73.9259 },

  // Bengaluru
  'BTM Layout': { lat: 12.9166, lng: 77.6101 },
  Indiranagar: { lat: 12.9784, lng: 77.6408 },
  Koramangala: { lat: 12.9352, lng: 77.6245 },
  Whitefield: { lat: 12.9698, lng: 77.7499 },
  'HSR Layout': { lat: 12.9121, lng: 77.6446 },
  Jayanagar: { lat: 12.9308, lng: 77.5838 },
  Marathahalli: { lat: 12.9591, lng: 77.6974 },
  'Electronic City': { lat: 12.8452, lng: 77.6602 },

  // Mumbai
  Andheri: { lat: 19.1136, lng: 72.8697 },
  Bandra: { lat: 19.0596, lng: 72.8295 },
  Powai: { lat: 19.1176, lng: 72.906 },
  Dadar: { lat: 19.0178, lng: 72.8478 },
  'Lower Parel': { lat: 18.9982, lng: 72.827 },
  Thane: { lat: 19.2183, lng: 72.9781 },

  // Delhi NCR
  Saket: { lat: 28.5245, lng: 77.2066 },
  Dwarka: { lat: 28.5921, lng: 77.046 },
  'Lajpat Nagar': { lat: 28.5677, lng: 77.2433 },
  Noida: { lat: 28.5355, lng: 77.391 },
  Gurgaon: { lat: 28.4595, lng: 77.0266 },
  Rohini: { lat: 28.7041, lng: 77.1025 },

  // Hyderabad
  Madhapur: { lat: 17.4483, lng: 78.3915 },
  Gachibowli: { lat: 17.4401, lng: 78.3489 },
  'Jubilee Hills': { lat: 17.4318, lng: 78.4071 },
  'Banjara Hills': { lat: 17.4156, lng: 78.4347 },
  Kukatpally: { lat: 17.4948, lng: 78.3996 },
  Secunderabad: { lat: 17.4399, lng: 78.4983 },

  // Chennai
  'Anna Nagar': { lat: 13.085, lng: 80.2101 },
  Velachery: { lat: 12.9815, lng: 80.218 },
  Adyar: { lat: 13.0012, lng: 80.2565 },
  OMR: { lat: 12.9279, lng: 80.2367 },
  'T. Nagar': { lat: 13.0418, lng: 80.2341 },
  Mylapore: { lat: 13.0368, lng: 80.2676 },
};

export function getAreaCoords(area: string, city: string): { lat: number; lng: number } {
  const exactArea = AREA_COORDS[area];
  if (exactArea) return exactArea;
  const areaKey = Object.keys(AREA_COORDS).find(
    (k) => k.toLowerCase() === area.trim().toLowerCase()
  );
  if (areaKey) return AREA_COORDS[areaKey];
  const cityKey = Object.keys(CITY_COORDS).find(
    (k) => k.toLowerCase() === city.trim().toLowerCase()
  );
  if (cityKey) return CITY_COORDS[cityKey];
  return CITY_COORDS.Pune;
}

export function computeDistanceKm(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c * 10) / 10;
}

export function resolveSearchCenter(
  area: string,
  city: string,
  gpsCoords: { lat: number; lng: number } | null
): SearchCenter {
  if (area) {
    const coords = getAreaCoords(area, city);
    return {
      lat: coords.lat,
      lng: coords.lng,
      label: city ? `${area}, ${city}` : area,
      source: 'voice',
    };
  }
  if (city) {
    const cityKey = Object.keys(CITY_COORDS).find(
      (k) => k.toLowerCase() === city.trim().toLowerCase()
    );
    const coords = (cityKey ? CITY_COORDS[cityKey] : undefined) || CITY_COORDS.Pune;
    return {
      lat: coords.lat,
      lng: coords.lng,
      label: cityKey || city,
      source: 'city',
    };
  }
  if (gpsCoords) {
    return {
      lat: gpsCoords.lat,
      lng: gpsCoords.lng,
      label: 'Your Live GPS Location',
      source: 'gps',
    };
  }
  return {
    lat: AREA_COORDS.Kothrud.lat,
    lng: AREA_COORDS.Kothrud.lng,
    label: 'Pune (Default Center)',
    source: 'city',
  };
}

export interface TradeBenchmark {
  minFairPay: number;
  marketRange: string;
}

export const TRADE_BENCHMARKS: Record<TradeType, TradeBenchmark> = {
  Electrician: { minFairPay: 700, marketRange: 'Rs 700–950' },
  Plumber: { minFairPay: 700, marketRange: 'Rs 700–950' },
  Painter: { minFairPay: 650, marketRange: 'Rs 650–900' },
  Mason: { minFairPay: 800, marketRange: 'Rs 800–1,050' },
  Helper: { minFairPay: 500, marketRange: 'Rs 500–650' },
};

export function evaluateWage(
  trade: TradeType,
  pay: number,
  overrideMarketRate?: string
): { isFair: boolean; wageStatus: 'Fair rate' | 'Below market'; marketRate: string } {
  const benchmark = TRADE_BENCHMARKS[trade] || TRADE_BENCHMARKS.Electrician;
  const isFair = pay >= benchmark.minFairPay;
  return {
    isFair,
    wageStatus: isFair ? 'Fair rate' : 'Below market',
    marketRate: overrideMarketRate || benchmark.marketRange,
  };
}

export function computeEmployerTrustScore(opts: {
  verified: boolean;
  rating: number;
  jobsPosted: number;
  asksAdvanceFee: boolean;
  documentVerified?: boolean;
  disputeCount?: number;
}): number {
  let score = 42;
  if (opts.verified) score += 28;
  if (opts.documentVerified) score += 10;
  score += Math.min(12, Math.round(opts.rating * 2.4));
  score += Math.min(8, Math.floor(opts.jobsPosted / 3));
  if (opts.asksAdvanceFee) score -= 45;
  score -= (opts.disputeCount || 0) * 28;
  return Math.max(8, Math.min(99, score));
}

export const INITIAL_WORKER_PROFILE: WorkerProfile = {
  name: 'Raju K.',
  passportCode: '#KC-4092',
  trade: 'Electrician',
  area: 'Pune',
  experience: '10 years',
  rating: 4.7,
  verifiedJobs: 12,
  totalVerifiedEarnings: 14650,
  skills: [
    { name: 'Wiring', badge: 'AI-checked 92%', type: 'ai' },
    { name: 'Appliance repair', badge: 'Peer verified', type: 'peer' },
  ],
  workPhotos: [
    {
      id: 'w1',
      title: '3-Phase DB Box Wiring',
      location: 'Kothrud, Pune',
      confidence: '92%',
      notes: 'MCB labeling, proper earthing & neat conduit routing verified by Vision AI.',
      svgType: 'db',
    },
    {
      id: 'w2',
      title: 'Ceiling Fan & Regulator Setup',
      location: 'Aundh, Pune',
      confidence: '92%',
      notes: 'Secure hook mount & concealed switchboard wiring verified.',
      svgType: 'fan',
    },
    {
      id: 'w3',
      title: 'Modular Switchboard Fitting',
      location: 'Karve Nagar, Pune',
      confidence: '92%',
      notes: 'Phase-neutral polarity check & load balancing passed.',
      svgType: 'switch',
    },
    {
      id: 'w4',
      title: 'Shop LED Track Lighting',
      location: 'FC Road, Pune',
      confidence: '92%',
      notes: 'Driver insulation & low-voltage surge safety verified.',
      svgType: 'led',
    },
  ],
  workHistory: [
    {
      id: 'hist-1',
      jobTitle: '3-Phase DB Box & Inverter Wiring',
      employerName: 'Mrs. Deshpande',
      area: 'Kothrud',
      city: 'Pune',
      trade: 'Electrician',
      dateLabel: '2 days ago',
      duration: '2 days',
      lockedDailyPay: 950,
      totalEarnings: 1900,
      paymentStatus: 'Paid via UPI',
      employerRating: 5.0,
      employerReview: 'Clean MCB labeling and tested every socket before leaving. Full UPI paid.',
    },
    {
      id: 'hist-2',
      jobTitle: 'Commercial Shop Track Lighting',
      employerName: 'Sharma Hardware',
      area: 'Aundh',
      city: 'Pune',
      trade: 'Electrician',
      dateLabel: 'Last week',
      duration: '3 days',
      lockedDailyPay: 900,
      totalEarnings: 2700,
      paymentStatus: 'Paid via UPI',
      employerRating: 4.8,
      employerReview: 'Punctual arrival at 9 AM sharp and zero material wastage.',
    },
    {
      id: 'hist-3',
      jobTitle: '2BHK Modular Switchboard Upgrade',
      employerName: 'Patil Infra Contractors',
      area: 'Wakad',
      city: 'Pune',
      trade: 'Electrician',
      dateLabel: '2 weeks ago',
      duration: '5 days',
      lockedDailyPay: 950,
      totalEarnings: 4750,
      paymentStatus: 'Paid via UPI',
      employerRating: 4.7,
      employerReview: 'Completed all 14 switchboards ahead of inspection schedule.',
    },
    {
      id: 'hist-4',
      jobTitle: 'Clinic AC Stabilizer & Earthing Check',
      employerName: 'Dr. Gokhale Clinic',
      area: 'Deccan',
      city: 'Pune',
      trade: 'Electrician',
      dateLabel: 'Last month',
      duration: '6 days',
      lockedDailyPay: 883,
      totalEarnings: 5300,
      paymentStatus: 'Paid via UPI',
      employerRating: 4.6,
      employerReview: 'Fixed recurring voltage trip issue safely and politely.',
    },
  ],
  acceptedJobTitles: [],
};

export const SEED_WORKERS: DirectoryWorker[] = [
  {
    id: 'wrk-1',
    name: 'Raju K.',
    passportCode: '#KC-4092',
    trade: 'Electrician',
    city: 'Pune',
    area: 'Kothrud',
    experience: '10 years',
    rating: 4.7,
    verifiedJobs: 12,
    dailyRate: 900,
    availability: 'Available Today',
    phone: '+91 98220 40921',
    skills: ['3-Phase Wiring', 'MCB & Inverter', 'Modular Switchboards'],
    aiVerifiedBadge: 'AI Photo Verified 92%',
  },
  {
    id: 'wrk-2',
    name: 'Karthik N.',
    passportCode: '#KC-5184',
    trade: 'Electrician',
    city: 'Bengaluru',
    area: 'BTM Layout',
    experience: '8 years',
    rating: 4.9,
    verifiedJobs: 24,
    dailyRate: 950,
    availability: 'Available Tomorrow',
    phone: '+91 99001 51842',
    skills: ['UPS & DG Panel', 'AC Power Line', 'Concealed Conduit'],
    aiVerifiedBadge: 'AI Photo Verified 95%',
  },
  {
    id: 'wrk-3',
    name: 'Suresh M.',
    passportCode: '#KC-3310',
    trade: 'Mason',
    city: 'Pune',
    area: 'Wakad',
    experience: '12 years',
    rating: 4.8,
    verifiedJobs: 31,
    dailyRate: 950,
    availability: 'Available Today',
    phone: '+91 98234 33108',
    skills: ['Granite Laying', 'Waterproofing', 'Brick & Plaster'],
    aiVerifiedBadge: 'AI Photo Verified 94%',
  },
  {
    id: 'wrk-4',
    name: 'Manjunath S.',
    passportCode: '#KC-6029',
    trade: 'Plumber',
    city: 'Bengaluru',
    area: 'Indiranagar',
    experience: '7 years',
    rating: 4.8,
    verifiedJobs: 19,
    dailyRate: 900,
    availability: 'Available Today',
    phone: '+91 98804 60291',
    skills: ['CPVC & PPR', 'Motor Pump', 'Concealed Diverter'],
    aiVerifiedBadge: 'AI Photo Verified 91%',
  },
  {
    id: 'wrk-5',
    name: 'Anwar K.',
    passportCode: '#KC-2745',
    trade: 'Painter',
    city: 'Mumbai',
    area: 'Andheri',
    experience: '9 years',
    rating: 4.9,
    verifiedJobs: 27,
    dailyRate: 850,
    availability: 'Available Tomorrow',
    phone: '+91 98207 27455',
    skills: ['Royal Emulsion', 'Damp-Proof Coating', 'Wall Putty'],
    aiVerifiedBadge: 'AI Photo Verified 93%',
  },
  {
    id: 'wrk-6',
    name: 'Deepak R.',
    passportCode: '#KC-1988',
    trade: 'Helper',
    city: 'Delhi',
    area: 'Saket',
    experience: '4 years',
    rating: 4.6,
    verifiedJobs: 15,
    dailyRate: 600,
    availability: 'Available Today',
    phone: '+91 98114 19883',
    skills: ['Material Handling', 'Site Cleanup', 'Shifting & Scaffolding'],
    aiVerifiedBadge: 'Peer Verified 15x',
  },
  {
    id: 'wrk-7',
    name: 'Srinivas Rao',
    passportCode: '#KC-7412',
    trade: 'Plumber',
    city: 'Hyderabad',
    area: 'Madhapur',
    experience: '11 years',
    rating: 4.9,
    verifiedJobs: 29,
    dailyRate: 920,
    availability: 'Available Today',
    phone: '+91 98490 74129',
    skills: ['Solar Heater Pipe', 'Pressure Pump', 'Bathroom Remodel'],
    aiVerifiedBadge: 'AI Photo Verified 96%',
  },
  {
    id: 'wrk-8',
    name: 'Murugan V.',
    passportCode: '#KC-8834',
    trade: 'Electrician',
    city: 'Chennai',
    area: 'Anna Nagar',
    experience: '9 years',
    rating: 4.8,
    verifiedJobs: 21,
    dailyRate: 900,
    availability: 'Available Tomorrow',
    phone: '+91 98402 88340',
    skills: ['Surge Protection', 'Sub-Meter Setup', 'Motor Starter'],
    aiVerifiedBadge: 'AI Photo Verified 93%',
  },
  {
    id: 'wrk-9',
    name: 'Prakash Yadav',
    passportCode: '#KC-4451',
    trade: 'Painter',
    city: 'Bengaluru',
    area: 'HSR Layout',
    experience: '6 years',
    rating: 4.6,
    verifiedJobs: 11,
    dailyRate: 780,
    availability: 'Available Today',
    phone: '+91 97415 44519',
    skills: ['Exterior Texture', 'Wood Polish', 'Apex Weathercoat'],
    aiVerifiedBadge: 'AI Photo Verified 90%',
  },
  {
    id: 'wrk-10',
    name: 'Imran Shaikh',
    passportCode: '#KC-6720',
    trade: 'Mason',
    city: 'Mumbai',
    area: 'Powai',
    experience: '14 years',
    rating: 4.9,
    verifiedJobs: 38,
    dailyRate: 1050,
    availability: 'Available Tomorrow',
    phone: '+91 98192 67204',
    skills: ['Italian Marble', 'Kitchen Countertop', 'Tile Grouting'],
    aiVerifiedBadge: 'AI Photo Verified 97%',
  },
];

interface SeedJobInput {
  id: string;
  title: string;
  trade: TradeType;
  city: string;
  area: string;
  distanceKm: number;
  pay: number;
  timing: string;
  duration: string;
  crewSize: number;
  subMode: EmployerSubMode;
  employerName: string;
  phone: string;
  rating: number;
  jobsPosted: number;
  memberSince: string;
  verified?: boolean;
  asksAdvanceFee?: boolean;
}

function buildSeedJob(input: SeedJobInput): JobListing {
  const verified = input.verified !== false && !input.asksAdvanceFee;
  const asksAdvanceFee = Boolean(input.asksAdvanceFee);
  const wage = evaluateWage(input.trade, input.pay);
  const coords = getAreaCoords(input.area, input.city);

  return {
    id: input.id,
    title: input.title,
    trade: input.trade,
    city: input.city,
    area: input.area,
    lat: coords.lat,
    lng: coords.lng,
    distanceKm: input.distanceKm,
    distanceLabel: `${input.distanceKm.toFixed(1)} km`,
    pay: input.pay,
    payLabel: `Rs ${input.pay}/day`,
    marketRate: wage.marketRate,
    wageStatus: wage.wageStatus,
    isFair: wage.isFair,
    timing: input.timing,
    duration: input.duration,
    crewSize: input.crewSize,
    subMode: input.subMode,
    verificationTag: verified
      ? input.subMode === 'homeowner'
        ? 'OTP & RWA Verified'
        : 'GST Verified'
      : 'Unverified',
    asksAdvanceFee,
    status: 'Open',
    wageLocked: false,
    employer: {
      name: input.employerName,
      verified,
      rating: input.rating,
      jobsPosted: input.jobsPosted,
      memberSince: input.memberSince,
      phone: input.phone,
      phoneTel: input.phone.replace(/[^+\d]/g, ''),
      verificationMethod: verified
        ? input.subMode === 'homeowner'
          ? 'Aadhaar OTP & Society RWA Gate Pass Verified'
          : 'GSTIN & Trade License Verified'
        : 'Unverified — No KYC or payment history',
      documentVerified: verified,
      documentLabel: verified
        ? input.subMode === 'homeowner'
          ? 'RWA Gate Pass & Utility Bill Verified'
          : 'GST Certificate & Site Work Order Verified'
        : 'No KYC Document Uploaded',
      disputeCount: asksAdvanceFee ? 2 : 0,
      disputeHistoryNote: asksAdvanceFee
        ? '2 past complaints flagged for advance-fee solicitation'
        : `0 wage disputes across ${input.jobsPosted} completed jobs`,
      trustScore: computeEmployerTrustScore({
        verified,
        rating: input.rating,
        jobsPosted: input.jobsPosted,
        asksAdvanceFee,
        documentVerified: verified,
        disputeCount: asksAdvanceFee ? 2 : 0,
      }),
      unverifiedReasons: asksAdvanceFee ? ['New account', 'Asks advance fee', 'No past jobs'] : undefined,
      scamChecks: [
        {
          label: 'Identity & Document verified',
          passed: verified,
          detail: verified
            ? input.subMode === 'homeowner'
              ? 'Aadhaar OTP, RWA gate pass & photo ID verified'
              : 'GST certificate & contractor license verified'
            : 'Unverified new account (Nov 2026) — missing ID photo',
        },
        {
          label: 'Payment & Dispute history',
          passed: verified,
          detail: verified
            ? `${input.jobsPosted}/${input.jobsPosted} workers paid on time · 0 disputes`
            : 'No verified payments · 2 advance-fee flags logged',
        },
        {
          label: 'No advance fee',
          passed: !asksAdvanceFee,
          detail: asksAdvanceFee
            ? 'Warning: Asks Rs 200 advance fee'
            : 'Direct cash or UPI after work',
        },
      ],
    },
  };
}

export const INITIAL_JOBS: JobListing[] = [
  // ==========================================
  // PUNE (Original 3 + 4 diverse trades = 7 jobs)
  // ==========================================
  {
    id: 'job-1',
    title: 'House wiring',
    trade: 'Electrician',
    city: 'Pune',
    area: 'Kothrud',
    lat: AREA_COORDS.Kothrud.lat,
    lng: AREA_COORDS.Kothrud.lng,
    distanceKm: 2.1,
    distanceLabel: '2.1 km',
    pay: 900,
    payLabel: 'Rs 900/day',
    marketRate: 'Rs 850–950',
    wageStatus: 'Fair rate',
    isFair: true,
    timing: 'Tomorrow, 9:00 AM',
    duration: '2 days',
    crewSize: 1,
    subMode: 'homeowner',
    verificationTag: 'OTP & RWA Verified',
    asksAdvanceFee: false,
    status: 'Open',
    wageLocked: false,
    employer: {
      name: 'Mrs. Deshpande',
      verified: true,
      rating: 4.8,
      jobsPosted: 14,
      memberSince: '2023',
      phone: '+91 98220 12341',
      phoneTel: '+919822012341',
      verificationMethod: 'Aadhaar OTP & Society RWA Verified',
      documentVerified: true,
      documentLabel: 'Society Gate Pass & Owner ID Photo Verified',
      trustScore: 95,
      disputeCount: 0,
      disputeHistoryNote: '0 disputes across 14 verified jobs',
      scamChecks: [
        { label: 'Identity & Document verified', passed: true, detail: 'Aadhaar OTP & RWA gate pass photo verified' },
        { label: 'Payment & Dispute history', passed: true, detail: '14/14 workers paid on time · 0 disputes' },
        { label: 'No advance fee', passed: true, detail: 'Zero registration or deposit fee' },
      ],
    },
  },
  {
    id: 'job-2',
    title: 'Fan and light repair',
    trade: 'Electrician',
    city: 'Pune',
    area: 'Aundh',
    lat: AREA_COORDS.Aundh.lat,
    lng: AREA_COORDS.Aundh.lng,
    distanceKm: 3.2,
    distanceLabel: '3.2 km',
    pay: 700,
    payLabel: 'Rs 700/day',
    marketRate: 'Rs 650–750',
    wageStatus: 'Fair rate',
    isFair: true,
    timing: 'Tomorrow, 10:30 AM',
    duration: '1 day',
    crewSize: 1,
    subMode: 'contractor',
    verificationTag: 'GST Verified',
    asksAdvanceFee: false,
    status: 'Open',
    wageLocked: false,
    employer: {
      name: 'Sharma Hardware',
      verified: true,
      rating: 4.6,
      jobsPosted: 28,
      memberSince: '2022',
      phone: '+91 98501 44289',
      phoneTel: '+919850144289',
      verificationMethod: 'GSTIN & Shop License Verified',
      documentVerified: true,
      documentLabel: 'GST Certificate & Shop Act License Verified',
      trustScore: 96,
      disputeCount: 0,
      disputeHistoryNote: '0 disputes across 28 verified jobs',
      scamChecks: [
        { label: 'Identity & Document verified', passed: true, detail: 'GST & shop license photo verified' },
        { label: 'Payment & Dispute history', passed: true, detail: '28/28 workers paid on time · 0 disputes' },
        { label: 'No advance fee', passed: true, detail: 'Direct cash or UPI after work' },
      ],
    },
  },
  {
    id: 'job-3',
    title: 'Shop fitting',
    trade: 'Electrician',
    city: 'Pune',
    area: 'Baner',
    lat: AREA_COORDS.Baner.lat,
    lng: AREA_COORDS.Baner.lng,
    distanceKm: 4.5,
    distanceLabel: '4.5 km',
    pay: 400,
    payLabel: 'Rs 400/day',
    marketRate: 'Rs 850–950',
    wageStatus: 'Below market',
    isFair: false,
    timing: 'Tomorrow, 9:00 AM',
    duration: '3 days',
    crewSize: 2,
    subMode: 'contractor',
    verificationTag: 'Unverified',
    asksAdvanceFee: true,
    status: 'Open',
    wageLocked: false,
    employer: {
      name: 'QuickHire Services',
      verified: false,
      rating: 2.1,
      jobsPosted: 0,
      memberSince: 'Nov 2026',
      phone: '+91 90112 77800',
      phoneTel: '+919011277800',
      verificationMethod: 'Unverified — Asks Rs 200 advance fee',
      documentVerified: false,
      documentLabel: 'No KYC Document Uploaded',
      trustScore: 12,
      disputeCount: 2,
      disputeHistoryNote: '2 past advance-fee complaints reported by workers',
      unverifiedReasons: ['New account', 'Asks advance fee', 'No past jobs'],
      scamChecks: [
        { label: 'Identity & Document verified', passed: false, detail: 'Unverified new account (Nov 2026) — no ID photo' },
        { label: 'Payment & Dispute history', passed: false, detail: '0 completed jobs · 2 past advance-fee complaints' },
        { label: 'No advance fee', passed: false, detail: 'Warning: Asks Rs 200 advance fee' },
      ],
    },
  },
  buildSeedJob({
    id: 'job-pune-4',
    title: 'Bathroom pipe & tap repair',
    trade: 'Plumber',
    city: 'Pune',
    area: 'Deccan',
    distanceKm: 1.8,
    pay: 850,
    timing: 'Today, 2:00 PM',
    duration: '1 day',
    crewSize: 1,
    subMode: 'homeowner',
    employerName: 'Mr. Joshi',
    phone: '+91 98221 55410',
    rating: 4.9,
    jobsPosted: 9,
    memberSince: '2024',
  }),
  buildSeedJob({
    id: 'job-pune-5',
    title: '2BHK interior wall painting',
    trade: 'Painter',
    city: 'Pune',
    area: 'Wakad',
    distanceKm: 5.4,
    pay: 800,
    timing: 'Tomorrow, 8:30 AM',
    duration: '4 days',
    crewSize: 3,
    subMode: 'contractor',
    employerName: 'Patil Builders',
    phone: '+91 98234 90211',
    rating: 4.7,
    jobsPosted: 32,
    memberSince: '2021',
  }),
  buildSeedJob({
    id: 'job-pune-6',
    title: 'Balcony tile & plaster repair',
    trade: 'Mason',
    city: 'Pune',
    area: 'Viman Nagar',
    distanceKm: 6.8,
    pay: 950,
    timing: 'Tomorrow, 9:00 AM',
    duration: '3 days',
    crewSize: 2,
    subMode: 'contractor',
    employerName: 'Sankalp Civil Works',
    phone: '+91 97650 31884',
    rating: 4.8,
    jobsPosted: 19,
    memberSince: '2022',
  }),
  buildSeedJob({
    id: 'job-pune-7',
    title: 'Material shifting & site helper',
    trade: 'Helper',
    city: 'Pune',
    area: 'Hinjewadi',
    distanceKm: 7.5,
    pay: 600,
    timing: 'Today, 1:00 PM',
    duration: '2 days',
    crewSize: 4,
    subMode: 'contractor',
    employerName: 'MetroTech Interiors',
    phone: '+91 98902 74120',
    rating: 4.5,
    jobsPosted: 21,
    memberSince: '2023',
  }),

  // ==========================================
  // BENGALURU / BLORE (8 diverse jobs)
  // ==========================================
  buildSeedJob({
    id: 'job-blr-1',
    title: 'Inverter & DB panel setup',
    trade: 'Electrician',
    city: 'Bengaluru',
    area: 'Indiranagar',
    distanceKm: 1.6,
    pay: 1000,
    timing: 'Today, 3:00 PM',
    duration: '1 day',
    crewSize: 1,
    subMode: 'homeowner',
    employerName: 'Ananya Rao',
    phone: '+91 98450 22319',
    rating: 4.9,
    jobsPosted: 11,
    memberSince: '2023',
  }),
  buildSeedJob({
    id: 'job-blr-2',
    title: 'Kitchen sink & geyser plumbing',
    trade: 'Plumber',
    city: 'Bengaluru',
    area: 'Koramangala',
    distanceKm: 2.4,
    pay: 900,
    timing: 'Tomorrow, 9:30 AM',
    duration: '1 day',
    crewSize: 1,
    subMode: 'homeowner',
    employerName: 'Karthik Gowda',
    phone: '+91 99001 67432',
    rating: 4.8,
    jobsPosted: 16,
    memberSince: '2022',
  }),
  buildSeedJob({
    id: 'job-blr-3',
    title: 'Tech park office repainting',
    trade: 'Painter',
    city: 'Bengaluru',
    area: 'Whitefield',
    distanceKm: 4.1,
    pay: 850,
    timing: 'Tomorrow, 8:30 AM',
    duration: '6 days',
    crewSize: 4,
    subMode: 'contractor',
    employerName: 'Namma Space Infra',
    phone: '+91 98802 11904',
    rating: 4.7,
    jobsPosted: 41,
    memberSince: '2021',
  }),
  buildSeedJob({
    id: 'job-blr-4',
    title: 'Compound wall brick masonry',
    trade: 'Mason',
    city: 'Bengaluru',
    area: 'HSR Layout',
    distanceKm: 3.3,
    pay: 1050,
    timing: 'Tomorrow, 9:00 AM',
    duration: '5 days',
    crewSize: 3,
    subMode: 'contractor',
    employerName: 'Cauvery Civil Build',
    phone: '+91 97400 88215',
    rating: 4.8,
    jobsPosted: 24,
    memberSince: '2022',
  }),
  buildSeedJob({
    id: 'job-blr-5',
    title: 'Smart switch & AC point wiring',
    trade: 'Electrician',
    city: 'Bengaluru',
    area: 'Jayanagar',
    distanceKm: 2.9,
    pay: 950,
    timing: 'Today, 4:30 PM',
    duration: '2 days',
    crewSize: 2,
    subMode: 'contractor',
    employerName: 'Surya Electricals',
    phone: '+91 98455 39102',
    rating: 4.6,
    jobsPosted: 18,
    memberSince: '2023',
  }),
  buildSeedJob({
    id: 'job-blr-6',
    title: 'Apartment renovation helper',
    trade: 'Helper',
    city: 'Bengaluru',
    area: 'Marathahalli',
    distanceKm: 5.2,
    pay: 620,
    timing: 'Tomorrow, 8:00 AM',
    duration: '4 days',
    crewSize: 3,
    subMode: 'contractor',
    employerName: 'Deccan Interiors',
    phone: '+91 96112 45098',
    rating: 4.5,
    jobsPosted: 15,
    memberSince: '2024',
  }),
  buildSeedJob({
    id: 'job-blr-btm',
    title: 'Home wiring & UPS repair',
    trade: 'Electrician',
    city: 'Bengaluru',
    area: 'BTM Layout',
    distanceKm: 1.9,
    pay: 950,
    timing: 'Today, 4:00 PM',
    duration: '1 day',
    crewSize: 1,
    subMode: 'homeowner',
    employerName: 'Raghavendra K.',
    phone: '+91 98451 88320',
    rating: 4.9,
    jobsPosted: 12,
    memberSince: '2023',
  }),
  buildSeedJob({
    id: 'job-blr-7',
    title: 'Warehouse wiring contract',
    trade: 'Electrician',
    city: 'Bengaluru',
    area: 'Electronic City',
    distanceKm: 7.4,
    pay: 450,
    timing: 'Tomorrow, 9:00 AM',
    duration: '5 days',
    crewSize: 2,
    subMode: 'contractor',
    employerName: 'FastTrack Agencies',
    phone: '+91 90081 11209',
    rating: 2.0,
    jobsPosted: 0,
    memberSince: 'Nov 2026',
    verified: false,
    asksAdvanceFee: true,
  }),

  // ==========================================
  // MUMBAI (6 diverse jobs)
  // ==========================================
  buildSeedJob({
    id: 'job-bom-1',
    title: 'Monsoon earthing & MCB check',
    trade: 'Electrician',
    city: 'Mumbai',
    area: 'Andheri',
    distanceKm: 1.9,
    pay: 1050,
    timing: 'Today, 2:30 PM',
    duration: '1 day',
    crewSize: 1,
    subMode: 'homeowner',
    employerName: 'Meera Nair',
    phone: '+91 98201 44512',
    rating: 4.9,
    jobsPosted: 12,
    memberSince: '2023',
  }),
  buildSeedJob({
    id: 'job-bom-2',
    title: 'Overhead tank & pipeline fix',
    trade: 'Plumber',
    city: 'Mumbai',
    area: 'Bandra',
    distanceKm: 2.7,
    pay: 950,
    timing: 'Tomorrow, 9:00 AM',
    duration: '1 day',
    crewSize: 1,
    subMode: 'homeowner',
    employerName: 'Rohan D’Souza',
    phone: '+91 98210 77823',
    rating: 4.8,
    jobsPosted: 8,
    memberSince: '2024',
  }),
  buildSeedJob({
    id: 'job-bom-3',
    title: 'Waterproof exterior wall coat',
    trade: 'Painter',
    city: 'Mumbai',
    area: 'Powai',
    distanceKm: 4.4,
    pay: 900,
    timing: 'Tomorrow, 8:30 AM',
    duration: '5 days',
    crewSize: 4,
    subMode: 'contractor',
    employerName: 'Lakeview Contractors',
    phone: '+91 98192 66340',
    rating: 4.7,
    jobsPosted: 36,
    memberSince: '2021',
  }),
  buildSeedJob({
    id: 'job-bom-4',
    title: 'Kitchen granite & tile work',
    trade: 'Mason',
    city: 'Mumbai',
    area: 'Dadar',
    distanceKm: 3.1,
    pay: 1100,
    timing: 'Tomorrow, 9:30 AM',
    duration: '4 days',
    crewSize: 2,
    subMode: 'contractor',
    employerName: 'Shivaji Constructions',
    phone: '+91 98208 19033',
    rating: 4.8,
    jobsPosted: 27,
    memberSince: '2022',
  }),
  buildSeedJob({
    id: 'job-bom-5',
    title: 'Shopfront shifting & helper',
    trade: 'Helper',
    city: 'Mumbai',
    area: 'Lower Parel',
    distanceKm: 3.8,
    pay: 650,
    timing: 'Today, 4:00 PM',
    duration: '2 days',
    crewSize: 3,
    subMode: 'contractor',
    employerName: 'WestCoast Retail Fit',
    phone: '+91 99204 51288',
    rating: 4.5,
    jobsPosted: 14,
    memberSince: '2023',
  }),
  buildSeedJob({
    id: 'job-bom-6',
    title: 'Society flat electrical audit',
    trade: 'Electrician',
    city: 'Mumbai',
    area: 'Thane',
    distanceKm: 6.5,
    pay: 480,
    timing: 'Tomorrow, 10:00 AM',
    duration: '2 days',
    crewSize: 1,
    subMode: 'contractor',
    employerName: 'Apex Job Brokers',
    phone: '+91 90221 90451',
    rating: 2.3,
    jobsPosted: 0,
    memberSince: 'Nov 2026',
    verified: false,
    asksAdvanceFee: true,
  }),

  // ==========================================
  // DELHI NCR (6 diverse jobs)
  // ==========================================
  buildSeedJob({
    id: 'job-del-1',
    title: 'Split AC & stabilizer wiring',
    trade: 'Electrician',
    city: 'Delhi',
    area: 'Saket',
    distanceKm: 2.0,
    pay: 900,
    timing: 'Today, 3:30 PM',
    duration: '1 day',
    crewSize: 1,
    subMode: 'homeowner',
    employerName: 'Vikram Malhotra',
    phone: '+91 98110 34921',
    rating: 4.8,
    jobsPosted: 10,
    memberSince: '2023',
  }),
  buildSeedJob({
    id: 'job-del-2',
    title: 'RO & bathroom mixer fitting',
    trade: 'Plumber',
    city: 'Delhi',
    area: 'Dwarka',
    distanceKm: 3.4,
    pay: 850,
    timing: 'Tomorrow, 9:00 AM',
    duration: '1 day',
    crewSize: 1,
    subMode: 'homeowner',
    employerName: 'Sunita Verma',
    phone: '+91 98182 70145',
    rating: 4.9,
    jobsPosted: 15,
    memberSince: '2022',
  }),
  buildSeedJob({
    id: 'job-del-3',
    title: 'Showroom POP & wall putty',
    trade: 'Painter',
    city: 'Delhi',
    area: 'Lajpat Nagar',
    distanceKm: 2.6,
    pay: 820,
    timing: 'Tomorrow, 8:30 AM',
    duration: '4 days',
    crewSize: 3,
    subMode: 'contractor',
    employerName: 'Capital Decor Studio',
    phone: '+91 99103 44290',
    rating: 4.7,
    jobsPosted: 22,
    memberSince: '2021',
  }),
  buildSeedJob({
    id: 'job-del-4',
    title: 'Office partition brick & plaster',
    trade: 'Mason',
    city: 'Delhi',
    area: 'Noida',
    distanceKm: 5.9,
    pay: 1000,
    timing: 'Tomorrow, 9:00 AM',
    duration: '6 days',
    crewSize: 4,
    subMode: 'contractor',
    employerName: 'NCR BuildWell LLP',
    phone: '+91 98105 62819',
    rating: 4.8,
    jobsPosted: 30,
    memberSince: '2020',
  }),
  buildSeedJob({
    id: 'job-del-5',
    title: 'Warehouse loading & helper',
    trade: 'Helper',
    city: 'Delhi',
    area: 'Gurgaon',
    distanceKm: 6.3,
    pay: 600,
    timing: 'Today, 1:30 PM',
    duration: '3 days',
    crewSize: 5,
    subMode: 'contractor',
    employerName: 'CyberHub Logistics',
    phone: '+91 98712 88340',
    rating: 4.6,
    jobsPosted: 17,
    memberSince: '2023',
  }),
  buildSeedJob({
    id: 'job-del-6',
    title: 'Flat rewiring & earthing',
    trade: 'Electrician',
    city: 'Delhi',
    area: 'Rohini',
    distanceKm: 4.9,
    pay: 850,
    timing: 'Tomorrow, 10:00 AM',
    duration: '2 days',
    crewSize: 2,
    subMode: 'homeowner',
    employerName: 'Rajesh Gupta',
    phone: '+91 98114 29501',
    rating: 4.7,
    jobsPosted: 7,
    memberSince: '2024',
  }),

  // ==========================================
  // HYDERABAD (6 diverse jobs)
  // ==========================================
  buildSeedJob({
    id: 'job-hyd-1',
    title: '3-Phase UPS & studio lighting',
    trade: 'Electrician',
    city: 'Hyderabad',
    area: 'Madhapur',
    distanceKm: 1.7,
    pay: 950,
    timing: 'Today, 3:00 PM',
    duration: '2 days',
    crewSize: 2,
    subMode: 'contractor',
    employerName: 'Deccan Tech Fitouts',
    phone: '+91 98490 55123',
    rating: 4.8,
    jobsPosted: 23,
    memberSince: '2022',
  }),
  buildSeedJob({
    id: 'job-hyd-2',
    title: 'Solar water heater plumbing',
    trade: 'Plumber',
    city: 'Hyderabad',
    area: 'Gachibowli',
    distanceKm: 2.8,
    pay: 880,
    timing: 'Tomorrow, 9:00 AM',
    duration: '1 day',
    crewSize: 1,
    subMode: 'homeowner',
    employerName: 'Srinivas Reddy',
    phone: '+91 99491 22810',
    rating: 4.9,
    jobsPosted: 13,
    memberSince: '2023',
  }),
  buildSeedJob({
    id: 'job-hyd-3',
    title: 'Villa texture & emulsion paint',
    trade: 'Painter',
    city: 'Hyderabad',
    area: 'Jubilee Hills',
    distanceKm: 3.5,
    pay: 850,
    timing: 'Tomorrow, 8:30 AM',
    duration: '5 days',
    crewSize: 3,
    subMode: 'contractor',
    employerName: 'Pearl City Painters',
    phone: '+91 98480 99312',
    rating: 4.7,
    jobsPosted: 29,
    memberSince: '2021',
  }),
  buildSeedJob({
    id: 'job-hyd-4',
    title: 'Courtyard stone & tile laying',
    trade: 'Mason',
    city: 'Hyderabad',
    area: 'Banjara Hills',
    distanceKm: 3.9,
    pay: 1000,
    timing: 'Tomorrow, 9:00 AM',
    duration: '4 days',
    crewSize: 2,
    subMode: 'homeowner',
    employerName: 'Farhan Siddiqui',
    phone: '+91 98492 71044',
    rating: 4.8,
    jobsPosted: 6,
    memberSince: '2024',
  }),
  buildSeedJob({
    id: 'job-hyd-5',
    title: 'Home shifting & site helper',
    trade: 'Helper',
    city: 'Hyderabad',
    area: 'Kukatpally',
    distanceKm: 5.1,
    pay: 580,
    timing: 'Today, 2:00 PM',
    duration: '1 day',
    crewSize: 2,
    subMode: 'homeowner',
    employerName: 'Lakshmi Prasad',
    phone: '+91 97012 33980',
    rating: 4.6,
    jobsPosted: 5,
    memberSince: '2024',
  }),
  buildSeedJob({
    id: 'job-hyd-6',
    title: 'Shop shutter & LED board wiring',
    trade: 'Electrician',
    city: 'Hyderabad',
    area: 'Secunderabad',
    distanceKm: 4.6,
    pay: 820,
    timing: 'Tomorrow, 10:00 AM',
    duration: '1 day',
    crewSize: 1,
    subMode: 'contractor',
    employerName: 'Sri Sai Hardware',
    phone: '+91 98481 40229',
    rating: 4.7,
    jobsPosted: 19,
    memberSince: '2022',
  }),

  // ==========================================
  // CHENNAI (6 diverse jobs)
  // ==========================================
  buildSeedJob({
    id: 'job-chn-1',
    title: 'Main board & surge arrestor fix',
    trade: 'Electrician',
    city: 'Chennai',
    area: 'Anna Nagar',
    distanceKm: 1.5,
    pay: 920,
    timing: 'Today, 3:00 PM',
    duration: '1 day',
    crewSize: 1,
    subMode: 'homeowner',
    employerName: 'Senthil Kumar',
    phone: '+91 98401 66712',
    rating: 4.9,
    jobsPosted: 14,
    memberSince: '2023',
  }),
  buildSeedJob({
    id: 'job-chn-2',
    title: 'Sump motor & borewell plumbing',
    trade: 'Plumber',
    city: 'Chennai',
    area: 'Velachery',
    distanceKm: 3.0,
    pay: 860,
    timing: 'Tomorrow, 9:00 AM',
    duration: '1 day',
    crewSize: 1,
    subMode: 'homeowner',
    employerName: 'Priya Subramanian',
    phone: '+91 98409 82341',
    rating: 4.8,
    jobsPosted: 9,
    memberSince: '2023',
  }),
  buildSeedJob({
    id: 'job-chn-3',
    title: 'Coastal damp-proof repainting',
    trade: 'Painter',
    city: 'Chennai',
    area: 'Adyar',
    distanceKm: 2.5,
    pay: 800,
    timing: 'Tomorrow, 8:30 AM',
    duration: '4 days',
    crewSize: 3,
    subMode: 'contractor',
    employerName: 'Coromandel Coatings',
    phone: '+91 98412 51092',
    rating: 4.7,
    jobsPosted: 26,
    memberSince: '2021',
  }),
  buildSeedJob({
    id: 'job-chn-4',
    title: 'Terrace weatherproof tile laying',
    trade: 'Mason',
    city: 'Chennai',
    area: 'OMR',
    distanceKm: 4.8,
    pay: 980,
    timing: 'Tomorrow, 9:00 AM',
    duration: '5 days',
    crewSize: 3,
    subMode: 'contractor',
    employerName: 'Marina Civil Infra',
    phone: '+91 98405 11938',
    rating: 4.8,
    jobsPosted: 21,
    memberSince: '2022',
  }),
  buildSeedJob({
    id: 'job-chn-5',
    title: 'Store stock & fixture helper',
    trade: 'Helper',
    city: 'Chennai',
    area: 'T. Nagar',
    distanceKm: 2.2,
    pay: 580,
    timing: 'Today, 2:30 PM',
    duration: '2 days',
    crewSize: 2,
    subMode: 'contractor',
    employerName: 'Kaveri Silks & Decor',
    phone: '+91 98400 77412',
    rating: 4.6,
    jobsPosted: 15,
    memberSince: '2023',
  }),
  buildSeedJob({
    id: 'job-chn-6',
    title: 'Heritage home concealed wiring',
    trade: 'Electrician',
    city: 'Chennai',
    area: 'Mylapore',
    distanceKm: 3.4,
    pay: 900,
    timing: 'Tomorrow, 9:30 AM',
    duration: '3 days',
    crewSize: 2,
    subMode: 'homeowner',
    employerName: 'Aravind Krishnan',
    phone: '+91 98410 38291',
    rating: 4.9,
    jobsPosted: 11,
    memberSince: '2022',
  }),
];

const KNOWN_AREAS = [
  'Kothrud',
  'Aundh',
  'Baner',
  'Wakad',
  'Deccan',
  'Karve Nagar',
  'FC Road',
  'Hinjewadi',
  'Viman Nagar',
  'Hadapsar',
  'BTM Layout',
  'B.T.M. Layout',
  'B.T.M',
  'BTM',
  'Indiranagar',
  'Whitefield',
  'Koramangala',
  'HSR Layout',
  'H.S.R. Layout',
  'HSR',
  'Jayanagar',
  'Marathahalli',
  'Electronic City',
  'Andheri',
  'Bandra',
  'Powai',
  'Dadar',
  'Lower Parel',
  'Thane',
  'Saket',
  'Dwarka',
  'Lajpat Nagar',
  'Noida',
  'Gurgaon',
  'Rohini',
  'Madhapur',
  'Gachibowli',
  'Jubilee Hills',
  'Banjara Hills',
  'Kukatpally',
  'Secunderabad',
  'Anna Nagar',
  'Velachery',
  'Adyar',
  'OMR',
  'T. Nagar',
  'T Nagar',
  'Mylapore',
];

const CITY_ALIASES: Array<{ pattern: RegExp; city: string }> = [
  { pattern: /(\bblore\b|\bb'lore\b|\bblr\b|\bbanglore\b|\bbangalore\b|\bbengaluru\b|\bbengalore\b|\bbglr\b|बेंगलुरु|बेंगळुरू|बंगलौर|ಬೆಂಗಳೂರು|பெங்களூரு|బెంగళూరు)/i, city: 'Bengaluru' },
  { pattern: /(\bpune\b|\bpoona\b|पुणे|पुण्यात|ಪುಣೆ|புனே|పుణె)/i, city: 'Pune' },
  { pattern: /(\bmumbai\b|\bbombay\b|\bbom\b|मुंबई|ಮುಂಬೈ|மும்பை|ముంబై)/i, city: 'Mumbai' },
  { pattern: /(\bdelhi\b|\bnew delhi\b|\bncr\b|\bgurugram\b|दिल्ली|ದೆಹಲಿ|டெல்லி|ఢిల్లీ)/i, city: 'Delhi' },
  { pattern: /(\bhyd\b|\bhyderabad\b|हैदराबाद|ಹೈದರಾಬಾದ್|ஹைதராபாத்|హైదరాబాద్)/i, city: 'Hyderabad' },
  { pattern: /(\bchennai\b|\bmadras\b|चेन्नई|ಚೆನ್ನೈ|சென்னை|చెన్నై)/i, city: 'Chennai' },
];

const NAME_STOP_WORDS = new Set([
  'an',
  'a',
  'the',
  'and',
  'or',
  'in',
  'from',
  'at',
  'near',
  'nearby',
  'here',
  'ready',
  'worker',
  'looking',
  'searching',
  'search',
  'find',
  'show',
  'give',
  'tell',
  'need',
  'want',
  'jobs',
  'job',
  'work',
  'kaam',
  'paisa',
  'pay',
  'rate',
  'fair',
  'best',
  'which',
  'who',
  'how',
  'what',
  'where',
  'when',
  'why',
  'hi',
  'hello',
  'hey',
  'namaste',
  'all',
  'today',
  'tomorrow',
  'aaj',
  'kal',
  'electrician',
  'electrical',
  'plumber',
  'plumbing',
  'painter',
  'painting',
  'mason',
  'masonry',
  'mistri',
  'helper',
  'labor',
  'labour',
  'pune',
  'poona',
  'bengaluru',
  'bangalore',
  'banglore',
  'blore',
  'blr',
  'mumbai',
  'bombay',
  'delhi',
  'ncr',
  'hyderabad',
  'hyd',
  'chennai',
  'madras',
  'kothrud',
  'aundh',
  'baner',
  'wakad',
  'deccan',
  'btm',
  'koramangala',
  'indiranagar',
  'whitefield',
  'jayanagar',
  'hsr',
  'marathahalli',
  'andheri',
  'bandra',
  'powai',
  'dadar',
  'thane',
  'saket',
  'dwarka',
  'noida',
  'gurgaon',
  'rohini',
  'madhapur',
  'gachibowli',
  'adyar',
  'velachery',
  'mylapore',
  // Hindi / Marathi / Kannada / Tamil / Telugu common non-name words
  'और',
  'में',
  'से',
  'का',
  'की',
  'के',
  'को',
  'पर',
  'है',
  'हूं',
  'हूँ',
  'मैं',
  'मी',
  'आहे',
  'मध्ये',
  'काम',
  'कामे',
  'नौकरी',
  'चाहिए',
  'बताओ',
  'दिखाओ',
  'दाखवा',
  'पेंटर',
  'प्लंबर',
  'इलेक्ट्रीशियन',
  'मिस्त्री',
  'गवंडी',
  'हेल्पर',
  'मजदूर',
  'दिल्ली',
  'पुणे',
  'मुंबई',
  'बेंगलुरु',
  'बेंगळुरू',
  'बंगलौर',
  'बैंगलोर',
  'हैदराबाद',
  'चेन्नई',
  'नमस्ते',
  'आज',
  'कल',
  'ನಾನು',
  'ಪೇಂಟರ್',
  'ಪ್ಲಂಬರ್',
  'ಎಲೆಕ್ಟ್ರಿಷಿಯನ್',
  'ಬೆಂಗಳೂರು',
  'ಬೆಂಗಳೂರಿನಲ್ಲಿ',
  'ಕೆಲಸ',
  'ಬೇಕು',
  'ಹುಡುಕಿ',
  'ನಲ್ಲಿ',
  'நான்',
  'எலக்ட்ரீஷியன்',
  'பிளம்பர்',
  'பெயிண்டர்',
  'பெங்களூரு',
  'பெங்களூருவில்',
  'வேலை',
  'காட்டு',
  'నేను',
  'ఎలక్ట్రీషియన్',
  'ప్లంబర్',
  'పెయింటర్',
  'బెంగళూరు',
  'బెంగళూరులో',
  'పనులు',
  'చూపించు',
]);

export function extractWorkerName(input: string): string | undefined {
  const cleaned = input.trim().replace(/[.,!?।]+/g, ' ').replace(/\s+/g, ' ').trim();
  if (!cleaned) return undefined;

  const introPatterns = [
    /(?:i am|i'm|im|my name is|this is|name is|myself)\s+([\p{L}\p{M}]{2,20}(?:\s+[\p{L}\p{M}]{1,15})?)/iu,
    /(?:mera naam|main|mai|naanu|naan|मेरा नाम|मैं|माझे नाव|मी|ನನ್ನ ಹೆಸರು|ನಾನು|நான்|నేను)\s+([\p{L}\p{M}]{2,20})/iu,
  ];

  for (const regex of introPatterns) {
    const match = cleaned.match(regex);
    if (match && match[1]) {
      const candidateParts = match[1]
        .trim()
        .split(/\s+/)
        .filter((w) => !NAME_STOP_WORDS.has(w.toLowerCase()));
      if (candidateParts.length > 0) {
        const formatted = candidateParts
          .map((p) => (/^[a-zA-Z]+$/.test(p) ? p.charAt(0).toUpperCase() + p.slice(1).toLowerCase() : p))
          .join(' ');
        if (formatted.length >= 2) return formatted;
      }
    }
  }

  // Shorthand intro pattern: "<Name> <trade> <location>" e.g. "Raghu plumber Bangalore" or "रघु पेंटर और दिल्ली"
  const tokens = cleaned.split(/\s+/);
  if (tokens.length >= 2) {
    const first = tokens[0];
    const looksLikeNameToken = /^[\p{L}\p{M}]{2,20}$/u.test(first) && !NAME_STOP_WORDS.has(first.toLowerCase());
    if (looksLikeNameToken) {
      const hasTradeOrCityCue =
        /(electrician|electrical|plumber|plumbing|painter|painting|mason|mistri|helper|इलेक्ट्रीशियन|प्लंबर|पेंटर|मिस्त्री|हेल्पर|ಪೇಂಟರ್|ಪ್ಲಂಬರ್|ಎಲೆಕ್ಟ್ರಿಷಿಯನ್|எலக்ட்ரீஷியன்|பிளம்பர்|ఎలక్ట్రీషియన్|ప్లంబర్|pune|bengaluru|bangalore|banglore|blore|mumbai|delhi|hyderabad|chennai|दिल्ली|पुणे|मुंबई|बेंगलुरु|बेंगळुरू|बंगलौर|बैंगलोर|ಬೆಂಗಳೂರು)/i.test(
          cleaned
        );
      if (hasTradeOrCityCue) {
        return /^[a-zA-Z]+$/.test(first)
          ? first.charAt(0).toUpperCase() + first.slice(1).toLowerCase()
          : first;
      }
    }
  }

  return undefined;
}

export function isConversationalQuestion(input: string): boolean {
  const lower = input.toLowerCase();
  return /(\?|\bwhich\b|\bfair\b|\bcontact\b|\bphone\b|\bnumber\b|\bcall\b|\bverified\b|\bverify\b|\btrust\b|\bsafe\b|\bscam\b|\bban\b|\bbanned\b|\block\b|\bmoney\b|\bwage\b|\bbenchmark\b|\bpassport\b|\bshare\b|\bcomplaint\b|\bhow\b|\bwhat\b|\bwhy\b|tell me|\bkaun\b|\bkaisa\b|\bkitna\b|\bbatao\b|वेतन|उचित|सही|मज़दूरी|मजुरी|योग्य|नियोक्ता|मालक|मालिक|नंबर|संपर्क|वेरिफाइड|व्हेरिफाइड|जांच|पडताळणी|कैसे|कसे|कौन|कोणत्या|लॉक|शिकायत|तक्रार|ನ್ಯಾಯಯುತ|ಕೂಲಿ|ಮಾಲೀಕರು|ವೆರಿಫೈಡ್|ಪರಿಶೀಲನೆ|ನಂಬರ್|ಹೇಗೆ|ಯಾವ|நியாயமான|சம்பளம்|முதலாளி|சரிபார்க்க|தொடர்பு|எண்|எப்படி|எந்த|న్యాయమైన|వేతనం|యజమాని|వెరిఫై|నంబర్|ఫోన్|ఎలా|ఏది)/.test(
    lower
  );
}

export function parseVoiceOrTextPrompt(input: string): VoiceFilter {
  const trimmed = input.trim();
  const normalized = trimmed.toLowerCase().replace(/[.,!?।]+/g, ' ').replace(/\s+/g, ' ').trim();

  if (!normalized || normalized === 'all' || normalized === 'all jobs' || normalized === 'sab kaam') {
    return { rawPrompt: trimmed, trade: '', area: '', city: '', timing: '', sortBy: 'distance' };
  }

  const extractedName = extractWorkerName(trimmed);

  let trade: TradeType | '' = '';
  if (/(electrician|electrical|bijli|wiring|wire|switch|fan|inverter|mcb|ac point|इलेक्ट्रीशियन|बिजली|वायरिंग|ವಿದ್ಯುತ್|ಎಲೆಕ್ಟ್ರಿಷಿಯನ್|மின்சாரம்|எலக்ட்ரீஷியன்|ఎలక్ట్రీషియన్)/.test(normalized)) {
    trade = 'Electrician';
  } else if (/(plumber|plumbing|nal|pipe|tap|leak|bathroom|sink|geyser|sump|प्लंबर|नल|पाइप|ಪ್ಲಂಬರ್|பிளம்பர்|ప్లంబర్)/.test(normalized)) {
    trade = 'Plumber';
  } else if (/(painter|painting|rang|paint|wall|putty|pop|पेंटर|रंग|रंगाई|ಪೇಂಟರ್|பெயிண்டர்|పెయింటర్)/.test(normalized)) {
    trade = 'Painter';
  } else if (/(mason|mistri|brick|masonry|tile|cement|plaster|granite|मिस्त्री|राजमिस्त्री|गवंडी|ಮೇಸನ್|கொத்தனார்|మేస్త్రీ)/.test(normalized)) {
    trade = 'Mason';
  } else if (/(helper|majdoor|labour|labor|assistant|shifting|loading|हेल्पर|मजदूर|ಮಜ್ದೂರ್|ಸಹಾಯಕ|உதவியாளர்|హెల్పర్)/.test(normalized)) {
    trade = 'Helper';
  }

  let area = '';
  if (/(बीटीएम|ಬಿಟಿಎಂ)/.test(normalized)) {
    area = 'BTM Layout';
  } else if (/(कोरमंगला|ಕೋರಮಂಗಲ)/.test(normalized)) {
    area = 'Koramangala';
  } else if (/(इंदिरानगर|ಇಂದಿರಾನಗರ)/.test(normalized)) {
    area = 'Indiranagar';
  } else if (/(व्हाइटफील्ड|ವೈಟ್‌ಫೀಲ್ಡ್)/.test(normalized)) {
    area = 'Whitefield';
  } else if (/(लाजपत नगर)/.test(normalized)) {
    area = 'Lajpat Nagar';
  } else if (/(साकेत)/.test(normalized)) {
    area = 'Saket';
  } else if (/(द्वारका)/.test(normalized)) {
    area = 'Dwarka';
  } else if (/(कोथरूड|ಕೊಥ್ರುಡ್|கோத்ரூட்|కోత్రుడ్)/.test(normalized)) {
    area = 'Kothrud';
  } else if (/(अंधेरी)/.test(normalized)) {
    area = 'Andheri';
  } else {
    for (const candidate of KNOWN_AREAS) {
      const candidateNorm = candidate.toLowerCase().replace(/\./g, '');
      if (normalized.includes(candidate.toLowerCase()) || normalized.includes(candidateNorm)) {
        if (candidate === 'T Nagar') area = 'T. Nagar';
        else if (candidate === 'BTM' || candidate === 'B.T.M' || candidate === 'B.T.M. Layout') area = 'BTM Layout';
        else if (candidate === 'HSR' || candidate === 'H.S.R. Layout') area = 'HSR Layout';
        else area = candidate;
        break;
      }
    }
  }

  let city = '';
  for (const alias of CITY_ALIASES) {
    if (alias.pattern.test(normalized)) {
      city = alias.city;
      break;
    }
  }
  if (!city && /(बैंगलोर|बेंगलोर|बेंगलूरु|बेंगळुरू)/.test(normalized)) {
    city = 'Bengaluru';
  } else if (!city && /(नई दिल्ली)/.test(normalized)) {
    city = 'Delhi';
  }
  if (!city && ['BTM Layout', 'Koramangala', 'HSR Layout', 'Indiranagar', 'Whitefield', 'Jayanagar', 'Marathahalli', 'Electronic City'].includes(area)) {
    city = 'Bengaluru';
  } else if (!city && ['Kothrud', 'Aundh', 'Baner', 'Deccan', 'Wakad', 'Viman Nagar', 'Hinjewadi'].includes(area)) {
    city = 'Pune';
  } else if (!city && ['Andheri', 'Bandra', 'Powai', 'Dadar', 'Lower Parel', 'Thane'].includes(area)) {
    city = 'Mumbai';
  } else if (!city && ['Saket', 'Dwarka', 'Lajpat Nagar', 'Noida', 'Gurgaon', 'Rohini'].includes(area)) {
    city = 'Delhi';
  } else if (!city && ['Madhapur', 'Gachibowli', 'Jubilee Hills', 'Banjara Hills', 'Kukatpally', 'Secunderabad'].includes(area)) {
    city = 'Hyderabad';
  } else if (!city && ['Anna Nagar', 'Velachery', 'Adyar', 'OMR', 'T. Nagar', 'Mylapore'].includes(area)) {
    city = 'Chennai';
  }

  let timing = '';
  if (/(tomorrow|kal|उद्या|ನಾಳೆ|நாளை|రేపు)/.test(normalized)) timing = 'Tomorrow';
  else if (/(today|aaj|urgent|abhi|आज|ಇಂದು|இன்று|ఈరోజు)/.test(normalized)) timing = 'Today';

  let sortBy: SortOption = 'distance';
  if (/(high pay|highest pay|best pay|more money|zyada paisa|max pay|top pay|salary|highest|pay high)/.test(normalized)) {
    sortBy = 'pay-high';
  } else if (/(safe|verified|trusted|fair|no scam|genuine|सही|उचित|योग्य|ನ್ಯಾಯಯುತ|நியாயமான|న్యాయమైన)/.test(normalized)) {
    sortBy = 'fair-first';
  }

  // Parse adjustable map radius (2 km / 5 km / 10 km / All city)
  let radiusKm: RadiusOption | undefined;
  if (/(all city|entire city|whole city|no radius|anywhere)/.test(normalized)) {
    radiusKm = 0;
  } else if (/(\b2\s*km\b|\b2km\b)/.test(normalized)) {
    radiusKm = 2;
  } else if (/(\b10\s*km\b|\b10km\b)/.test(normalized)) {
    radiusKm = 10;
  } else if (/(nearby|within 5|5 km|5km|paas|close by|radius)/.test(normalized)) {
    radiusKm = 5;
  } else if (area) {
    // Specific neighborhood search defaults to a focused 5 km radius
    radiusKm = 5;
  } else if (city) {
    // City-wide search without neighborhood includes all neighborhoods in that city
    radiusKm = 0;
  }

  const nearbyOnly = radiusKm !== undefined ? radiusKm > 0 : undefined;

  return {
    rawPrompt: trimmed,
    extractedName,
    trade,
    area,
    city,
    timing,
    sortBy,
    nearbyOnly,
    radiusKm,
  };
}
