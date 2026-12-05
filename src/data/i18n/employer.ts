import { LanguageCode, TradeType } from '../../types';

export interface EmployerPreset {
  id: string;
  title: string;
  trade: TradeType;
  pay: number;
  duration: string;
  crewSize?: number;
}

export interface EmployerTranslations {
  summary: {
    verifiedWorkersPool: string;
    openMatchesSentInvites: string;
    acceptedWageLocked: string;
    bannedAccounts: string;
  };
  tabs: {
    postJob: string;
    workers: string;
    listings: string;
    findWorkersTab: (count: number) => string;
    activeListingsTab: (count: number) => string;
  };
  banBanner: {
    title: (count: number) => string;
    bannedSuffix: string;
    photoLabel: string;
  };
  liveVoiceBtn: string;
  subMode: {
    title: string;
    homeownerDesc: string;
    contractorDesc: string;
    homeownerTitle: string;
    homeownerSub: string;
    contractorTitle: string;
    contractorSub: string;
  };
  kyc: {
    homeownerTitle: string;
    contractorTitle: string;
    fullVerified: string;
    pending: string;
    rwaPlaceholder: string;
    otpPlaceholder: string;
    otpVerified: string;
    verifyOtp: string;
    gstinPlaceholder: string;
    gstinVerified: string;
    verifyGstin: string;
    docCheckTitle: string;
    photoChecked: string;
    notUploaded: string;
    uploadedPrefix: (name: string) => string;
    uploadIdPrompt: string;
    zeroAdvanceNote: string;
  };
  presets: {
    homeownerLabel: string;
    contractorLabel: string;
    homeowner: EmployerPreset[];
    contractor: EmployerPreset[];
  };
  form: {
    jobTitleLabel: string;
    jobTitlePlaceholder: string;
    tradeLabel: string;
    payPerDayLabel: string;
    rateSuffix: (tradeName: string, range: string) => string;
    areaLabel: string;
    areaPlaceholder: string;
    cityLabel: string;
    cityPlaceholder: string;
    durationLabel: string;
    crewSizeLabel: string;
    crewOptionLabel: (n: number, total: number) => string;
    reportingTimeLabel: string;
    homeownerNameLabel: string;
    contractorFirmLabel: string;
    phoneLabel: string;
    simulateAdvanceFlag: string;
    bannedPostingAlert: (name: string) => string;
    postJobBtn: string;
    searchGroundingTitle: string;
    defaultGroundingQuery: (trade: string, loc: string) => string;
  };
  workersPool: {
    title: string;
    subtitle: string;
    countBadge: (count: number) => string;
    searchPlaceholder: string;
    allTrades: string;
    allCities: string;
    minRating: string;
    allRatings: string;
    passportJobs: string;
    anyJobs: string;
    ratingCol: string;
    passportJobsCol: string;
    dailyRateCol: string;
    callBtn: string;
    invitedResend: string;
    sendInviteBtn: string;
  };
  listings: {
    sharedPoolTitle: (count: number) => string;
    sharedPoolSubtitle: string;
    workerViewBtn: string;
    crewOf: (n: number) => string;
    advanceFeeFlagged: string;
    assignedLabel: string;
    wageLockedText: (pay: number) => string;
    siteCheckInTitle: string;
    verifiedBadge: string;
    pendingCheckIn: string;
    reachedAt: (at: string, meters: number) => string;
    confirmOtpBtn: string;
    attendanceConfirmed: (otp: string) => string;
    upiIssued: (amount: number) => string;
    txnLabel: string;
    paidBadge: string;
    markPaidBtn: string;
    blockedPayCut: (pay: number) => string;
    testGuardrailBtn: string;
    hideChatBtn: string;
    showChatBtn: (count: number) => string;
    bannedNotice: string;
  };
  inviteModal: {
    badge: string;
    title: (name: string, code: string) => string;
    subtitle: (trade: string, area: string, city: string, rating: number, jobs: number) => string;
    selectJobLabel: string;
    sendBtn: string;
  };
}

export const EMPLOYER_TRANSLATIONS: Record<LanguageCode, EmployerTranslations> = {
  'en-IN': {
    summary: {
      verifiedWorkersPool: 'Verified Workers Pool',
      openMatchesSentInvites: 'Open Matches / Sent Invites',
      acceptedWageLocked: 'Accepted & Wage Locked',
      bannedAccounts: 'Banned Accounts',
    },
    tabs: {
      postJob: 'Post Job',
      workers: 'Workers',
      listings: 'Listings',
      findWorkersTab: (count) => `Find Verified Workers Nearby (${count})`,
      activeListingsTab: (count) => `Active Listings (${count})`,
    },
    banBanner: {
      title: (count) => `Account Ban & Wage Protection Log (${count})`,
      bannedSuffix: 'banned —',
      photoLabel: 'Photo:',
    },
    liveVoiceBtn: 'Talk to Live Voice Hiring Assistant',
    subMode: {
      title: 'Employer Sub-Mode',
      homeownerDesc: 'Single-day home repair',
      contractorDesc: 'Multi-day / crew site work',
      homeownerTitle: 'Homeowner',
      homeownerSub: 'OTP, RWA & ID',
      contractorTitle: 'Contractor',
      contractorSub: 'GST & Site Doc',
    },
    kyc: {
      homeownerTitle: 'Homeowner KYC (OTP + RWA + Photo)',
      contractorTitle: 'Contractor KYC (GSTIN + License Photo)',
      fullVerified: 'Full KYC Verified',
      pending: 'Pending KYC',
      rwaPlaceholder: 'Society / RWA Name',
      otpPlaceholder: '4-digit Aadhaar OTP',
      otpVerified: 'OTP Verified',
      verifyOtp: 'Verify OTP',
      gstinPlaceholder: 'GSTIN Number',
      gstinVerified: 'GSTIN Verified',
      verifyGstin: 'Verify GSTIN',
      docCheckTitle: 'Document / Site Photo Check',
      photoChecked: 'Photo Checked',
      notUploaded: 'Not Uploaded',
      uploadedPrefix: (name) => `Uploaded: ${name}`,
      uploadIdPrompt: 'Upload ID / Gate Pass Photo',
      zeroAdvanceNote: 'Zero-Advance-Fee & Accepted Wage Lock-In Protection active',
    },
    presets: {
      homeownerLabel: 'Quick Home Repair Presets',
      contractorLabel: 'Quick Crew & Multi-Day Presets',
      homeowner: [
        { id: 'h1', title: 'Switchboard Repair', trade: 'Electrician', pay: 850, duration: '1 day' },
        { id: 'h2', title: 'Tap & Pipe Leak Fix', trade: 'Plumber', pay: 800, duration: 'Half day' },
        { id: 'h3', title: 'Ceiling Fan Installation', trade: 'Electrician', pay: 750, duration: '1 day' },
        { id: 'h4', title: 'Room Wall Touch-up', trade: 'Painter', pay: 700, duration: '1 day' },
      ],
      contractor: [
        { id: 'c1', title: '3BHK Site Wiring', trade: 'Electrician', pay: 950, duration: '5 days', crewSize: 3 },
        { id: 'c2', title: 'Commercial Plumbing Crew', trade: 'Plumber', pay: 900, duration: '4 days', crewSize: 3 },
        { id: 'c3', title: 'Exterior Repainting', trade: 'Painter', pay: 800, duration: '6 days', crewSize: 4 },
        { id: 'c4', title: 'Boundary Wall Masonry', trade: 'Mason', pay: 950, duration: '7 days', crewSize: 4 },
      ],
    },
    form: {
      jobTitleLabel: 'Job Title',
      jobTitlePlaceholder: 'e.g. Switchboard Repair',
      tradeLabel: 'Trade',
      payPerDayLabel: 'Pay / Day (Rs)',
      rateSuffix: (tradeName, range) => `${tradeName} rate: ${range}/day`,
      areaLabel: 'Area',
      areaPlaceholder: 'Kothrud',
      cityLabel: 'City',
      cityPlaceholder: 'Pune',
      durationLabel: 'Duration',
      crewSizeLabel: 'Crew Size (Workers)',
      crewOptionLabel: (n, total) => `${n} workers (Rs ${total}/day)`,
      reportingTimeLabel: 'Reporting Time',
      homeownerNameLabel: 'Homeowner Name',
      contractorFirmLabel: 'Contractor Firm',
      phoneLabel: 'Phone Number',
      simulateAdvanceFlag: 'Simulate advance-fee flag (tests scam warning guardrail in Worker Mode)',
      bannedPostingAlert: (name) =>
        `Account "${name}" is banned due to a wage violation complaint. Posting is blocked.`,
      postJobBtn: 'Post Live Job to Worker Pool',
      searchGroundingTitle: 'Check Live Local Wage Rate (Google Search)',
      defaultGroundingQuery: (trade, loc) => `Current daily wage rate for ${trade} in ${loc}, India`,
    },
    workersPool: {
      title: 'Find Verified Workers Nearby',
      subtitle: 'Filter by Trade, Rating & Skill Passport verified jobs — send direct job invites',
      countBadge: (count) => `${count} workers`,
      searchPlaceholder: 'Search name, area, skill...',
      allTrades: 'All Trades',
      allCities: 'All Cities',
      minRating: 'Min Rating:',
      allRatings: 'All',
      passportJobs: 'Passport Jobs:',
      anyJobs: 'Any',
      ratingCol: 'Rating',
      passportJobsCol: 'Passport Jobs',
      dailyRateCol: 'Daily Rate',
      callBtn: 'Call',
      invitedResend: 'Invited · Send Again',
      sendInviteBtn: 'Send Direct Job Invite',
    },
    listings: {
      sharedPoolTitle: (count) => `Shared Live Job Pool (${count})`,
      sharedPoolSubtitle: 'Accepted wages lock automatically — workers can report tampering',
      workerViewBtn: 'Worker View',
      crewOf: (n) => `Crew of ${n}`,
      advanceFeeFlagged: 'Flagged: Asks advance fee',
      assignedLabel: 'Assigned:',
      wageLockedText: (pay) => `Wage Locked at Rs ${pay}/day — cannot be reduced`,
      siteCheckInTitle: 'Site Check-In & Attendance',
      verifiedBadge: '✓ Verified',
      pendingCheckIn: 'Pending GPS Check-In',
      reachedAt: (at, meters) => `Reached ${at} · ${meters}m from pin`,
      confirmOtpBtn: 'Confirm Attendance OTP',
      attendanceConfirmed: (otp) => `✓ Worker attendance confirmed (OTP ${otp}).`,
      upiIssued: (amount) => `UPI Receipt Issued · Rs ${amount}`,
      txnLabel: 'Txn',
      paidBadge: 'Paid',
      markPaidBtn: 'Mark Paid & Generate UPI Receipt',
      blockedPayCut: (pay) =>
        `Blocked attempt to lower locked wage to Rs ${pay}/day! Worker can now file a complaint & ban this account.`,
      testGuardrailBtn: 'Test Guardrail: Attempt to Lower Locked Pay (-Rs 250)',
      hideChatBtn: 'Hide Translated Worker Chat',
      showChatBtn: (count) => `Translated Worker Chat (${count})`,
      bannedNotice: 'Employer Account Banned following worker wage/safety complaint.',
    },
    inviteModal: {
      badge: 'Direct Job Invite',
      title: (name, code) => `Invite ${name} (${code})`,
      subtitle: (trade, area, city, rating, jobs) =>
        `${trade} · ${area}, ${city} · ${rating}★ (${jobs} verified jobs)`,
      selectJobLabel: 'Select Job Listing to Lock & Invite',
      sendBtn: 'Send Verified Job Invite (Wage Locked)',
    },
  },
  'hi-IN': {
    summary: {
      verifiedWorkersPool: 'वेरिफाइड कामगार पूल',
      openMatchesSentInvites: 'खुले काम / भेजे निमंत्रण',
      acceptedWageLocked: 'स्वीकृत और वेतन लॉक',
      bannedAccounts: 'बैन अकाउंट',
    },
    tabs: {
      postJob: 'काम डालें',
      workers: 'कामगार',
      listings: 'सूचियाँ',
      findWorkersTab: (count) => `पास के वेरिफाइड कामगार खोजें (${count})`,
      activeListingsTab: (count) => `सक्रिय सूचियाँ (${count})`,
    },
    banBanner: {
      title: (count) => `अकाउंट बैन और वेतन सुरक्षा लॉग (${count})`,
      bannedSuffix: 'बैन —',
      photoLabel: 'फ़ोटो:',
    },
    liveVoiceBtn: 'लाइव वॉइस भर्ती सहायक से बात करें',
    subMode: {
      title: 'नियोक्ता प्रकार',
      homeownerDesc: 'एक दिन की घरेलू मरम्मत',
      contractorDesc: 'कई दिन / टीम साइट काम',
      homeownerTitle: 'घर मालिक',
      homeownerSub: 'OTP, RWA और ID',
      contractorTitle: 'ठेकेदार',
      contractorSub: 'GST और साइट दस्तावेज़',
    },
    kyc: {
      homeownerTitle: 'घर मालिक KYC (OTP + RWA + फ़ोटो)',
      contractorTitle: 'ठेकेदार KYC (GSTIN + लाइसेंस फ़ोटो)',
      fullVerified: 'पूर्ण KYC वेरिफाइड',
      pending: 'KYC लंबित',
      rwaPlaceholder: 'सोसायटी / RWA का नाम',
      otpPlaceholder: '4-अंकीय आधार OTP',
      otpVerified: 'OTP वेरिफाइड',
      verifyOtp: 'OTP जांचें',
      gstinPlaceholder: 'GSTIN नंबर',
      gstinVerified: 'GSTIN वेरिफाइड',
      verifyGstin: 'GSTIN जांचें',
      docCheckTitle: 'दस्तावेज़ / साइट फ़ोटो जांच',
      photoChecked: 'फ़ोटो जांचा गया',
      notUploaded: 'अपलोड नहीं',
      uploadedPrefix: (name) => `अपलोड: ${name}`,
      uploadIdPrompt: 'ID / गेट पास फ़ोटो अपलोड करें',
      zeroAdvanceNote: 'शून्य एडवांस फीस और स्वीकृत वेतन लॉक-इन सुरक्षा सक्रिय',
    },
    presets: {
      homeownerLabel: 'त्वरित घरेलू मरम्मत प्रीसेट',
      contractorLabel: 'त्वरित टीम और बहु-दिवसीय प्रीसेट',
      homeowner: [
        { id: 'h1', title: 'स्विचबोर्ड मरम्मत', trade: 'Electrician', pay: 850, duration: '1 दिन' },
        { id: 'h2', title: 'नल और पाइप लीकेज ठीक करना', trade: 'Plumber', pay: 800, duration: 'आधा दिन' },
        { id: 'h3', title: 'सीलिंग फैन इंस्टॉलेशन', trade: 'Electrician', pay: 750, duration: '1 दिन' },
        { id: 'h4', title: 'कमरे की दीवार टच-अप', trade: 'Painter', pay: 700, duration: '1 दिन' },
      ],
      contractor: [
        { id: 'c1', title: '3BHK साइट वायरिंग', trade: 'Electrician', pay: 950, duration: '5 दिन', crewSize: 3 },
        { id: 'c2', title: 'कमर्शियल प्लंबिंग टीम', trade: 'Plumber', pay: 900, duration: '4 दिन', crewSize: 3 },
        { id: 'c3', title: 'बाहरी पेंटिंग काम', trade: 'Painter', pay: 800, duration: '6 दिन', crewSize: 4 },
        { id: 'c4', title: 'बाउंड्री वॉल चिनाई', trade: 'Mason', pay: 950, duration: '7 दिन', crewSize: 4 },
      ],
    },
    form: {
      jobTitleLabel: 'काम का शीर्षक',
      jobTitlePlaceholder: 'जैसे: स्विचबोर्ड मरम्मत',
      tradeLabel: 'काम की श्रेणी',
      payPerDayLabel: 'दैनिक वेतन (₹)',
      rateSuffix: (tradeName, range) => `${tradeName} दर: ${range}/दिन`,
      areaLabel: 'इलाका',
      areaPlaceholder: 'कोथरूड',
      cityLabel: 'शहर',
      cityPlaceholder: 'पुणे',
      durationLabel: 'अवधि',
      crewSizeLabel: 'टीम आकार (कामगार)',
      crewOptionLabel: (n, total) => `${n} कामगार (₹${total}/दिन)`,
      reportingTimeLabel: 'रिपोर्टिंग समय',
      homeownerNameLabel: 'घर मालिक का नाम',
      contractorFirmLabel: 'ठेकेदार फर्म',
      phoneLabel: 'फ़ोन नंबर',
      simulateAdvanceFlag: 'एडवांस-फीस फ्लैग परीक्षण करें (कामगार मोड में स्कैम चेतावनी जांचता है)',
      bannedPostingAlert: (name) =>
        `"${name}" अकाउंट वेतन उल्लंघन शिकायत के कारण बैन है। नया काम पोस्ट करना बंद है।`,
      postJobBtn: 'कामगार पूल में लाइव काम पोस्ट करें',
      searchGroundingTitle: 'ताज़ा स्थानीय मज़दूरी दर जांचें (Google सर्च)',
      defaultGroundingQuery: (trade, loc) => `${loc}, भारत में ${trade} की आज की दैनिक मज़दूरी दर`,
    },
    workersPool: {
      title: 'पास के वेरिफाइड कामगार खोजें',
      subtitle: 'काम, रेटिंग और स्किल पासपोर्ट कामों से छांटें — सीधे काम का निमंत्रण भेजें',
      countBadge: (count) => `${count} कामगार`,
      searchPlaceholder: 'नाम, इलाका, कौशल खोजें...',
      allTrades: 'सभी काम',
      allCities: 'सभी शहर',
      minRating: 'न्यूनतम रेटिंग:',
      allRatings: 'सभी',
      passportJobs: 'पासपोर्ट काम:',
      anyJobs: 'कोई भी',
      ratingCol: 'रेटिंग',
      passportJobsCol: 'पासपोर्ट काम',
      dailyRateCol: 'दैनिक दर',
      callBtn: 'कॉल',
      invitedResend: 'आमंत्रित · फिर भेजें',
      sendInviteBtn: 'सीधा काम निमंत्रण भेजें',
    },
    listings: {
      sharedPoolTitle: (count) => `साझा लाइव काम पूल (${count})`,
      sharedPoolSubtitle: 'स्वीकृत वेतन अपने आप लॉक होता है — छेड़छाड़ होने पर कामगार रिपोर्ट कर सकते हैं',
      workerViewBtn: 'कामगार दृश्य',
      crewOf: (n) => `${n} की टीम`,
      advanceFeeFlagged: 'चेतावनी: एडवांस फीस मांगता है',
      assignedLabel: 'नियुक्त:',
      wageLockedText: (pay) => `वेतन ₹${pay}/दिन पर लॉक — घटाया नहीं जा सकता`,
      siteCheckInTitle: 'साइट चेक-इन और उपस्थिति',
      verifiedBadge: '✓ वेरिफाइड',
      pendingCheckIn: 'GPS चेक-इन लंबित',
      reachedAt: (at, meters) => `${at} पर पहुँचे · पिन से ${meters} मी.`,
      confirmOtpBtn: 'उपस्थिति OTP पक्का करें',
      attendanceConfirmed: (otp) => `✓ कामगार उपस्थिति पक्की (OTP ${otp})।`,
      upiIssued: (amount) => `UPI रसीद जारी · ₹${amount}`,
      txnLabel: 'ट्रांज़ैक्शन',
      paidBadge: 'भुगतान पूर्ण',
      markPaidBtn: 'भुगतान दर्ज करें और UPI रसीद बनाएं',
      blockedPayCut: (pay) =>
        `लॉक वेतन को ₹${pay}/दिन करने का प्रयास रोका गया! कामगार अब शिकायत दर्ज कर अकाउंट बैन कर सकता है।`,
      testGuardrailBtn: 'सुरक्षा परीक्षण: लॉक वेतन घटाने का प्रयास (-₹250)',
      hideChatBtn: 'अनुवादित कामगार चैट छुपाएं',
      showChatBtn: (count) => `अनुवादित कामगार चैट (${count})`,
      bannedNotice: 'कामगार की वेतन/सुरक्षा शिकायत के बाद नियोक्ता अकाउंट बैन कर दिया गया।',
    },
    inviteModal: {
      badge: 'सीधा काम निमंत्रण',
      title: (name, code) => `${name} (${code}) को आमंत्रित करें`,
      subtitle: (trade, area, city, rating, jobs) =>
        `${trade} · ${area}, ${city} · ${rating}★ (${jobs} सत्यापित काम)`,
      selectJobLabel: 'लॉक करने और आमंत्रित करने के लिए काम चुनें',
      sendBtn: 'वेरिफाइड काम निमंत्रण भेजें (वेतन लॉक)',
    },
  },
  'kn-IN': {
    summary: {
      verifiedWorkersPool: 'ಪರಿಶೀಲಿಸಿದ ಕಾರ್ಮಿಕರ ಪೂಲ್',
      openMatchesSentInvites: 'ತೆರೆದ ಕೆಲಸಗಳು / ಕಳುಹಿಸಿದ ಆಹ್ವಾನಗಳು',
      acceptedWageLocked: 'ಒಪ್ಪಿಕೊಂಡ ಮತ್ತು ಕೂಲಿ ಲಾಕ್',
      bannedAccounts: 'ಬ್ಯಾನ್ ಖಾತೆಗಳು',
    },
    tabs: {
      postJob: 'ಕೆಲಸ ಪೋಸ್ಟ್',
      workers: 'ಕಾರ್ಮಿಕರು',
      listings: 'ಪಟ್ಟಿಗಳು',
      findWorkersTab: (count) => `ಹತ್ತಿರದ ವೆರಿಫೈಡ್ ಕಾರ್ಮಿಕರನ್ನು ಹುಡುಕಿ (${count})`,
      activeListingsTab: (count) => `ಸಕ್ರಿಯ ಪಟ್ಟಿಗಳು (${count})`,
    },
    banBanner: {
      title: (count) => `ಖಾತೆ ಬ್ಯಾನ್ ಮತ್ತು ಕೂಲಿ ರಕ್ಷಣಾ ಲಾಗ್ (${count})`,
      bannedSuffix: 'ಬ್ಯಾನ್ —',
      photoLabel: 'ಫೋಟೋ:',
    },
    liveVoiceBtn: 'ಲೈವ್ ಧ್ವನಿ ನೇಮಕಾತಿ ಸಹಾಯಕರೊಂದಿಗೆ ಮಾತನಾಡಿ',
    subMode: {
      title: 'ಮಾಲೀಕರ ವಿಭಾಗ',
      homeownerDesc: 'ಒಂದು ದಿನದ ಮನೆ ದುರಸ್ತಿ',
      contractorDesc: 'ಬಹು-ದಿನ / ತಂಡದ ಸೈಟ್ ಕೆಲಸ',
      homeownerTitle: 'ಮನೆ ಮಾಲೀಕ',
      homeownerSub: 'OTP, RWA ಮತ್ತು ID',
      contractorTitle: 'ಗುತ್ತಿಗೆದಾರ',
      contractorSub: 'GST ಮತ್ತು ಸೈಟ್ ದಾಖಲೆ',
    },
    kyc: {
      homeownerTitle: 'ಮನೆ ಮಾಲೀಕರ KYC (OTP + RWA + ಫೋಟೋ)',
      contractorTitle: 'ಗುತ್ತಿಗೆದಾರರ KYC (GSTIN + ಪರವಾನಗಿ ಫೋಟೋ)',
      fullVerified: 'ಪೂರ್ಣ KYC ವೆರಿಫೈಡ್',
      pending: 'KYC ಬಾಕಿ ಇದೆ',
      rwaPlaceholder: 'ಸೊಸೈಟಿ / RWA ಹೆಸರು',
      otpPlaceholder: '4-ಅಂಕಿಯ ಆಧಾರ್ OTP',
      otpVerified: 'OTP ವೆರಿಫೈಡ್',
      verifyOtp: 'OTP ಪರಿಶೀಲಿಸಿ',
      gstinPlaceholder: 'GSTIN ಸಂಖ್ಯೆ',
      gstinVerified: 'GSTIN ವೆರಿಫೈಡ್',
      verifyGstin: 'GSTIN ಪರಿಶೀಲಿಸಿ',
      docCheckTitle: 'ದಾಖಲೆ / ಸೈಟ್ ಫೋಟೋ ಪರಿಶೀಲನೆ',
      photoChecked: 'ಫೋಟೋ ಪರಿಶೀಲಿಸಲಾಗಿದೆ',
      notUploaded: 'ಅಪ್‌ಲೋಡ್ ಆಗಿಲ್ಲ',
      uploadedPrefix: (name) => `ಅಪ್‌ಲೋಡ್: ${name}`,
      uploadIdPrompt: 'ID / ಗೇಟ್ ಪಾಸ್ ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ',
      zeroAdvanceNote: 'ಶೂನ್ಯ ಮುಂಗಡ ಶುಲ್ಕ ಮತ್ತು ಕೂಲಿ ಲಾಕ್-ಇನ್ ರಕ್ಷಣೆ ಸಕ್ರಿಯವಾಗಿದೆ',
    },
    presets: {
      homeownerLabel: 'ತ್ವರಿತ ಮನೆ ದುರಸ್ತಿ ಪೂರ್ವನಿಗದಿಗಳು',
      contractorLabel: 'ತ್ವರಿತ ತಂಡ ಮತ್ತು ಬಹು-ದಿನದ ಪೂರ್ವನಿಗದಿಗಳು',
      homeowner: [
        { id: 'h1', title: 'ಸ್ವಿಚ್‌ಬೋರ್ಡ್ ದುರಸ್ತಿ', trade: 'Electrician', pay: 850, duration: '1 ದಿನ' },
        { id: 'h2', title: 'ಟ್ಯಾಪ್ ಮತ್ತು ಪೈಪ್ ಸೋರಿಕೆ ದುರಸ್ತಿ', trade: 'Plumber', pay: 800, duration: 'ಅರ್ಧ ದಿನ' },
        { id: 'h3', title: 'ಸೀಲಿಂಗ್ ಫ್ಯಾನ್ ಅಳವಡಿಕೆ', trade: 'Electrician', pay: 750, duration: '1 ದಿನ' },
        { id: 'h4', title: 'ಕೋಣೆಯ ಗೋಡೆ ಟಚ್-ಅಪ್', trade: 'Painter', pay: 700, duration: '1 ದಿನ' },
      ],
      contractor: [
        { id: 'c1', title: '3BHK ಸೈಟ್ ವೈರಿಂಗ್', trade: 'Electrician', pay: 950, duration: '5 ದಿನಗಳು', crewSize: 3 },
        { id: 'c2', title: 'ವಾಣಿಜ್ಯ ಪ್ಲಂಬಿಂಗ್ ತಂಡ', trade: 'Plumber', pay: 900, duration: '4 ದಿನಗಳು', crewSize: 3 },
        { id: 'c3', title: 'ಹೊರಗೋಡೆ ಬಣ್ಣ ಬಳಿಯುವಿಕೆ', trade: 'Painter', pay: 800, duration: '6 ದಿನಗಳು', crewSize: 4 },
        { id: 'c4', title: 'ಕಾಂಪೌಂಡ್ ಗೋಡೆ ಮೇಸನ್ರಿ', trade: 'Mason', pay: 950, duration: '7 ದಿನಗಳು', crewSize: 4 },
      ],
    },
    form: {
      jobTitleLabel: 'ಕೆಲಸದ ಶೀರ್ಷಿಕೆ',
      jobTitlePlaceholder: 'ಉದಾ: ಸ್ವಿಚ್‌ಬೋರ್ಡ್ ದುರಸ್ತಿ',
      tradeLabel: 'ಕೆಲಸದ ವಿಧ',
      payPerDayLabel: 'ದಿನಗೂಲಿ (₹)',
      rateSuffix: (tradeName, range) => `${tradeName} ದರ: ${range}/ದಿನ`,
      areaLabel: 'ಪ್ರದೇಶ',
      areaPlaceholder: 'ಕೊಥ್ರುಡ್',
      cityLabel: 'ನಗರ',
      cityPlaceholder: 'ಪುಣೆ',
      durationLabel: 'ಅವಧಿ',
      crewSizeLabel: 'ತಂಡದ ಗಾತ್ರ (ಕಾರ್ಮಿಕರು)',
      crewOptionLabel: (n, total) => `${n} ಕಾರ್ಮಿಕರು (₹${total}/ದಿನ)`,
      reportingTimeLabel: 'ಹಾಜರಾಗುವ ಸಮಯ',
      homeownerNameLabel: 'ಮನೆ ಮಾಲೀಕರ ಹೆಸರು',
      contractorFirmLabel: 'ಗುತ್ತಿಗೆದಾರ ಸಂಸ್ಥೆ',
      phoneLabel: 'ಫೋನ್ ಸಂಖ್ಯೆ',
      simulateAdvanceFlag: 'ಮುಂಗಡ ಶುಲ್ಕ ಫ್ಲ್ಯಾಗ್ ಪರೀಕ್ಷಿಸಿ (ಕಾರ್ಮಿಕ ಮೋಡ್‌ನಲ್ಲಿ ವಂಚನೆ ಎಚ್ಚರಿಕೆ ಪರೀಕ್ಷಿಸುತ್ತದೆ)',
      bannedPostingAlert: (name) =>
        `ಕೂಲಿ ಉಲ್ಲಂಘನೆ ದೂರಿನಿಂದಾಗಿ "${name}" ಖಾತೆ ಬ್ಯಾನ್ ಆಗಿದೆ. ಪೋಸ್ಟ್ ಮಾಡುವುದು ನಿರ್ಬಂಧಿಸಲಾಗಿದೆ.`,
      postJobBtn: 'ಕಾರ್ಮಿಕರ ಪೂಲ್‌ಗೆ ಲೈವ್ ಕೆಲಸ ಪೋಸ್ಟ್ ಮಾಡಿ',
      searchGroundingTitle: 'ಲೈವ್ ಸ್ಥಳೀಯ ಕೂಲಿ ದರ ಪರಿಶೀಲಿಸಿ (Google ಹುಡುಕಾಟ)',
      defaultGroundingQuery: (trade, loc) => `${loc}, ಭಾರತದಲ್ಲಿ ${trade} ಇಂದಿನ ದಿನಗೂಲಿ ದರ`,
    },
    workersPool: {
      title: 'ಹತ್ತಿರದ ವೆರಿಫೈಡ್ ಕಾರ್ಮಿಕರನ್ನು ಹುಡುಕಿ',
      subtitle: 'ಕೆಲಸ, ರೇಟಿಂಗ್ ಮತ್ತು ಸ್ಕಿಲ್ ಪಾಸ್‌ಪೋರ್ಟ್ ಆಧರಿಸಿ ಫಿಲ್ಟರ್ ಮಾಡಿ — ನೇರ ಆಹ್ವಾನ ಕಳುಹಿಸಿ',
      countBadge: (count) => `${count} ಕಾರ್ಮಿಕರು`,
      searchPlaceholder: 'ಹೆಸರು, ಪ್ರದೇಶ, ಕೌಶಲ್ಯ ಹುಡುಕಿ...',
      allTrades: 'ಎಲ್ಲಾ ಕೆಲಸಗಳು',
      allCities: 'ಎಲ್ಲಾ ನಗರಗಳು',
      minRating: 'ಕನಿಷ್ಠ ರೇಟಿಂಗ್:',
      allRatings: 'ಎಲ್ಲಾ',
      passportJobs: 'ಪಾಸ್‌ಪೋರ್ಟ್ ಕೆಲಸಗಳು:',
      anyJobs: 'ಯಾವುದಾದರೂ',
      ratingCol: 'ರೇಟಿಂಗ್',
      passportJobsCol: 'ಪಾಸ್‌ಪೋರ್ಟ್ ಕೆಲಸ',
      dailyRateCol: 'ದಿನದ ದರ',
      callBtn: 'ಕರೆ',
      invitedResend: 'ಆಹ್ವಾನಿಸಲಾಗಿದೆ · ಮತ್ತೆ ಕಳುಹಿಸಿ',
      sendInviteBtn: 'ನೇರ ಕೆಲಸದ ಆಹ್ವಾನ ಕಳುಹಿಸಿ',
    },
    listings: {
      sharedPoolTitle: (count) => `ಹಂಚಿಕೊಂಡ ಲೈವ್ ಕೆಲಸದ ಪೂಲ್ (${count})`,
      sharedPoolSubtitle: 'ಒಪ್ಪಿಕೊಂಡ ಕೂಲಿ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಲಾಕ್ ಆಗುತ್ತದೆ — ಬದಲಾವಣೆಯಾದರೆ ಕಾರ್ಮಿಕರು ದೂರು ನೀಡಬಹುದು',
      workerViewBtn: 'ಕಾರ್ಮಿಕರ ನೋಟ',
      crewOf: (n) => `${n} ಜನರ ತಂಡ`,
      advanceFeeFlagged: 'ಎಚ್ಚರಿಕೆ: ಮುಂಗಡ ಶುಲ್ಕ ಕೇಳುತ್ತದೆ',
      assignedLabel: 'ನಿಯೋಜಿತ:',
      wageLockedText: (pay) => `ಕೂಲಿ ₹${pay}/ದಿನಕ್ಕೆ ಲಾಕ್ ಆಗಿದೆ — ಕಡಿಮೆ ಮಾಡಲು ಸಾಧ್ಯವಿಲ್ಲ`,
      siteCheckInTitle: 'ಸೈಟ್ ಚೆಕ್-ಇನ್ ಮತ್ತು ಹಾಜರಾತಿ',
      verifiedBadge: '✓ ವೆರಿಫೈಡ್',
      pendingCheckIn: 'GPS ಚೆಕ್-ಇನ್ ಬಾಕಿ ಇದೆ',
      reachedAt: (at, meters) => `${at} ಕ್ಕೆ ತಲುಪಿದ್ದಾರೆ · ಪಿನ್‌ನಿಂದ ${meters} ಮೀ`,
      confirmOtpBtn: 'ಹಾಜರಾತಿ OTP ದೃಢಪಡಿಸಿ',
      attendanceConfirmed: (otp) => `✓ ಕಾರ್ಮಿಕರ ಹಾಜರಾತಿ ದೃಢಪಟ್ಟಿದೆ (OTP ${otp}).`,
      upiIssued: (amount) => `UPI ರಸೀದಿ ನೀಡಲಾಗಿದೆ · ₹${amount}`,
      txnLabel: 'ವ್ಯವಹಾರ',
      paidBadge: 'ಪಾವತಿಸಲಾಗಿದೆ',
      markPaidBtn: 'ಪಾವತಿಸಿದಂತೆ ಗುರುತಿಸಿ ಮತ್ತು UPI ರಸೀದಿ ರಚಿಸಿ',
      blockedPayCut: (pay) =>
        `ಲಾಕ್ ಕೂಲಿಯನ್ನು ₹${pay}/ದಿನಕ್ಕೆ ಕಡಿಮೆ ಮಾಡುವ ಪ್ರಯತ್ನ ತಡೆಯಲಾಗಿದೆ! ಕಾರ್ಮಿಕರು ಈಗ ದೂರು ನೀಡಿ ಖಾತೆ ಬ್ಯಾನ್ ಮಾಡಬಹುದು.`,
      testGuardrailBtn: 'ರಕ್ಷಣೆ ಪರೀಕ್ಷೆ: ಲಾಕ್ ಕೂಲಿ ಕಡಿಮೆ ಮಾಡಲು ಪ್ರಯತ್ನಿಸಿ (-₹250)',
      hideChatBtn: 'ಅನುವಾದಿತ ಕಾರ್ಮಿಕ ಚಾಟ್ ಮರೆಮಾಡಿ',
      showChatBtn: (count) => `ಅನುವಾದಿತ ಕಾರ್ಮಿಕ ಚಾಟ್ (${count})`,
      bannedNotice: 'ಕಾರ್ಮಿಕರ ಕೂಲಿ/ಸುರಕ್ಷತೆ ದೂರಿನ ನಂತರ ಮಾಲೀಕರ ಖಾತೆ ಬ್ಯಾನ್ ಆಗಿದೆ.',
    },
    inviteModal: {
      badge: 'ನೇರ ಕೆಲಸದ ಆಹ್ವಾನ',
      title: (name, code) => `${name} (${code}) ಅವರನ್ನು ಆಹ್ವಾನಿಸಿ`,
      subtitle: (trade, area, city, rating, jobs) =>
        `${trade} · ${area}, ${city} · ${rating}★ (${jobs} ವೆರಿಫೈಡ್ ಕೆಲಸಗಳು)`,
      selectJobLabel: 'ಲಾಕ್ ಮಾಡಿ ಆಹ್ವಾನಿಸಲು ಕೆಲಸವನ್ನು ಆಯ್ಕೆಮಾಡಿ',
      sendBtn: 'ವೆರಿಫೈಡ್ ಕೆಲಸದ ಆಹ್ವಾನ ಕಳುಹಿಸಿ (ಕೂಲಿ ಲಾಕ್)',
    },
  },
  'ta-IN': {
    summary: {
      verifiedWorkersPool: 'சரிபார்க்கப்பட்ட தொழிலாளர் தொகுப்பு',
      openMatchesSentInvites: 'திறந்த வேலைகள் / அனுப்பிய அழைப்புகள்',
      acceptedWageLocked: 'ஏற்கப்பட்டது & சம்பளம் லாக்',
      bannedAccounts: 'தடை செய்யப்பட்ட கணக்குகள்',
    },
    tabs: {
      postJob: 'வேலை இடு',
      workers: 'தொழிலாளர்கள்',
      listings: 'பட்டியல்கள்',
      findWorkersTab: (count) => `அருகிலுள்ள சரிபார்க்கப்பட்ட தொழிலாளர்களைத் தேடு (${count})`,
      activeListingsTab: (count) => `செயலில் உள்ள பட்டியல்கள் (${count})`,
    },
    banBanner: {
      title: (count) => `கணக்கு தடை & சம்பளப் பாதுகாப்புப் பதிவு (${count})`,
      bannedSuffix: 'தடை —',
      photoLabel: 'புகைப்படம்:',
    },
    liveVoiceBtn: 'நேரலை குரல் ஆள் எடுப்பு உதவியாளருடன் பேசுங்கள்',
    subMode: {
      title: 'முதலாளி வகை',
      homeownerDesc: 'ஒரு நாள் வீட்டு பழுது',
      contractorDesc: 'பல நாட்கள் / குழு தள வேலை',
      homeownerTitle: 'வீட்டு உரிமையாளர்',
      homeownerSub: 'OTP, RWA & ID',
      contractorTitle: 'ஒப்பந்ததாரர்',
      contractorSub: 'GST & தள ஆவணம்',
    },
    kyc: {
      homeownerTitle: 'வீட்டு உரிமையாளர் KYC (OTP + RWA + புகைப்படம்)',
      contractorTitle: 'ஒப்பந்ததாரர் KYC (GSTIN + உரிமப் புகைப்படம்)',
      fullVerified: 'முழு KYC சரிபார்க்கப்பட்டது',
      pending: 'KYC நிலுவையில்',
      rwaPlaceholder: 'சங்கம் / RWA பெயர்',
      otpPlaceholder: '4-இலக்க ஆதார் OTP',
      otpVerified: 'OTP சரிபார்க்கப்பட்டது',
      verifyOtp: 'OTP சரிபார்',
      gstinPlaceholder: 'GSTIN எண்',
      gstinVerified: 'GSTIN சரிபார்க்கப்பட்டது',
      verifyGstin: 'GSTIN சரிபார்',
      docCheckTitle: 'ஆவணம் / தள புகைப்பட சரிபார்ப்பு',
      photoChecked: 'புகைப்படம் சரிபார்க்கப்பட்டது',
      notUploaded: 'பதிவேற்றப்படவில்லை',
      uploadedPrefix: (name) => `பதிவேற்றம்: ${name}`,
      uploadIdPrompt: 'ID / கேட் பாஸ் புகைப்படம் பதிவேற்று',
      zeroAdvanceNote: 'முன்பணம் இல்லா & சம்பள லாக்-இன் பாதுகாப்பு செயலில் உள்ளது',
    },
    presets: {
      homeownerLabel: 'விரைவு வீட்டு பழுது முன்னமைவுகள்',
      contractorLabel: 'விரைவு குழு & பல நாள் முன்னமைவுகள்',
      homeowner: [
        { id: 'h1', title: 'சுவிட்ச்போர்டு பழுது', trade: 'Electrician', pay: 850, duration: '1 நாள்' },
        { id: 'h2', title: 'குழாய் கசிவு பழுது', trade: 'Plumber', pay: 800, duration: 'அரை நாள்' },
        { id: 'h3', title: 'சீலிங் ஃபேன் பொருத்துதல்', trade: 'Electrician', pay: 750, duration: '1 நாள்' },
        { id: 'h4', title: 'அறை சுவர் டச்-அப்', trade: 'Painter', pay: 700, duration: '1 நாள்' },
      ],
      contractor: [
        { id: 'c1', title: '3BHK தள வயரிங்', trade: 'Electrician', pay: 950, duration: '5 நாட்கள்', crewSize: 3 },
        { id: 'c2', title: 'வணிக பிளம்பிங் குழு', trade: 'Plumber', pay: 900, duration: '4 நாட்கள்', crewSize: 3 },
        { id: 'c3', title: 'வெளிப்புற பெயிண்டிங்', trade: 'Painter', pay: 800, duration: '6 நாட்கள்', crewSize: 4 },
        { id: 'c4', title: 'சுற்றுச்சுவர் கொத்தனார் வேலை', trade: 'Mason', pay: 950, duration: '7 நாட்கள்', crewSize: 4 },
      ],
    },
    form: {
      jobTitleLabel: 'வேலை தலைப்பு',
      jobTitlePlaceholder: 'எ.கா: சுவிட்ச்போர்டு பழுது',
      tradeLabel: 'தொழில்',
      payPerDayLabel: 'நாள் சம்பளம் (₹)',
      rateSuffix: (tradeName, range) => `${tradeName} விகிதம்: ${range}/நாள்`,
      areaLabel: 'பகுதி',
      areaPlaceholder: 'கோத்ரூட்',
      cityLabel: 'நகரம்',
      cityPlaceholder: 'புனே',
      durationLabel: 'கால அளவு',
      crewSizeLabel: 'குழு அளவு (தொழிலாளர்கள்)',
      crewOptionLabel: (n, total) => `${n} தொழிலாளர்கள் (₹${total}/நாள்)`,
      reportingTimeLabel: 'வரும் நேரம்',
      homeownerNameLabel: 'வீட்டு உரிமையாளர் பெயர்',
      contractorFirmLabel: 'ஒப்பந்ததாரர் நிறுவனம்',
      phoneLabel: 'தொலைபேசி எண்',
      simulateAdvanceFlag: 'முன்பண எச்சரிக்கையைச் சோதி (தொழிலாளி முறையில் மோசடி எச்சரிக்கையைச் சோதிக்கும்)',
      bannedPostingAlert: (name) =>
        `சம்பள மீறல் புகாரால் "${name}" கணக்கு தடை செய்யப்பட்டுள்ளது. வேலை பதிவிட முடியாது.`,
      postJobBtn: 'தொழிலாளர் தொகுப்பில் நேரலை வேலை பதிவிடு',
      searchGroundingTitle: 'நேரலை உள்ளூர் கூலி விகிதம் சரிபார் (Google தேடல்)',
      defaultGroundingQuery: (trade, loc) => `${loc}, இந்தியாவில் ${trade} இன்றைய தினசரி கூலி`,
    },
    workersPool: {
      title: 'அருகிலுள்ள சரிபார்க்கப்பட்ட தொழிலாளர்களைத் தேடு',
      subtitle: 'தொழில், மதிப்பீடு & திறன் பாஸ்போர்ட் அடிப்படையில் வடிகட்டி நேரடி அழைப்பு அனுப்பவும்',
      countBadge: (count) => `${count} தொழிலாளர்கள்`,
      searchPlaceholder: 'பெயர், பகுதி, திறன் தேடு...',
      allTrades: 'அனைத்து தொழில்கள்',
      allCities: 'அனைத்து நகரங்கள்',
      minRating: 'குறைந்தபட்ச மதிப்பீடு:',
      allRatings: 'அனைத்தும்',
      passportJobs: 'பாஸ்போர்ட் வேலைகள்:',
      anyJobs: 'எதுவும்',
      ratingCol: 'மதிப்பீடு',
      passportJobsCol: 'பாஸ்போர்ட் வேலை',
      dailyRateCol: 'நாள் கட்டணம்',
      callBtn: 'அழை',
      invitedResend: 'அழைக்கப்பட்டது · மீண்டும் அனுப்பு',
      sendInviteBtn: 'நேரடி வேலை அழைப்பு அனுப்பு',
    },
    listings: {
      sharedPoolTitle: (count) => `பகிரப்பட்ட நேரலை வேலை தொகுப்பு (${count})`,
      sharedPoolSubtitle: 'ஏற்கப்பட்ட சம்பளம் தானாக லாக் ஆகும் — மாற்றினால் தொழிலாளர்கள் புகார் செய்யலாம்',
      workerViewBtn: 'தொழிலாளி பார்வை',
      crewOf: (n) => `${n} பேர் குழு`,
      advanceFeeFlagged: 'எச்சரிக்கை: முன்பணம் கேட்கிறது',
      assignedLabel: 'நியமிக்கப்பட்டது:',
      wageLockedText: (pay) => `சம்பளம் ₹${pay}/நாள் லாக் — குறைக்க முடியாது`,
      siteCheckInTitle: 'தள வருகை & பதிவு',
      verifiedBadge: '✓ சரிபார்க்கப்பட்டது',
      pendingCheckIn: 'GPS வருகை நிலுவையில்',
      reachedAt: (at, meters) => `${at} வந்தடைந்தார் · பின் இருந்து ${meters}மீ`,
      confirmOtpBtn: 'வருகை OTP உறுதி செய்',
      attendanceConfirmed: (otp) => `✓ தொழிலாளி வருகை உறுதிசெய்யப்பட்டது (OTP ${otp}).`,
      upiIssued: (amount) => `UPI ரசீது வழங்கப்பட்டது · ₹${amount}`,
      txnLabel: 'பரிவர்த்தனை',
      paidBadge: 'செலுத்தப்பட்டது',
      markPaidBtn: 'செலுத்தப்பட்டதாகக் குறித்து UPI ரசீது உருவாக்கு',
      blockedPayCut: (pay) =>
        `லாக் சம்பளத்தை ₹${pay}/நாளாகக் குறைக்கும் முயற்சி தடுக்கப்பட்டது! தொழிலாளி புகார் அளித்து கணக்கைத் தடை செய்யலாம்.`,
      testGuardrailBtn: 'பாதுகாப்பு சோதனை: லாக் சம்பளத்தைக் குறைக்க முயல் (-₹250)',
      hideChatBtn: 'மொழிபெயர்ப்பு தொழிலாளி அரட்டையை மறை',
      showChatBtn: (count) => `மொழிபெயர்ப்பு தொழிலாளி அரட்டை (${count})`,
      bannedNotice: 'தொழிலாளி சம்பள/பாதுகாப்பு புகாரைத் தொடர்ந்து முதலாளி கணக்கு தடை செய்யப்பட்டது.',
    },
    inviteModal: {
      badge: 'நேரடி வேலை அழைப்பு',
      title: (name, code) => `${name} (${code}) ஐ அழைக்கவும்`,
      subtitle: (trade, area, city, rating, jobs) =>
        `${trade} · ${area}, ${city} · ${rating}★ (${jobs} சரிபார்க்கப்பட்ட வேலைகள்)`,
      selectJobLabel: 'லாக் செய்து அழைக்க வேலையைத் தேர்ந்தெடுக்கவும்',
      sendBtn: 'சரிபார்க்கப்பட்ட வேலை அழைப்பு அனுப்பு (சம்பளம் லாக்)',
    },
  },
  'te-IN': {
    summary: {
      verifiedWorkersPool: 'వెరిఫైడ్ కార్మికుల పూల్',
      openMatchesSentInvites: 'ఓపెన్ పనులు / పంపిన ఆహ్వానాలు',
      acceptedWageLocked: 'అంగీకరించిన & వేతనం లాక్',
      bannedAccounts: 'బ్యాన్ అయిన ఖాతాలు',
    },
    tabs: {
      postJob: 'పని పోస్ట్',
      workers: 'కార్మికులు',
      listings: 'జాబితాలు',
      findWorkersTab: (count) => `సమీప వెరిఫైడ్ కార్మికులను వెతకండి (${count})`,
      activeListingsTab: (count) => `యాక్టివ్ జాబితాలు (${count})`,
    },
    banBanner: {
      title: (count) => `ఖాతా బ్యాన్ & వేతన రక్షణ లాగ్ (${count})`,
      bannedSuffix: 'బ్యాన్ —',
      photoLabel: 'ఫోటో:',
    },
    liveVoiceBtn: 'లైవ్ వాయిస్ నియామక అసిస్టెంట్‌తో మాట్లాడండి',
    subMode: {
      title: 'యజమాని విభాగం',
      homeownerDesc: 'ఒక రోజు ఇంటి మరమ్మత్తు',
      contractorDesc: 'బహుళ-రోజులు / టీమ్ సైట్ పని',
      homeownerTitle: 'ఇంటి యజమాని',
      homeownerSub: 'OTP, RWA & ID',
      contractorTitle: 'కాంట్రాక్టర్',
      contractorSub: 'GST & సైట్ డాక్యుమెంట్',
    },
    kyc: {
      homeownerTitle: 'ఇంటి యజమాని KYC (OTP + RWA + ఫోటో)',
      contractorTitle: 'కాంట్రాక్టర్ KYC (GSTIN + లైసెన్స్ ఫోటో)',
      fullVerified: 'పూర్తి KYC వెరిఫైడ్',
      pending: 'KYC పెండింగ్',
      rwaPlaceholder: 'సొసైటీ / RWA పేరు',
      otpPlaceholder: '4-అంకెల ఆధార్ OTP',
      otpVerified: 'OTP వెరిఫైడ్',
      verifyOtp: 'OTP వెరిఫై చేయి',
      gstinPlaceholder: 'GSTIN నంబర్',
      gstinVerified: 'GSTIN వెరిఫైడ్',
      verifyGstin: 'GSTIN వెరిఫై చేయి',
      docCheckTitle: 'డాక్యుమెంట్ / సైట్ ఫోటో తనిఖీ',
      photoChecked: 'ఫోటో తనిఖీ అయింది',
      notUploaded: 'అప్‌లోడ్ కాలేదు',
      uploadedPrefix: (name) => `అప్‌లోడ్: ${name}`,
      uploadIdPrompt: 'ID / గేట్ పాస్ ఫోటో అప్‌లోడ్ చేయండి',
      zeroAdvanceNote: 'జీరో అడ్వాన్స్ ఫీజు & ఆమోదించిన వేతన లాక్-ఇన్ రక్షణ సక్రియం',
    },
    presets: {
      homeownerLabel: 'త్వరిత ఇంటి మరమ్మత్తు ప్రీసెట్‌లు',
      contractorLabel: 'త్వరిత టీమ్ & బహుళ-రోజుల ప్రీసెట్‌లు',
      homeowner: [
        { id: 'h1', title: 'స్విచ్‌బోర్డ్ మరమ్మత్తు', trade: 'Electrician', pay: 850, duration: '1 రోజు' },
        { id: 'h2', title: 'ట్యాప్ & పైప్ లీక్ ఫిక్స్', trade: 'Plumber', pay: 800, duration: 'అర రోజు' },
        { id: 'h3', title: 'సీలింగ్ ఫ్యాన్ అమరిక', trade: 'Electrician', pay: 750, duration: '1 రోజు' },
        { id: 'h4', title: 'గది గోడ టచ్-అప్', trade: 'Painter', pay: 700, duration: '1 రోజు' },
      ],
      contractor: [
        { id: 'c1', title: '3BHK సైట్ వైరింగ్', trade: 'Electrician', pay: 950, duration: '5 రోజులు', crewSize: 3 },
        { id: 'c2', title: 'కమర్షియల్ ప్లంబింగ్ టీమ్', trade: 'Plumber', pay: 900, duration: '4 రోజులు', crewSize: 3 },
        { id: 'c3', title: 'ఎక్స్‌టీరియర్ రీపెయింటింగ్', trade: 'Painter', pay: 800, duration: '6 రోజులు', crewSize: 4 },
        { id: 'c4', title: 'బౌండరీ వాల్ మేసన్రీ', trade: 'Mason', pay: 950, duration: '7 రోజులు', crewSize: 4 },
      ],
    },
    form: {
      jobTitleLabel: 'పని శీర్షిక',
      jobTitlePlaceholder: 'ఉదా: స్విచ్‌బోర్డ్ మరమ్మత్తు',
      tradeLabel: 'పని రకం',
      payPerDayLabel: 'రోజువారీ వేతనం (₹)',
      rateSuffix: (tradeName, range) => `${tradeName} రేటు: ${range}/రోజు`,
      areaLabel: 'ప్రాంతం',
      areaPlaceholder: 'కోత్రుడ్',
      cityLabel: 'నగరం',
      cityPlaceholder: 'పుణె',
      durationLabel: 'వ్యవధి',
      crewSizeLabel: 'టీమ్ పరిమాణం (కార్మికులు)',
      crewOptionLabel: (n, total) => `${n} కార్మికులు (₹${total}/రోజు)`,
      reportingTimeLabel: 'రిపోర్టింగ్ సమయం',
      homeownerNameLabel: 'ఇంటి యజమాని పేరు',
      contractorFirmLabel: 'కాంట్రాక్టర్ సంస్థ',
      phoneLabel: 'ఫోన్ నంబర్',
      simulateAdvanceFlag: 'అడ్వాన్స్-ఫీజు ఫ్లాగ్ పరీక్షించండి (కార్మిక మోడ్‌లో మోసం హెచ్చరికను పరీక్షిస్తుంది)',
      bannedPostingAlert: (name) =>
        `వేతన ఉల్లంఘన ఫిర్యాదు కారణంగా "${name}" ఖాతా బ్యాన్ చేయబడింది. పోస్ట్ చేయడం బ్లాక్ చేయబడింది.`,
      postJobBtn: 'కార్మిక పూల్‌లో లైవ్ పని పోస్ట్ చేయండి',
      searchGroundingTitle: 'లైవ్ స్థానిక వేతన రేటు తనిఖీ చేయండి (Google శోధన)',
      defaultGroundingQuery: (trade, loc) => `${loc}, భారతదేశంలో ${trade} ప్రస్తుత రోజువారీ వేతనం`,
    },
    workersPool: {
      title: 'సమీప వెరిఫైడ్ కార్మికులను వెతకండి',
      subtitle: 'పని, రేటింగ్ & స్కిల్ పాస్‌పోర్ట్ ఆధారంగా ఫిల్టర్ చేసి డైరెక్ట్ ఆహ్వానం పంపండి',
      countBadge: (count) => `${count} మంది కార్మికులు`,
      searchPlaceholder: 'పేరు, ప్రాంతం, నైపుణ్యం వెతకండి...',
      allTrades: 'అన్ని పనులు',
      allCities: 'అన్ని నగరాలు',
      minRating: 'కనీస రేటింగ్:',
      allRatings: 'అన్నీ',
      passportJobs: 'పాస్‌పోర్ట్ పనులు:',
      anyJobs: 'ఏదైనా',
      ratingCol: 'రేటింగ్',
      passportJobsCol: 'పాస్‌పోర్ట్ పనులు',
      dailyRateCol: 'రోజువారీ రేటు',
      callBtn: 'కాల్',
      invitedResend: 'ఆహ్వానించబడింది · మళ్ళీ పంపండి',
      sendInviteBtn: 'డైరెక్ట్ పని ఆహ్వానం పంపండి',
    },
    listings: {
      sharedPoolTitle: (count) => `షేర్డ్ లైవ్ పని పూల్ (${count})`,
      sharedPoolSubtitle: 'అంగీకరించిన వేతనాలు ఆటోమేటిక్‌గా లాక్ అవుతాయి — మార్చితే కార్మికులు రిపోర్ట్ చేయగలరు',
      workerViewBtn: 'కార్మిక వీక్షణ',
      crewOf: (n) => `${n} మంది టీమ్`,
      advanceFeeFlagged: 'హెచ్చరిక: అడ్వాన్స్ ఫీజు అడుగుతుంది',
      assignedLabel: 'నియమించబడినవారు:',
      wageLockedText: (pay) => `వేతనం ₹${pay}/రోజుకు లాక్ అయింది — తగ్గించలేరు`,
      siteCheckInTitle: 'సైట్ చెక్-ఇన్ & హాజరు',
      verifiedBadge: '✓ వెరిఫైడ్',
      pendingCheckIn: 'GPS చెక్-ఇన్ పెండింగ్',
      reachedAt: (at, meters) => `${at} కు చేరుకున్నారు · పిన్ నుండి ${meters}మీ`,
      confirmOtpBtn: 'హాజరు OTP నిర్ధారించండి',
      attendanceConfirmed: (otp) => `✓ కార్మికుని హాజరు నిర్ధారించబడింది (OTP ${otp}).`,
      upiIssued: (amount) => `UPI రసీదు జారీ చేయబడింది · ₹${amount}`,
      txnLabel: 'లావాదేవీ',
      paidBadge: 'చెల్లించబడింది',
      markPaidBtn: 'చెల్లించినట్లు గుర్తించి UPI రసీదు రూపొందించండి',
      blockedPayCut: (pay) =>
        `లాక్ వేతనాన్ని ₹${pay}/రోజుకు తగ్గించే ప్రయత్నం నిరోధించబడింది! కార్మికుడు ఇప్పుడు ఫిర్యాదు చేసి ఖాతాను బ్యాన్ చేయవచ్చు.`,
      testGuardrailBtn: 'రక్షణ పరీక్ష: లాక్ వేతనం తగ్గించే ప్రయత్నం (-₹250)',
      hideChatBtn: 'అనువాద కార్మిక చాట్ దాచండి',
      showChatBtn: (count) => `అనువాద కార్మిక చాట్ (${count})`,
      bannedNotice: 'కార్మికుని వేతన/భద్రతా ఫిర్యాదు తర్వాత యజమాని ఖాతా బ్యాన్ చేయబడింది.',
    },
    inviteModal: {
      badge: 'డైరెక్ట్ పని ఆహ్వానం',
      title: (name, code) => `${name} (${code}) ను ఆహ్వానించండి`,
      subtitle: (trade, area, city, rating, jobs) =>
        `${trade} · ${area}, ${city} · ${rating}★ (${jobs} వెరిఫైడ్ పనులు)`,
      selectJobLabel: 'లాక్ చేసి ఆహ్వానించడానికి పనిని ఎంచుకోండి',
      sendBtn: 'వెరిఫైడ్ పని ఆహ్వానం పంపండి (వేతనం లాక్)',
    },
  },
  'mr-IN': {
    summary: {
      verifiedWorkersPool: 'व्हेरिफाइड कामगार पूल',
      openMatchesSentInvites: 'खुली कामे / पाठवलेली निमंत्रणे',
      acceptedWageLocked: 'स्वीकारलेले आणि मजुरी लॉक',
      bannedAccounts: 'बॅन खाती',
    },
    tabs: {
      postJob: 'काम पोस्ट करा',
      workers: 'कामगार',
      listings: 'याद्या',
      findWorkersTab: (count) => `जवळचे व्हेरिफाइड कामगार शोधा (${count})`,
      activeListingsTab: (count) => `सक्रिय याद्या (${count})`,
    },
    banBanner: {
      title: (count) => `खाते बॅन आणि मजुरी सुरक्षा नोंद (${count})`,
      bannedSuffix: 'बॅन —',
      photoLabel: 'फोटो:',
    },
    liveVoiceBtn: 'लाइव्ह व्हॉइस भरती सहाय्यकाशी बोला',
    subMode: {
      title: 'मालक उप-मोड',
      homeownerDesc: 'एक दिवसाची घरगुती दुरुस्ती',
      contractorDesc: 'बहु-दिवसीय / टीम साइट काम',
      homeownerTitle: 'घरमालक',
      homeownerSub: 'OTP, RWA आणि ID',
      contractorTitle: 'कंत्राटदार',
      contractorSub: 'GST आणि साइट दस्तऐवज',
    },
    kyc: {
      homeownerTitle: 'घरमालक KYC (OTP + RWA + फोटो)',
      contractorTitle: 'कंत्राटदार KYC (GSTIN + परवाना फोटो)',
      fullVerified: 'पूर्ण KYC व्हेरिफाइड',
      pending: 'KYC प्रलंबित',
      rwaPlaceholder: 'सोसायटी / RWA नाव',
      otpPlaceholder: '4-अंकी आधार OTP',
      otpVerified: 'OTP व्हेरिफाइड',
      verifyOtp: 'OTP तपासा',
      gstinPlaceholder: 'GSTIN क्रमांक',
      gstinVerified: 'GSTIN व्हेरिफाइड',
      verifyGstin: 'GSTIN तपासा',
      docCheckTitle: 'दस्तऐवज / साइट फोटो तपासणी',
      photoChecked: 'फोटो तपासला',
      notUploaded: 'अपलोड नाही',
      uploadedPrefix: (name) => `अपलोड: ${name}`,
      uploadIdPrompt: 'ID / गेट पास फोटो अपलोड करा',
      zeroAdvanceNote: 'शून्य अ‍ॅडव्हान्स फी आणि स्वीकृत मजुरी लॉक-इन सुरक्षा सक्रिय',
    },
    presets: {
      homeownerLabel: 'त्वरित घर दुरुस्ती प्रीसेट्स',
      contractorLabel: 'त्वरित टीम आणि बहु-दिवसीय प्रीसेट्स',
      homeowner: [
        { id: 'h1', title: 'स्विचबोर्ड दुरुस्ती', trade: 'Electrician', pay: 850, duration: '1 दिवस' },
        { id: 'h2', title: 'नळ आणि पाइप गळती दुरुस्ती', trade: 'Plumber', pay: 800, duration: 'अर्धा दिवस' },
        { id: 'h3', title: 'सीलिंग फॅन बसवणे', trade: 'Electrician', pay: 750, duration: '1 दिवस' },
        { id: 'h4', title: 'खोलीच्या भिंतीचे टच-अप', trade: 'Painter', pay: 700, duration: '1 दिवस' },
      ],
      contractor: [
        { id: 'c1', title: '3BHK साइट वायरिंग', trade: 'Electrician', pay: 950, duration: '5 दिवस', crewSize: 3 },
        { id: 'c2', title: 'व्यावसायिक प्लंबिंग टीम', trade: 'Plumber', pay: 900, duration: '4 दिवस', crewSize: 3 },
        { id: 'c3', title: 'बाह्य रंगकाम', trade: 'Painter', pay: 800, duration: '6 दिवस', crewSize: 4 },
        { id: 'c4', title: 'कंपाउंड भिंत गवंडीकाम', trade: 'Mason', pay: 950, duration: '7 दिवस', crewSize: 4 },
      ],
    },
    form: {
      jobTitleLabel: 'कामाचे शीर्षक',
      jobTitlePlaceholder: 'उदा: स्विचबोर्ड दुरुस्ती',
      tradeLabel: 'कामाचा प्रकार',
      payPerDayLabel: 'दैनिक मजुरी (₹)',
      rateSuffix: (tradeName, range) => `${tradeName} दर: ${range}/दिवस`,
      areaLabel: 'परिसर',
      areaPlaceholder: 'कोथरूड',
      cityLabel: 'शहर',
      cityPlaceholder: 'पुणे',
      durationLabel: 'कालावधी',
      crewSizeLabel: 'टीम आकार (कामगार)',
      crewOptionLabel: (n, total) => `${n} कामगार (₹${total}/दिवस)`,
      reportingTimeLabel: 'येण्याची वेळ',
      homeownerNameLabel: 'घरमालकाचे नाव',
      contractorFirmLabel: 'कंत्राटदार संस्था',
      phoneLabel: 'फोन नंबर',
      simulateAdvanceFlag: 'अ‍ॅडव्हान्स-फी फ्लॅग तपासा (कामगार मोडमध्ये फसवणूक इशारा चाचणी)',
      bannedPostingAlert: (name) =>
        `मजुरी उल्लंघन तक्रारीमुळे "${name}" खाते बॅन आहे. काम पोस्ट करणे बंद आहे.`,
      postJobBtn: 'कामगार पूलमध्ये लाइव्ह काम पोस्ट करा',
      searchGroundingTitle: 'लाइव्ह स्थानिक मजुरी दर तपासा (Google शोध)',
      defaultGroundingQuery: (trade, loc) => `${loc}, भारतात ${trade} चा आजचा दैनिक मजुरी दर`,
    },
    workersPool: {
      title: 'जवळचे व्हेरिफाइड कामगार शोधा',
      subtitle: 'काम, रेटिंग आणि स्किल पासपोर्टनुसार फिल्टर करा — थेट निमंत्रण पाठवा',
      countBadge: (count) => `${count} कामगार`,
      searchPlaceholder: 'नाव, परिसर, कौशल्य शोधा...',
      allTrades: 'सर्व कामे',
      allCities: 'सर्व शहरे',
      minRating: 'किमान रेटिंग:',
      allRatings: 'सर्व',
      passportJobs: 'पासपोर्ट कामे:',
      anyJobs: 'कोणतीही',
      ratingCol: 'रेटिंग',
      passportJobsCol: 'पासपोर्ट कामे',
      dailyRateCol: 'दैनिक दर',
      callBtn: 'कॉल',
      invitedResend: 'आमंत्रित · पुन्हा पाठवा',
      sendInviteBtn: 'थेट काम निमंत्रण पाठवा',
    },
    listings: {
      sharedPoolTitle: (count) => `सामायिक लाइव्ह काम पूल (${count})`,
      sharedPoolSubtitle: 'स्वीकारलेली मजुरी आपोआप लॉक होते — बदलल्यास कामगार तक्रार करू शकतात',
      workerViewBtn: 'कामगार दृश्य',
      crewOf: (n) => `${n} ची टीम`,
      advanceFeeFlagged: 'इशारा: अ‍ॅडव्हान्स फी मागतो',
      assignedLabel: 'नेमलेले:',
      wageLockedText: (pay) => `मजुरी ₹${pay}/दिवस लॉक — कमी करता येणार नाही`,
      siteCheckInTitle: 'साइट चेक-इन आणि उपस्थिती',
      verifiedBadge: '✓ व्हेरिफाइड',
      pendingCheckIn: 'GPS चेक-इन प्रलंबित',
      reachedAt: (at, meters) => `${at} वाजता पोहोचले · पिनपासून ${meters}मी`,
      confirmOtpBtn: 'उपस्थिती OTP निश्चित करा',
      attendanceConfirmed: (otp) => `✓ कामगार उपस्थिती निश्चित झाली (OTP ${otp}).`,
      upiIssued: (amount) => `UPI पावती जारी · ₹${amount}`,
      txnLabel: 'व्यवहार',
      paidBadge: 'पैसे दिले',
      markPaidBtn: 'पैसे दिले नोंदवा आणि UPI पावती तयार करा',
      blockedPayCut: (pay) =>
        `लॉक केलेली मजुरी ₹${pay}/दिवस करण्याचा प्रयत्न रोखला! कामगार आता तक्रार करून खाते बॅन करू शकतो.`,
      testGuardrailBtn: 'सुरक्षा चाचणी: लॉक मजुरी कमी करण्याचा प्रयत्न (-₹250)',
      hideChatBtn: 'भाषांतरित कामगार चॅट लपवा',
      showChatBtn: (count) => `भाषांतरित कामगार चॅट (${count})`,
      bannedNotice: 'कामगाराच्या मजुरी/सुरक्षा तक्रारीनंतर मालकाचे खाते बॅन करण्यात आले.',
    },
    inviteModal: {
      badge: 'थेट काम निमंत्रण',
      title: (name, code) => `${name} (${code}) यांना आमंत्रित करा`,
      subtitle: (trade, area, city, rating, jobs) =>
        `${trade} · ${area}, ${city} · ${rating}★ (${jobs} सत्यापित कामे)`,
      selectJobLabel: 'लॉक करून आमंत्रित करण्यासाठी काम निवडा',
      sendBtn: 'व्हेरिफाइड काम निमंत्रण पाठवा (मजुरी लॉक)',
    },
  },
};
