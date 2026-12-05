import { LanguageCode } from '../../types';

export interface UiTranslations {
  app: {
    brandSubtitle: string;
    navigationLabel: string;
    navChat: string;
    navJobs: string;
    navPassport: string;
    navAlerts: string;
    navEmployer: string;
    liveWageProtector: string;
    gpsRadiusActive: string;
    gpsAreaFallback: string;
    cloudSignedIn: string;
    cloudAnonymous: string;
    signOut: string;
    signInGoogle: string;
    signingIn: string;
    workerModeBtn: string;
    employerModeBtn: string;
    liveVoice: string;
    verifiedJobsCount: string;
    headerWorkerSub: string;
    headerEmployerSub: string;
    workerBannerShort: string;
    employerBannerShort: string;
    stepPrefix: string;
    stepChat: string;
    stepJobs: string;
    stepTrust: string;
    stepConfirmed: string;
    stepPassport: string;
    stepAlerts: string;
    stepEmployer: string;
    navBottomChat: string;
    navBottomJobs: string;
    navBottomPassport: string;
    navBottomAlerts: string;
    navBottomHire: string;
    qrModalTitle: string;
    qrModalVerifiedLabel: string;
    qrVerifiedJobs: string;
    qrTotalVerified: string;
    qrAiVerifiedWork: string;
    qrPassportStatus: string;
    qrActiveVerified: string;
    qrScanNote: string;
    qrClose: string;
  };
  toasts: {
    signedIn: (name: string) => string;
    signInFailed: string;
    signedOut: string;
    gpsGranted: string;
    gpsSkipped: string;
    jobsRefreshed: string;
    jobAccepted: (title: string, pay: number) => string;
    teamConfirmed: (count: number, title: string) => string;
    complaintFiled: (employer: string) => string;
    checkInSubmitted: (otp: string) => string;
    checkInVerified: string;
    upiPaid: (txnId: string, pay: number) => string;
    jobPosted: (title: string, city: string, isFair: boolean) => string;
    inviteSent: (worker: string, jobTitle: string) => string;
    liveSwitchedLanguage: (label: string) => string;
    liveSwitchedEmployer: string;
    liveSwitchedWorker: string;
    liveOpenedPassport: string;
    liveOpenedAlerts: string;
    liveOpenedJobs: string;
    liveOpenedChat: string;
    liveCalling: (employer: string, phone: string) => string;
    liveCannotAutoAccept: (employer: string) => string;
    voiceDetectedLanguage: (label: string) => string;
    loadingPassport: string;
    passportNotFound: string;
    passportLoadError: string;
  };
  coPilot: {
    title: string;
    voiceOn: string;
    muted: string;
    replayVoice: string;
    stepChat: string;
    stepGps: string;
    stepJobs: string;
    stepTrust: string;
    stepConfirmed: string;
    stepPassport: string;
    stepAlerts: string;
    stepEmployer: string;
  };
  pwa: {
    offlineBanner: string;
    installApp: string;
    install: string;
    iosModalTitle: string;
    iosModalSubtitle: string;
    iosStep1Prefix: string;
    iosStep1Share: string;
    iosStep1Suffix: string;
    iosStep2: string;
    iosStep3: string;
    gotIt: string;
  };
  map: {
    googleMapActive: string;
    mapFallbackActive: string;
    searchingFrom: string;
    pins: string;
    gpsLive: string;
    voicePin: string;
    cityPin: string;
    center: string;
    allCity: string;
    radiusLabel: (km: number) => string;
    apiKeyMissingTitle: string;
    apiKeyMissingDesc: string;
    you: string;
    risk: string;
    fairBadge: string;
    riskBadge: string;
    plotted: string;
    busMetro: string;
    walk: string;
    turnByTurn: string;
    inspectJob: string;
    directions: string;
    fairRateLegend: string;
    belowMarketLegend: string;
    safetyAlertLegend: string;
  };
  searchGrounding: {
    title: string;
    badge: string;
    subtitle: string;
    checking: string;
    verifyLive: string;
    placeholder: string;
    fallbackNotice: string;
    sourcesLabel: string;
    defaultPrompt: (trade: string, loc: string, pay?: number) => string;
    localBenchmarkReply: (trade: string, loc: string, range: string, pay?: number) => string;
  };
  simCall: {
    verifiedTitle: string;
    cautionTitle: string;
    directBridge: string;
    scriptPreviewLabel: string;
    verifiedScript: (workerName: string, jobTitle: string, pay: number, area: string) => string;
    unverifiedScript: (workerName: string, jobTitle: string, area: string) => string;
    callConnected: (phone: string) => string;
    speakerOn: string;
    safePromptTip: string;
    unverifiedWarning: string;
    replayVoice: string;
    endCall: string;
    dial: string;
  };
  translatedChat: {
    title: string;
    liveTranslationBadge: string;
    viewingIn: string;
    emptyState: string;
    roleEmployer: string;
    roleWorker: string;
    originalLabel: string;
    placeholder: (langName: string) => string;
    send: string;
    sending: string;
    quickPhrases: string[];
  };
  liveVoice: {
    title: string;
    badge: string;
    subtitle: (modeLabel: string, langLabel: string) => string;
    modeEmployer: string;
    modeWorker: string;
    connecting: string;
    listening: string;
    speaking: string;
    errorStatus: string;
    standby: string;
    fallbackModeTitle: string;
    fallbackTip: string;
    browserVoiceFallback: string;
    listeningNow: string;
    tapToStart: string;
    speakPrompt: string;
    trySaying: string;
    sample1: string;
    sample2: string;
    sample3: string;
    transcriptLabel: string;
    youLabel: string;
    helperLabel: string;
    actionLabel: string;
    placeholder: string;
    endVoice: string;
  };
}

export const UI_TRANSLATIONS: Record<LanguageCode, UiTranslations> = {
  'en-IN': {
    app: {
      brandSubtitle: 'Voice-First Job & Wage Network',
      navigationLabel: 'Navigation',
      navChat: 'Voice Assistant',
      navJobs: 'Find Jobs & Map',
      navPassport: 'Skill Passport',
      navAlerts: 'Urgent & Team Alerts',
      navEmployer: 'Employer Console',
      liveWageProtector: 'Wage Lock-In & Scam Shield',
      gpsRadiusActive: '5 km GPS Radius Active',
      gpsAreaFallback: 'Voice / Area Center',
      cloudSignedIn: 'Cloud Sync Active',
      cloudAnonymous: 'Local + Cloud Guest',
      signOut: 'Sign Out',
      signInGoogle: 'Google Sign-In',
      signingIn: 'Signing in...',
      workerModeBtn: 'Worker',
      employerModeBtn: 'Employer',
      liveVoice: 'Live Voice',
      verifiedJobsCount: 'Verified',
      headerWorkerSub: 'Voice-first job matching, fair pay guardrails & Skill Passport',
      headerEmployerSub: 'Verify KYC, post fair-wage jobs, check-in workers & pay via UPI',
      workerBannerShort: 'Fair-Pay Jobs',
      employerBannerShort: 'Verified Hiring',
      stepPrefix: 'Step',
      stepChat: 'Voice Search',
      stepJobs: 'Jobs & Map',
      stepTrust: 'Trust Check',
      stepConfirmed: 'Wage Locked',
      stepPassport: 'Skill Passport',
      stepAlerts: 'Alerts & Crew',
      stepEmployer: 'Employer Console',
      navBottomChat: 'Voice AI',
      navBottomJobs: 'Jobs',
      navBottomPassport: 'Passport',
      navBottomAlerts: 'Alerts',
      navBottomHire: 'Hire',
      qrModalTitle: 'Verified Skill Passport',
      qrModalVerifiedLabel: 'Public QR Verification Record',
      qrVerifiedJobs: 'Verified Jobs',
      qrTotalVerified: 'Verified Earnings',
      qrAiVerifiedWork: 'AI-Verified Work',
      qrPassportStatus: 'Passport Status',
      qrActiveVerified: 'Active & Verified',
      qrScanNote: 'Scanned directly from worker Skill Passport QR code via KaamConnect Cloud.',
      qrClose: 'Close',
    },
    toasts: {
      signedIn: (name) => `Signed in as ${name}. Cloud sync active!`,
      signInFailed: 'Google Sign-In unavailable in preview. Guest mode active.',
      signedOut: 'Signed out cleanly.',
      gpsGranted: 'GPS active! Showing nearby jobs within 5 km on Google Maps.',
      gpsSkipped: 'Skipped GPS. Use voice or type your area to search.',
      jobsRefreshed: 'Refreshed nearby listings and employer trust scores.',
      jobAccepted: (title, pay) => `Accepted "${title}"! Daily wage locked at ₹${pay}/day.`,
      teamConfirmed: (count, title) => `Team of ${count} confirmed for "${title}"! Wages locked.`,
      complaintFiled: (employer) => `Complaint filed! "${employer}" has been banned from KaamConnect.`,
      checkInSubmitted: (otp) => `Site check-in submitted! Share OTP ${otp} with employer.`,
      checkInVerified: 'Worker arrival verified via GPS & OTP!',
      upiPaid: (txnId, pay) => `UPI Payout recorded (${txnId}) for ₹${pay}. Receipt synced!`,
      jobPosted: (title, city, isFair) =>
        isFair
          ? `Posted "${title}" in ${city} with Fair Wage Guardrail badge.`
          : `Posted "${title}" in ${city} (flagged Below Market).`,
      inviteSent: (worker, jobTitle) => `Sent priority invite to ${worker} for "${jobTitle}".`,
      liveSwitchedLanguage: (label) => `Language switched to ${label}`,
      liveSwitchedEmployer: 'Switched to Employer Mode',
      liveSwitchedWorker: 'Switched to Worker Mode',
      liveOpenedPassport: 'Opened your Skill Passport',
      liveOpenedAlerts: 'Opened Urgent & Team Alerts',
      liveOpenedJobs: 'Opened Jobs & Map',
      liveOpenedChat: 'Opened Voice Assistant',
      liveCalling: (employer, phone) => `Calling ${employer} (${phone})...`,
      liveCannotAutoAccept: (employer) => `${employer} is flagged as risky. Review warnings before accepting.`,
      voiceDetectedLanguage: (label) => `Auto-switched language to ${label}`,
      loadingPassport: 'Loading verified Skill Passport...',
      passportNotFound: 'Passport record not found in cloud directory.',
      passportLoadError: 'Could not load public passport right now.',
    },
    coPilot: {
      title: 'Voice Co-Pilot',
      voiceOn: 'Voice On',
      muted: 'Muted',
      replayVoice: 'Replay Voice',
      stepChat: 'Voice Search',
      stepGps: 'GPS Radius',
      stepJobs: 'Nearby Jobs',
      stepTrust: 'Employer Check',
      stepConfirmed: 'Wage Locked',
      stepPassport: 'Skill Passport',
      stepAlerts: 'Alerts & Crew',
      stepEmployer: 'Employer Mode',
    },
    pwa: {
      offlineBanner: 'Offline Mode — cached jobs & Skill Passport are available',
      installApp: 'Install App',
      install: 'Install',
      iosModalTitle: 'Install KaamConnect',
      iosModalSubtitle: 'Add to your iPhone/iPad Home Screen for offline access',
      iosStep1Prefix: '1. Tap the',
      iosStep1Share: 'Share',
      iosStep1Suffix: 'button in Safari toolbar.',
      iosStep2: '2. Scroll down and tap "Add to Home Screen".',
      iosStep3: '3. Tap "Add" at the top right corner.',
      gotIt: 'Got it',
    },
    map: {
      googleMapActive: 'Google Maps Active',
      mapFallbackActive: 'City Grid Map',
      searchingFrom: 'Center:',
      pins: 'pins',
      gpsLive: 'GPS Live',
      voicePin: 'Voice Area',
      cityPin: 'City Center',
      center: 'Center:',
      allCity: 'All City',
      radiusLabel: (km) => `${km} km`,
      apiKeyMissingTitle: 'Interactive Map Grid Active',
      apiKeyMissingDesc: 'Google Maps key unavailable in preview; using local distance plotting.',
      you: 'You',
      risk: 'Risk',
      fairBadge: 'Fair',
      riskBadge: 'Alert',
      plotted: 'plotted',
      busMetro: 'Bus / Metro',
      walk: 'Walk',
      turnByTurn: 'Turn-by-Turn',
      inspectJob: 'Inspect Job',
      directions: 'Directions',
      fairRateLegend: 'Fair & Verified',
      belowMarketLegend: 'Below Market',
      safetyAlertLegend: 'Safety Alert',
    },
    searchGrounding: {
      title: 'Live Fair-Wage Benchmark',
      badge: 'Google Search',
      subtitle: 'Check current local daily wage rates and contractor advisories',
      checking: 'Checking...',
      verifyLive: 'Check Live Rate',
      placeholder: 'Ask e.g. Electrician daily wage in Pune',
      fallbackNotice: 'Live search busy — showing verified local KaamConnect wage benchmark.',
      sourcesLabel: 'Google Search Sources:',
      defaultPrompt: (trade, loc, pay) =>
        `Current daily wage rate for ${trade} in ${loc}, India${pay ? ` (comparing against ₹${pay}/day)` : ''}`,
      localBenchmarkReply: (trade, loc, range, pay) =>
        `Verified local benchmark for ${trade} in ${loc}: ${range}/day.${pay ? ` Offered pay ₹${pay}/day is logged for fair-wage comparison.` : ''} Always confirm zero advance fees before starting.`,
    },
    simCall: {
      verifiedTitle: 'Safe Call Bridge',
      cautionTitle: 'Caution: Unverified Employer',
      directBridge: 'Direct Call Preview',
      scriptPreviewLabel: 'Suggested Hindi/Local Call Script',
      verifiedScript: (workerName, jobTitle, pay, area) =>
        `Namaste, I am ${workerName} from KaamConnect. I am calling about "${jobTitle}" in ${area} at ₹${pay}/day locked wage. When should I reach the site?`,
      unverifiedScript: (workerName, jobTitle, area) =>
        `Namaste, I am ${workerName}. Before coming for "${jobTitle}" in ${area}, please confirm daily pay in writing and note I do not pay any registration or advance fee.`,
      callConnected: (phone) => `Call connected to ${phone}`,
      speakerOn: 'Speaker Preview On',
      safePromptTip: 'Tip: Confirm site landmark and start time. Never pay advance fees.',
      unverifiedWarning: 'Warning: This employer is not verified or asks advance fees. Do not transfer money.',
      replayVoice: 'Replay Script',
      endCall: 'End Preview',
      dial: 'Dial Number',
    },
    translatedChat: {
      title: 'Auto-Translated Work Chat',
      liveTranslationBadge: '6-Language Auto-Translate',
      viewingIn: 'Viewing in',
      emptyState: 'Send a message below — it automatically translates between worker and employer languages.',
      roleEmployer: 'Employer',
      roleWorker: 'Worker',
      originalLabel: 'Original',
      placeholder: (langName) => `Type message in ${langName}...`,
      send: 'Send',
      sending: 'Sending...',
      quickPhrases: [
        'I have started and will reach the site in 20 minutes.',
        'Please share the exact gate or landmark near the site.',
        'Work is complete. Please verify check-in and release UPI wage.',
        'Can you confirm tools and materials are ready on site?',
      ],
    },
    liveVoice: {
      title: 'KaamConnect Live Voice',
      badge: 'Gemini Live Audio',
      subtitle: (modeLabel, langLabel) => `${modeLabel} · Speaking ${langLabel}`,
      modeEmployer: 'Employer Mode',
      modeWorker: 'Worker Mode',
      connecting: 'Connecting Live Voice...',
      listening: 'Listening to you...',
      speaking: 'Assistant Speaking...',
      errorStatus: 'Live Audio Unavailable — Use Text Below',
      standby: 'Ready — Tap Mic or Type',
      fallbackModeTitle: 'Browser Voice & Text Fallback Active',
      fallbackTip: 'Use the microphone or type below to filter jobs, inspect employers, or switch screens.',
      browserVoiceFallback: 'Voice Reply Active',
      listeningNow: 'Listening...',
      tapToStart: 'Tap to Talk',
      speakPrompt: 'Say e.g. "Find Electrician jobs in Pune" or "Open my Skill Passport"',
      trySaying: 'Try saying:',
      sample1: 'Find Electrician jobs in BTM Layout',
      sample2: 'Check which job has the fairest pay',
      sample3: 'Open my Skill Passport',
      transcriptLabel: 'Live Conversation',
      youLabel: 'You',
      helperLabel: 'KaamConnect AI',
      actionLabel: 'App Action',
      placeholder: 'Type a voice command or question...',
      endVoice: 'Close Voice Helper',
    },
  },
  'hi-IN': {
    app: {
      brandSubtitle: 'आवाज़ से काम और उचित मज़दूरी नेटवर्क',
      navigationLabel: 'नेविगेशन',
      navChat: 'वॉइस सहायक',
      navJobs: 'काम और नक्शा',
      navPassport: 'स्किल पासपोर्ट',
      navAlerts: 'तुरंत और टीम अलर्ट',
      navEmployer: 'नियोक्ता कंसोल',
      liveWageProtector: 'वेतन लॉक-इन और स्कैम सुरक्षा',
      gpsRadiusActive: '5 किमी GPS दायरा चालू',
      gpsAreaFallback: 'आवाज़ / इलाका केंद्र',
      cloudSignedIn: 'क्लाउड सिंक चालू',
      cloudAnonymous: 'लोकल + गेस्ट मोड',
      signOut: 'लॉग आउट',
      signInGoogle: 'Google से लॉग इन',
      signingIn: 'लॉग इन हो रहा है...',
      workerModeBtn: 'कामगार',
      employerModeBtn: 'नियोक्ता',
      liveVoice: 'लाइव आवाज़',
      verifiedJobsCount: 'वेरिफाइड',
      headerWorkerSub: 'बोलकर काम खोजें, उचित वेतन सुरक्षा और स्किल पासपोर्ट',
      headerEmployerSub: 'KYC जांचें, उचित वेतन वाला काम डालें, चेक-इन और UPI भुगतान करें',
      workerBannerShort: 'उचित वेतन काम',
      employerBannerShort: 'वेरिफाइड भर्ती',
      stepPrefix: 'चरण',
      stepChat: 'वॉइस खोज',
      stepJobs: 'काम और नक्शा',
      stepTrust: 'भरोसा जांच',
      stepConfirmed: 'वेतन लॉक',
      stepPassport: 'स्किल पासपोर्ट',
      stepAlerts: 'अलर्ट और टीम',
      stepEmployer: 'नियोक्ता कंसोल',
      navBottomChat: 'वॉइस AI',
      navBottomJobs: 'काम',
      navBottomPassport: 'पासपोर्ट',
      navBottomAlerts: 'अलर्ट',
      navBottomHire: 'भर्ती',
      qrModalTitle: 'वेरिफाइड स्किल पासपोर्ट',
      qrModalVerifiedLabel: 'सार्वजनिक QR सत्यापन रिकॉर्ड',
      qrVerifiedJobs: 'सत्यापित काम',
      qrTotalVerified: 'सत्यापित कमाई',
      qrAiVerifiedWork: 'AI-जांचा गया काम',
      qrPassportStatus: 'पासपोर्ट स्थिति',
      qrActiveVerified: 'सक्रिय और वेरिफाइड',
      qrScanNote: 'KaamConnect क्लाउड से कामगार के स्किल पासपोर्ट QR कोड द्वारा सीधे स्कैन किया गया।',
      qrClose: 'बंद करें',
    },
    toasts: {
      signedIn: (name) => `${name} के रूप में लॉग इन सफल। क्लाउड सिंक चालू है!`,
      signInFailed: 'प्रीव्यू में Google लॉग इन उपलब्ध नहीं है। गेस्ट मोड चालू है।',
      signedOut: 'लॉग आउट हो गया।',
      gpsGranted: 'GPS चालू! Google Maps पर 5 किमी के अंदर के काम दिख रहे हैं।',
      gpsSkipped: 'GPS छोड़ा गया। बोलकर या टाइप करके अपना इलाका बताएं।',
      jobsRefreshed: 'आसपास के काम और नियोक्ता स्कोर अपडेट किए गए।',
      jobAccepted: (title, pay) => `"${title}" स्वीकार किया गया! दैनिक वेतन ₹${pay}/दिन लॉक हो गया।`,
      teamConfirmed: (count, title) => `"${title}" के लिए ${count} लोगों की टीम पक्की! वेतन लॉक।`,
      complaintFiled: (employer) => `शिकायत दर्ज! "${employer}" का खाता KaamConnect से बैन कर दिया गया।`,
      checkInSubmitted: (otp) => `साइट चेक-इन पूरा! नियोक्ता को OTP ${otp} बताएं।`,
      checkInVerified: 'GPS और OTP से कामगार की उपस्थिति सत्यापित!',
      upiPaid: (txnId, pay) => `₹${pay} का UPI भुगतान (${txnId}) दर्ज किया गया। रसीद सिंक हुई!`,
      jobPosted: (title, city, isFair) =>
        isFair
          ? `${city} में "${title}" उचित वेतन बैज के साथ पोस्ट हुआ।`
          : `${city} में "${title}" पोस्ट हुआ (बाज़ार दर से कम चिह्नित)।`,
      inviteSent: (worker, jobTitle) => `${worker} को "${jobTitle}" के लिए प्राथमिकता निमंत्रण भेजा गया।`,
      liveSwitchedLanguage: (label) => `भाषा ${label} में बदली गई`,
      liveSwitchedEmployer: 'नियोक्ता मोड चालू किया गया',
      liveSwitchedWorker: 'कामगार मोड चालू किया गया',
      liveOpenedPassport: 'आपका स्किल पासपोर्ट खोला गया',
      liveOpenedAlerts: 'तुरंत और टीम अलर्ट खोले गए',
      liveOpenedJobs: 'काम और नक्शा खोला गया',
      liveOpenedChat: 'वॉइस सहायक खोला गया',
      liveCalling: (employer, phone) => `${employer} (${phone}) को कॉल किया जा रहा है...`,
      liveCannotAutoAccept: (employer) => `${employer} जोखिम भरा चिह्नित है। स्वीकार करने से पहले चेतावनी पढ़ें।`,
      voiceDetectedLanguage: (label) => `भाषा अपने आप ${label} में बदली गई`,
      loadingPassport: 'वेरिफाइड स्किल पासपोर्ट लोड हो रहा है...',
      passportNotFound: 'क्लाउड डायरेक्टरी में यह पासपोर्ट रिकॉर्ड नहीं मिला।',
      passportLoadError: 'अभी सार्वजनिक पासपोर्ट लोड नहीं हो सका।',
    },
    coPilot: {
      title: 'वॉइस को-पायलट',
      voiceOn: 'आवाज़ चालू',
      muted: 'म्यूट',
      replayVoice: 'फिर से सुनें',
      stepChat: 'वॉइस खोज',
      stepGps: 'GPS दायरा',
      stepJobs: 'पास के काम',
      stepTrust: 'नियोक्ता जांच',
      stepConfirmed: 'वेतन लॉक',
      stepPassport: 'स्किल पासपोर्ट',
      stepAlerts: 'अलर्ट और टीम',
      stepEmployer: 'नियोक्ता मोड',
    },
    pwa: {
      offlineBanner: 'ऑफ़लाइन मोड — सेव किए गए काम और स्किल पासपोर्ट उपलब्ध हैं',
      installApp: 'ऐप इंस्टॉल करें',
      install: 'इंस्टॉल',
      iosModalTitle: 'KaamConnect इंस्टॉल करें',
      iosModalSubtitle: 'ऑफ़लाइन उपयोग के लिए अपनी होम स्क्रीन पर जोड़ें',
      iosStep1Prefix: '1. Safari टूलबार में',
      iosStep1Share: 'Share',
      iosStep1Suffix: 'बटन दबाएं।',
      iosStep2: '2. नीचे स्क्रॉल करें और "Add to Home Screen" चुनें।',
      iosStep3: '3. ऊपर दाईं ओर "Add" पर टैप करें।',
      gotIt: 'समझ गया',
    },
    map: {
      googleMapActive: 'Google Maps सक्रिय',
      mapFallbackActive: 'सिटी ग्रिड नक्शा',
      searchingFrom: 'केंद्र:',
      pins: 'पिन',
      gpsLive: 'GPS लाइव',
      voicePin: 'बोलकर चुना क्षेत्र',
      cityPin: 'शहर केंद्र',
      center: 'केंद्र:',
      allCity: 'पूरा शहर',
      radiusLabel: (km) => `${km} किमी`,
      apiKeyMissingTitle: 'इंटरैक्टिव मैप ग्रिड सक्रिय',
      apiKeyMissingDesc: 'प्रीव्यू में Google Maps कुंजी उपलब्ध नहीं; स्थानीय दूरी मैप दिखाया जा रहा है।',
      you: 'आप',
      risk: 'जोखिम',
      fairBadge: 'उचित',
      riskBadge: 'चेतावनी',
      plotted: 'दिखाए गए',
      busMetro: 'बस / मेट्रो',
      walk: 'पैदल',
      turnByTurn: 'रास्ता देखें',
      inspectJob: 'काम देखें',
      directions: 'दिशा-निर्देश',
      fairRateLegend: 'उचित और वेरिफाइड',
      belowMarketLegend: 'कम वेतन',
      safetyAlertLegend: 'सुरक्षा चेतावनी',
    },
    searchGrounding: {
      title: 'लाइव उचित मज़दूरी दर',
      badge: 'Google सर्च',
      subtitle: 'ताज़ा स्थानीय दैनिक वेतन दर और ठेकेदार सुरक्षा जांचें',
      checking: 'जांच हो रही है...',
      verifyLive: 'लाइव दर जांचें',
      placeholder: 'पूछें जैसे: पुणे में इलेक्ट्रीशियन दैनिक वेतन',
      fallbackNotice: 'लाइव सर्च व्यस्त है — KaamConnect की सत्यापित स्थानीय दर दिखाई जा रही है।',
      sourcesLabel: 'Google सर्च स्रोत:',
      defaultPrompt: (trade, loc, pay) =>
        `${loc}, भारत में ${trade} की आज की दैनिक मज़दूरी दर${pay ? ` (₹${pay}/दिन की तुलना में)` : ''}`,
      localBenchmarkReply: (trade, loc, range, pay) =>
        `${loc} में ${trade} के लिए सत्यापित बाज़ार दर: ${range}/दिन।${pay ? ` प्रस्तावित वेतन ₹${pay}/दिन तुलना के लिए दर्ज है।` : ''} काम शुरू करने से पहले कोई एडवांस फीस न दें।`,
    },
    simCall: {
      verifiedTitle: 'सुरक्षित कॉल ब्रिज',
      cautionTitle: 'सावधान: अनवेरिफाइड नियोक्ता',
      directBridge: 'सीधी कॉल प्रीव्यू',
      scriptPreviewLabel: 'बोलने के लिए तैयार कॉल स्क्रिप्ट',
      verifiedScript: (workerName, jobTitle, pay, area) =>
        `नमस्ते, मैं KaamConnect से ${workerName} बोल रहा हूँ। मैं ${area} में "${jobTitle}" (₹${pay}/दिन लॉक वेतन) के लिए कॉल कर रहा हूँ। साइट पर कब आना है?`,
      unverifiedScript: (workerName, jobTitle, area) =>
        `नमस्ते, मैं ${workerName} बोल रहा हूँ। ${area} में "${jobTitle}" पर आने से पहले कृपया दैनिक वेतन पक्का करें — मैं कोई एडवांस या रजिस्ट्रेशन फीस नहीं दूँगा।`,
      callConnected: (phone) => `${phone} से कॉल जुड़ी`,
      speakerOn: 'स्पीकर प्रीव्यू चालू',
      safePromptTip: 'सुझाव: साइट का लैंडमार्क और समय पक्का करें। कभी एडवांस पैसा न दें।',
      unverifiedWarning: 'चेतावनी: यह नियोक्ता वेरिफाइड नहीं है या एडवांस मांगता है। कोई पैसा न भेजें।',
      replayVoice: 'स्क्रिप्ट सुनें',
      endCall: 'प्रीव्यू बंद करें',
      dial: 'नंबर मिलाएं',
    },
    translatedChat: {
      title: 'ऑटो-अनुवाद काम चैट',
      liveTranslationBadge: '6-भाषा लाइव अनुवाद',
      viewingIn: 'दिखने की भाषा',
      emptyState: 'नीचे संदेश भेजें — यह कामगार और नियोक्ता की भाषा में अपने आप अनुवाद हो जाएगा।',
      roleEmployer: 'नियोक्ता',
      roleWorker: 'कामगार',
      originalLabel: 'मूल संदेश',
      placeholder: (langName) => `${langName} में संदेश लिखें...`,
      send: 'भेजें',
      sending: 'भेजा जा रहा है...',
      quickPhrases: [
        'मैं निकल चुका हूँ और 20 मिनट में साइट पर पहुँच जाऊँगा।',
        'कृपया साइट के पास का सही गेट या लैंडमार्क बताएं।',
        'काम पूरा हो गया है। कृपया चेक-इन वेरिफाई करें और UPI से भुगतान करें।',
        'क्या साइट पर ज़रूरी औज़ार और सामग्री तैयार हैं?',
      ],
    },
    liveVoice: {
      title: 'KaamConnect लाइव आवाज़',
      badge: 'Gemini लाइव ऑडियो',
      subtitle: (modeLabel, langLabel) => `${modeLabel} · भाषा: ${langLabel}`,
      modeEmployer: 'नियोक्ता मोड',
      modeWorker: 'कामगार मोड',
      connecting: 'लाइव आवाज़ जुड़ रही है...',
      listening: 'आपकी आवाज़ सुन रहा हूँ...',
      speaking: 'सहायक बोल रहा है...',
      errorStatus: 'लाइव ऑडियो उपलब्ध नहीं — नीचे लिखें',
      standby: 'तैयार — माइक दबाएं या लिखें',
      fallbackModeTitle: 'ब्राउज़र आवाज़ और टेक्स्ट बैकअप चालू',
      fallbackTip: 'काम छांटने, नियोक्ता जांचने या स्क्रीन बदलने के लिए माइक दबाएं या नीचे लिखें।',
      browserVoiceFallback: 'आवाज़ उत्तर चालू',
      listeningNow: 'सुन रहा हूँ...',
      tapToStart: 'बोलने के लिए दबाएं',
      speakPrompt: 'बोलें जैसे: "पुणे में इलेक्ट्रीशियन का काम दिखाओ" या "मेरा पासपोर्ट खोलो"',
      trySaying: 'बोलकर देखें:',
      sample1: 'BTM Layout में इलेक्ट्रीशियन काम दिखाओ',
      sample2: 'सबसे सही वेतन वाला काम कौन सा है',
      sample3: 'मेरा स्किल पासपोर्ट खोलो',
      transcriptLabel: 'लाइव बातचीत',
      youLabel: 'आप',
      helperLabel: 'KaamConnect AI',
      actionLabel: 'ऐप एक्शन',
      placeholder: 'बोलकर या लिखकर आदेश दें...',
      endVoice: 'वॉइस सहायक बंद करें',
    },
  },
  'kn-IN': {
    app: {
      brandSubtitle: 'ಧ್ವನಿ ಆಧಾರಿತ ಕೆಲಸ ಮತ್ತು ನ್ಯಾಯಯುತ ಕೂಲಿ ಜಾಲ',
      navigationLabel: 'ನ್ಯಾವಿಗೇಷನ್',
      navChat: 'ಧ್ವನಿ ಸಹಾಯಕ',
      navJobs: 'ಕೆಲಸ ಮತ್ತು ನಕ್ಷೆ',
      navPassport: 'ಸ್ಕಿಲ್ ಪಾಸ್‌ಪೋರ್ಟ್',
      navAlerts: 'ತುರ್ತು ಮತ್ತು ತಂಡದ ಅಲರ್ಟ್‌ಗಳು',
      navEmployer: 'ಮಾಲೀಕರ ಕನ್ಸೋಲ್',
      liveWageProtector: 'ಕೂಲಿ ಲಾಕ್-ಇನ್ ಮತ್ತು ವಂಚನೆ ರಕ್ಷಣೆ',
      gpsRadiusActive: '5 ಕಿ.ಮೀ GPS ವ್ಯಾಪ್ತಿ ಸಕ್ರಿಯ',
      gpsAreaFallback: 'ಧ್ವನಿ / ಪ್ರದೇಶ ಕೇಂದ್ರ',
      cloudSignedIn: 'ಕ್ಲೌಡ್ ಸಿಂಕ್ ಸಕ್ರಿಯ',
      cloudAnonymous: 'ಸ್ಥಳೀಯ + ಅತಿಥಿ ಮೋಡ್',
      signOut: 'ಸೈನ್ ಔಟ್',
      signInGoogle: 'Google ಸೈನ್-ಇನ್',
      signingIn: 'ಸೈನ್ ಇನ್ ಆಗುತ್ತಿದೆ...',
      workerModeBtn: 'ಕಾರ್ಮಿಕ',
      employerModeBtn: 'ಮಾಲೀಕ',
      liveVoice: 'ಲೈವ್ ಧ್ವನಿ',
      verifiedJobsCount: 'ವೆರಿಫೈಡ್',
      headerWorkerSub: 'ಧ್ವನಿಯ ಮೂಲಕ ಕೆಲಸ ಹುಡುಕಿ, ನ್ಯಾಯಯುತ ಕೂಲಿ ಮತ್ತು ಸ್ಕಿಲ್ ಪಾಸ್‌ಪೋರ್ಟ್',
      headerEmployerSub: 'KYC ಪರಿಶೀಲಿಸಿ, ನ್ಯಾಯಯುತ ಕೆಲಸ ಪೋಸ್ಟ್ ಮಾಡಿ, ಚೆಕ್-ಇನ್ ಮತ್ತು UPI ಪಾವತಿ ಮಾಡಿ',
      workerBannerShort: 'ನ್ಯಾಯಯುತ ಕೆಲಸಗಳು',
      employerBannerShort: 'ಪರಿಶೀಲಿತ ನೇಮಕಾತಿ',
      stepPrefix: 'ಹಂತ',
      stepChat: 'ಧ್ವನಿ ಹುಡುಕಾಟ',
      stepJobs: 'ಕೆಲಸ ಮತ್ತು ನಕ್ಷೆ',
      stepTrust: 'ನಂಬಿಕೆ ಪರಿಶೀಲನೆ',
      stepConfirmed: 'ಕೂಲಿ ಲಾಕ್',
      stepPassport: 'ಸ್ಕಿಲ್ ಪಾಸ್‌ಪೋರ್ಟ್',
      stepAlerts: 'ಅಲರ್ಟ್ ಮತ್ತು ತಂಡ',
      stepEmployer: 'ಮಾಲೀಕರ ಕನ್ಸೋಲ್',
      navBottomChat: 'ಧ್ವನಿ AI',
      navBottomJobs: 'ಕೆಲಸ',
      navBottomPassport: 'ಪಾಸ್‌ಪೋರ್ಟ್',
      navBottomAlerts: 'ಅಲರ್ಟ್',
      navBottomHire: 'ನೇಮಕಾತಿ',
      qrModalTitle: 'ಪರಿಶೀಲಿಸಿದ ಸ್ಕಿಲ್ ಪಾಸ್‌ಪೋರ್ಟ್',
      qrModalVerifiedLabel: 'ಸಾರ್ವಜನಿಕ QR ಪರಿಶೀಲನಾ ದಾಖಲೆ',
      qrVerifiedJobs: 'ಪರಿಶೀಲಿಸಿದ ಕೆಲಸಗಳು',
      qrTotalVerified: 'ಪರಿಶೀಲಿಸಿದ ಗಳಿಕೆ',
      qrAiVerifiedWork: 'AI-ಪರಿಶೀಲಿಸಿದ ಕೆಲಸ',
      qrPassportStatus: 'ಪಾಸ್‌ಪೋರ್ಟ್ ಸ್ಥಿತಿ',
      qrActiveVerified: 'ಸಕ್ರಿಯ ಮತ್ತು ವೆರಿಫೈಡ್',
      qrScanNote: 'KaamConnect ಕ್ಲೌಡ್ ಮೂಲಕ ಕಾರ್ಮಿಕರ ಸ್ಕಿಲ್ ಪಾಸ್‌ಪೋರ್ಟ್ QR ಕೋಡ್‌ನಿಂದ ನೇರವಾಗಿ ಸ್ಕ್ಯಾನ್ ಮಾಡಲಾಗಿದೆ.',
      qrClose: 'ಮುಚ್ಚಿ',
    },
    toasts: {
      signedIn: (name) => `${name} ಆಗಿ ಸೈನ್ ಇನ್ ಆಗಿದೆ. ಕ್ಲೌಡ್ ಸಿಂಕ್ ಸಕ್ರಿಯವಾಗಿದೆ!`,
      signInFailed: 'ಪ್ರೀವ್ಯೂನಲ್ಲಿ Google ಸೈನ್-ಇನ್ ಲಭ್ಯವಿಲ್ಲ. ಅತಿಥಿ ಮೋಡ್ ಸಕ್ರಿಯವಾಗಿದೆ.',
      signedOut: 'ಸೈನ್ ಔಟ್ ಆಗಿದೆ.',
      gpsGranted: 'GPS ಸಕ್ರಿಯವಾಗಿದೆ! Google Maps ನಲ್ಲಿ 5 ಕಿ.ಮೀ ಒಳಗಿನ ಕೆಲಸಗಳನ್ನು ತೋರಿಸಲಾಗುತ್ತಿದೆ.',
      gpsSkipped: 'GPS ಬಿಡಲಾಗಿದೆ. ಹುಡುಕಲು ಧ್ವನಿ ಬಳಸಿ ಅಥವಾ ಸ್ಥಳವನ್ನು ಟೈಪ್ ಮಾಡಿ.',
      jobsRefreshed: 'ಹತ್ತಿರದ ಕೆಲಸಗಳು ಮತ್ತು ಮಾಲೀಕರ ವಿಶ್ವಾಸ ಸ್ಕೋರ್ ನವೀಕರಿಸಲಾಗಿದೆ.',
      jobAccepted: (title, pay) => `"${title}" ಒಪ್ಪಿಕೊಳ್ಳಲಾಗಿದೆ! ದಿನಗೂಲಿ ₹${pay}/ದಿನಕ್ಕೆ ಲಾಕ್ ಆಗಿದೆ.`,
      teamConfirmed: (count, title) => `"${title}" ಗೆ ${count} ಜನರ ತಂಡ ದೃಢಪಟ್ಟಿದೆ! ಕೂಲಿ ಲಾಕ್ ಆಗಿದೆ.`,
      complaintFiled: (employer) => `ದೂರು ದಾಖಲಾಗಿದೆ! "${employer}" ಖಾತೆಯನ್ನು KaamConnect ನಿಂದ ಬ್ಯಾನ್ ಮಾಡಲಾಗಿದೆ.`,
      checkInSubmitted: (otp) => `ಸೈಟ್ ಚೆಕ್-ಇನ್ ಸಲ್ಲಿಸಲಾಗಿದೆ! ಮಾಲೀಕರಿಗೆ OTP ${otp} ತಿಳಿಸಿ.`,
      checkInVerified: 'GPS ಮತ್ತು OTP ಮೂಲಕ ಕಾರ್ಮಿಕರ ಹಾಜರಾತಿ ಪರಿಶೀಲಿಸಲಾಗಿದೆ!',
      upiPaid: (txnId, pay) => `₹${pay} UPI ಪಾವತಿ (${txnId}) ದಾಖಲಾಗಿದೆ. ರಸೀದಿ ಸಿಂಕ್ ಆಗಿದೆ!`,
      jobPosted: (title, city, isFair) =>
        isFair
          ? `${city} ನಲ್ಲಿ "${title}" ನ್ಯಾಯಯುತ ಕೂಲಿ ಬ್ಯಾಡ್ಜ್‌ನೊಂದಿಗೆ ಪೋಸ್ಟ್ ಆಗಿದೆ.`
          : `${city} ನಲ್ಲಿ "${title}" ಪೋಸ್ಟ್ ಆಗಿದೆ (ಮಾರುಕಟ್ಟೆಗಿಂತ ಕಡಿಮೆ ಎಂದು ಗುರುತಿಸಲಾಗಿದೆ).`,
      inviteSent: (worker, jobTitle) => `"${jobTitle}" ಗಾಗಿ ${worker} ಅವರಿಗೆ ಆದ್ಯತಾ ಆಹ್ವಾನ ಕಳುಹಿಸಲಾಗಿದೆ.`,
      liveSwitchedLanguage: (label) => `ಭಾಷೆಯನ್ನು ${label} ಗೆ ಬದಲಾಯಿಸಲಾಗಿದೆ`,
      liveSwitchedEmployer: 'ಮಾಲೀಕರ ಮೋಡ್‌ಗೆ ಬದಲಾಯಿಸಲಾಗಿದೆ',
      liveSwitchedWorker: 'ಕಾರ್ಮಿಕರ ಮೋಡ್‌ಗೆ ಬದಲಾಯಿಸಲಾಗಿದೆ',
      liveOpenedPassport: 'ನಿಮ್ಮ ಸ್ಕಿಲ್ ಪಾಸ್‌ಪೋರ್ಟ್ ತೆರೆಯಲಾಗಿದೆ',
      liveOpenedAlerts: 'ತುರ್ತು ಮತ್ತು ತಂಡದ ಅಲರ್ಟ್‌ಗಳನ್ನು ತೆರೆಯಲಾಗಿದೆ',
      liveOpenedJobs: 'ಕೆಲಸ ಮತ್ತು ನಕ್ಷೆ ತೆರೆಯಲಾಗಿದೆ',
      liveOpenedChat: 'ಧ್ವನಿ ಸಹಾಯಕ ತೆರೆಯಲಾಗಿದೆ',
      liveCalling: (employer, phone) => `${employer} (${phone}) ಅವರಿಗೆ ಕರೆ ಮಾಡಲಾಗುತ್ತಿದೆ...`,
      liveCannotAutoAccept: (employer) => `${employer} ಅಪಾಯಕಾರಿ ಎಂದು ಗುರುತಿಸಲಾಗಿದೆ. ಒಪ್ಪಿಕೊಳ್ಳುವ ಮೊದಲು ಎಚ್ಚರಿಕೆ ಪರಿಶೀಲಿಸಿ.`,
      voiceDetectedLanguage: (label) => `ಭಾಷೆಯನ್ನು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ${label} ಗೆ ಬದಲಾಯಿಸಲಾಗಿದೆ`,
      loadingPassport: 'ಪರಿಶೀಲಿಸಿದ ಸ್ಕಿಲ್ ಪಾಸ್‌ಪೋರ್ಟ್ ಲೋಡ್ ಆಗುತ್ತಿದೆ...',
      passportNotFound: 'ಕ್ಲೌಡ್ ಡೈರೆಕ್ಟರಿಯಲ್ಲಿ ಪಾಸ್‌ಪೋರ್ಟ್ ದಾಖಲೆ ಕಂಡುಬಂದಿಲ್ಲ.',
      passportLoadError: 'ಈಗ ಸಾರ್ವಜನಿಕ ಪಾಸ್‌ಪೋರ್ಟ್ ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',
    },
    coPilot: {
      title: 'ಧ್ವನಿ ಕೋ-ಪೈಲಟ್',
      voiceOn: 'ಧ್ವನಿ ಆನ್',
      muted: 'ಮ್ಯೂಟ್',
      replayVoice: 'ಮತ್ತೆ ಕೇಳಿ',
      stepChat: 'ಧ್ವನಿ ಹುಡುಕಾಟ',
      stepGps: 'GPS ವ್ಯಾಪ್ತಿ',
      stepJobs: 'ಹತ್ತಿರದ ಕೆಲಸಗಳು',
      stepTrust: 'ಮಾಲೀಕರ ಪರಿಶೀಲನೆ',
      stepConfirmed: 'ಕೂಲಿ ಲಾಕ್',
      stepPassport: 'ಸ್ಕಿಲ್ ಪಾಸ್‌ಪೋರ್ಟ್',
      stepAlerts: 'ಅಲರ್ಟ್ ಮತ್ತು ತಂಡ',
      stepEmployer: 'ಮಾಲೀಕರ ಮೋಡ್',
    },
    pwa: {
      offlineBanner: 'ಆಫ್‌ಲೈನ್ ಮೋಡ್ — ಉಳಿಸಿದ ಕೆಲಸಗಳು ಮತ್ತು ಸ್ಕಿಲ್ ಪಾಸ್‌ಪೋರ್ಟ್ ಲಭ್ಯವಿದೆ',
      installApp: 'ಆ್ಯಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿ',
      install: 'ಇನ್‌ಸ್ಟಾಲ್',
      iosModalTitle: 'KaamConnect ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿ',
      iosModalSubtitle: 'ಆಫ್‌ಲೈನ್ ಬಳಕೆಗಾಗಿ ಹೋಮ್ ಸ್ಕ್ರೀನ್‌ಗೆ ಸೇರಿಸಿ',
      iosStep1Prefix: '1. Safari ಟೂಲ್‌ಬಾರ್‌ನಲ್ಲಿ',
      iosStep1Share: 'Share',
      iosStep1Suffix: 'ಬಟನ್ ಒತ್ತಿರಿ.',
      iosStep2: '2. ಕೆಳಗೆ ಸ್ಕ್ರಾಲ್ ಮಾಡಿ "Add to Home Screen" ಒತ್ತಿರಿ.',
      iosStep3: '3. ಮೇಲಿನ ಬಲ ಮೂಲೆಯಲ್ಲಿ "Add" ಟ್ಯಾಪ್ ಮಾಡಿ.',
      gotIt: 'ಸರಿ',
    },
    map: {
      googleMapActive: 'Google Maps ಸಕ್ರಿಯ',
      mapFallbackActive: 'ನಗರ ಗ್ರಿಡ್ ನಕ್ಷೆ',
      searchingFrom: 'ಕೇಂದ್ರ:',
      pins: 'ಪಿನ್‌ಗಳು',
      gpsLive: 'GPS ಲೈವ್',
      voicePin: 'ಧ್ವನಿ ಪ್ರದೇಶ',
      cityPin: 'ನಗರ ಕೇಂದ್ರ',
      center: 'ಕೇಂದ್ರ:',
      allCity: 'ಇಡೀ ನಗರ',
      radiusLabel: (km) => `${km} ಕಿ.ಮೀ`,
      apiKeyMissingTitle: 'ಸಂವಾದಾತ್ಮಕ ನಕ್ಷೆ ಗ್ರಿಡ್ ಸಕ್ರಿಯ',
      apiKeyMissingDesc: 'ಪ್ರೀವ್ಯೂನಲ್ಲಿ Google Maps ಕೀ ಲಭ್ಯವಿಲ್ಲ; ಸ್ಥಳೀಯ ದೂರದ ನಕ್ಷೆ ಬಳಸಲಾಗುತ್ತಿದೆ.',
      you: 'ನೀವು',
      risk: 'ಅಪಾಯ',
      fairBadge: 'ನ್ಯಾಯಯುತ',
      riskBadge: 'ಎಚ್ಚರಿಕೆ',
      plotted: 'ತೋರಿಸಲಾಗಿದೆ',
      busMetro: 'ಬಸ್ / ಮೆಟ್ರೋ',
      walk: 'ನಡಿಗೆ',
      turnByTurn: 'ಮಾರ್ಗಸೂಚಿ',
      inspectJob: 'ಕೆಲಸ ನೋಡಿ',
      directions: 'ದಾರಿ',
      fairRateLegend: 'ನ್ಯಾಯಯುತ ಮತ್ತು ವೆರಿಫೈಡ್',
      belowMarketLegend: 'ಕಡಿಮೆ ಕೂಲಿ',
      safetyAlertLegend: 'ಸುರಕ್ಷತಾ ಎಚ್ಚರಿಕೆ',
    },
    searchGrounding: {
      title: 'ಲೈವ್ ನ್ಯಾಯಯುತ ಕೂಲಿ ದರ',
      badge: 'Google ಹುಡುಕಾಟ',
      subtitle: 'ಇಂದಿನ ಸ್ಥಳೀಯ ದಿನಗೂಲಿ ದರ ಮತ್ತು ಗುತ್ತಿಗೆದಾರರ ಮಾಹಿತಿ ಪರಿಶೀಲಿಸಿ',
      checking: 'ಪರಿಶೀಲಿಸುತ್ತಿದೆ...',
      verifyLive: 'ಲೈವ್ ದರ ಪರಿಶೀಲಿಸಿ',
      placeholder: 'ಉದಾ: ಬೆಂಗಳೂರಿನಲ್ಲಿ ಎಲೆಕ್ಟ್ರಿಷಿಯನ್ ದಿನಗೂಲಿ ಕೇಳಿ',
      fallbackNotice: 'ಲೈವ್ ಹುಡುಕಾಟ ಕಾರ್ಯನಿರತವಾಗಿದೆ — KaamConnect ಪರಿಶೀಲಿತ ದರ ತೋರಿಸಲಾಗುತ್ತಿದೆ.',
      sourcesLabel: 'Google ಹುಡುಕಾಟ ಮೂಲಗಳು:',
      defaultPrompt: (trade, loc, pay) =>
        `${loc}, ಭಾರತದಲ್ಲಿ ${trade} ಇಂದಿನ ದಿನಗೂಲಿ ದರ${pay ? ` (₹${pay}/ದಿನದೊಂದಿಗೆ ಹೋಲಿಕೆ)` : ''}`,
      localBenchmarkReply: (trade, loc, range, pay) =>
        `${loc} ನಲ್ಲಿ ${trade} ಗೆ ಪರಿಶೀಲಿಸಿದ ಮಾರುಕಟ್ಟೆ ದರ: ${range}/ದಿನ.${pay ? ` ನೀಡಿರುವ ಕೂಲಿ ₹${pay}/ದಿನ ಹೋಲಿಕೆಗಾಗಿ ದಾಖಲಾಗಿದೆ.` : ''} ಕೆಲಸ ಆರಂಭಿಸುವ ಮೊದಲು ಯಾವುದೇ ಅಡ್ವಾನ್ಸ್ ಶುಲ್ಕ ನೀಡಬೇಡಿ.`,
    },
    simCall: {
      verifiedTitle: 'ಸುರಕ್ಷಿತ ಕರೆ ಸೇತುವೆ',
      cautionTitle: 'ಎಚ್ಚರಿಕೆ: ಪರಿಶೀಲಿಸದ ಮಾಲೀಕರು',
      directBridge: 'ನೇರ ಕರೆ ಪ್ರೀವ್ಯೂ',
      scriptPreviewLabel: 'ಮಾತನಾಡಲು ಸಿದ್ಧ ಕರೆ ಸ್ಕ್ರಿಪ್ಟ್',
      verifiedScript: (workerName, jobTitle, pay, area) =>
        `ನಮಸ್ಕಾರ, ನಾನು KaamConnect ನಿಂದ ${workerName}. ${area} ನಲ್ಲಿ "${jobTitle}" (₹${pay}/ದಿನ ಲಾಕ್ ಕೂಲಿ) ಕೆಲಸದ ಬಗ್ಗೆ ಕರೆ ಮಾಡುತ್ತಿದ್ದೇನೆ. ನಾನು ಯಾವಾಗ ಬರಬೇಕು?`,
      unverifiedScript: (workerName, jobTitle, area) =>
        `ನಮಸ್ಕಾರ, ನಾನು ${workerName}. ${area} ನಲ್ಲಿ "${jobTitle}" ಗೆ ಬರುವ ಮೊದಲು ದಯವಿಟ್ಟು ದಿನಗೂಲಿಯನ್ನು ಖಚಿತಪಡಿಸಿ — ನಾನು ಯಾವುದೇ ಅಡ್ವಾನ್ಸ್ ಶುಲ್ಕ ನೀಡುವುದಿಲ್ಲ.`,
      callConnected: (phone) => `${phone} ಗೆ ಕರೆ ಸಂಪರ್ಕವಾಗಿದೆ`,
      speakerOn: 'ಸ್ಪೀಕರ್ ಪ್ರೀವ್ಯೂ ಆನ್',
      safePromptTip: 'ಸಲಹೆ: ಸ್ಥಳದ ಗುರುತು ಮತ್ತು ಸಮಯ ಖಚಿತಪಡಿಸಿ. ಎಂದಿಗೂ ಅಡ್ವಾನ್ಸ್ ಹಣ ನೀಡಬೇಡಿ.',
      unverifiedWarning: 'ಎಚ್ಚರಿಕೆ: ಈ ಮಾಲೀಕರು ವೆರಿಫೈಡ್ ಆಗಿಲ್ಲ ಅಥವಾ ಮುಂಗಡ ಹಣ ಕೇಳುತ್ತಿದ್ದಾರೆ. ಹಣ ಕಳುಹಿಸಬೇಡಿ.',
      replayVoice: 'ಸ್ಕ್ರಿಪ್ಟ್ ಕೇಳಿ',
      endCall: 'ಪ್ರೀವ್ಯೂ ಮುಗಿಸಿ',
      dial: 'ನಂಬರ್ ಡಯಲ್ ಮಾಡಿ',
    },
    translatedChat: {
      title: 'ಸ್ವಯಂ-ಅನುವಾದ ಕೆಲಸದ ಚಾಟ್',
      liveTranslationBadge: '6-ಭಾಷೆ ನೇರ ಅನುವಾದ',
      viewingIn: 'ನೋಡುವ ಭಾಷೆ',
      emptyState: 'ಕೆಳಗೆ ಸಂದೇಶ ಕಳುಹಿಸಿ — ಇದು ಕಾರ್ಮಿಕ ಮತ್ತು ಮಾಲೀಕರ ಭಾಷೆಗಳಿಗೆ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಅನುವಾದಗೊಳ್ಳುತ್ತದೆ.',
      roleEmployer: 'ಮಾಲೀಕ',
      roleWorker: 'ಕಾರ್ಮಿಕ',
      originalLabel: 'ಮೂಲ ಸಂದೇಶ',
      placeholder: (langName) => `${langName} ನಲ್ಲಿ ಸಂದೇಶ ಬರೆಯಿರಿ...`,
      send: 'ಕಳುಹಿಸಿ',
      sending: 'ಕಳುಹಿಸಲಾಗುತ್ತಿದೆ...',
      quickPhrases: [
        'ನಾನು ಹೊರಟಿದ್ದೇನೆ, 20 ನಿಮಿಷಗಳಲ್ಲಿ ಸ್ಥಳಕ್ಕೆ ತಲುಪುತ್ತೇನೆ.',
        'ದಯವಿಟ್ಟು ಸ್ಥಳದ ಹತ್ತಿರದ ಸರಿಯಾದ ಗೇಟ್ ಅಥವಾ ಗುರುತು ತಿಳಿಸಿ.',
        'ಕೆಲಸ ಪೂರ್ಣಗೊಂಡಿದೆ. ದಯವಿಟ್ಟು ಚೆಕ್-ಇನ್ ಪರಿಶೀಲಿಸಿ UPI ಪಾವತಿ ಮಾಡಿ.',
        'ಸ್ಥಳದಲ್ಲಿ ಅಗತ್ಯ ಉಪಕರಣಗಳು ಮತ್ತು ಸಾಮಗ್ರಿಗಳು ಸಿದ್ಧವಿವೆಯೇ?',
      ],
    },
    liveVoice: {
      title: 'KaamConnect ಲೈವ್ ಧ್ವನಿ',
      badge: 'Gemini ಲೈವ್ ಆಡಿಯೋ',
      subtitle: (modeLabel, langLabel) => `${modeLabel} · ಭಾಷೆ: ${langLabel}`,
      modeEmployer: 'ಮಾಲೀಕರ ಮೋಡ್',
      modeWorker: 'ಕಾರ್ಮಿಕರ ಮೋಡ್',
      connecting: 'ಲೈವ್ ಧ್ವನಿ ಸಂಪರ್ಕಿಸಲಾಗುತ್ತಿದೆ...',
      listening: 'ನಿಮ್ಮ ಧ್ವನಿ ಕೇಳಲಾಗುತ್ತಿದೆ...',
      speaking: 'ಸಹಾಯಕ ಮಾತನಾಡುತ್ತಿದ್ದಾರೆ...',
      errorStatus: 'ಲೈವ್ ಆಡಿಯೋ ಲಭ್ಯವಿಲ್ಲ — ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ',
      standby: 'ಸಿದ್ಧ — ಮೈಕ್ ಒತ್ತಿ ಅಥವಾ ಟೈಪ್ ಮಾಡಿ',
      fallbackModeTitle: 'ಬ್ರೌಸರ್ ಧ್ವನಿ ಮತ್ತು ಪಠ್ಯ ಬ್ಯಾಕಪ್ ಸಕ್ರಿಯ',
      fallbackTip: 'ಕೆಲಸಗಳನ್ನು ಫಿಲ್ಟರ್ ಮಾಡಲು ಅಥವಾ ಸ್ಕ್ರೀನ್ ಬದಲಾಯಿಸಲು ಮೈಕ್ ಒತ್ತಿ ಅಥವಾ ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ.',
      browserVoiceFallback: 'ಧ್ವನಿ ಉತ್ತರ ಸಕ್ರಿಯ',
      listeningNow: 'ಕೇಳಲಾಗುತ್ತಿದೆ...',
      tapToStart: 'ಮಾತನಾಡಲು ಒತ್ತಿ',
      speakPrompt: 'ಹೀಗೆ ಹೇಳಿ: "BTM Layout ನಲ್ಲಿ ಎಲೆಕ್ಟ್ರಿಷಿಯನ್ ಕೆಲಸ ತೋರಿಸು" ಅಥವಾ "ನನ್ನ ಸ್ಕಿಲ್ ಪಾಸ್‌ಪೋರ್ಟ್ ತೆರೆ"',
      trySaying: 'ಹೀಗೆ ಹೇಳಿ ನೋಡಿ:',
      sample1: 'BTM Layout ನಲ್ಲಿ ಎಲೆಕ್ಟ್ರಿಷಿಯನ್ ಕೆಲಸ ಹುಡುಕು',
      sample2: 'ಯಾವ ಕೆಲಸಕ್ಕೆ ನ್ಯಾಯಯುತ ಸಂಬಳವಿದೆ',
      sample3: 'ನನ್ನ ಸ್ಕಿಲ್ ಪಾಸ್‌ಪೋರ್ಟ್ ತೆರೆ',
      transcriptLabel: 'ನೇರ ಸಂಭಾಷಣೆ',
      youLabel: 'ನೀವು',
      helperLabel: 'KaamConnect AI',
      actionLabel: 'ಆ್ಯಪ್ ಕ್ರಿಯೆ',
      placeholder: 'ಧ್ವನಿ ಆದೇಶ ಅಥವಾ ಪ್ರಶ್ನೆ ಟೈಪ್ ಮಾಡಿ...',
      endVoice: 'ಧ್ವನಿ ಸಹಾಯಕ ಮುಚ್ಚಿ',
    },
  },
  'ta-IN': {
    app: {
      brandSubtitle: 'குரல் வழி வேலை மற்றும் நியாயமான கூலி வலைப்பின்னல்',
      navigationLabel: 'வழிசெலுத்தல்',
      navChat: 'குரல் உதவியாளர்',
      navJobs: 'வேலைகள் & வரைபடம்',
      navPassport: 'திறன் பாஸ்போர்ட்',
      navAlerts: 'அவசர & குழு அறிவிப்புகள்',
      navEmployer: 'முதலாளி பகுதி',
      liveWageProtector: 'சம்பள பாதுகாப்பு & மோசடி தடுப்பு',
      gpsRadiusActive: '5 கி.மீ GPS சுற்றளவு இயக்கம்',
      gpsAreaFallback: 'குரல் / பகுதி மையம்',
      cloudSignedIn: 'கிளவுட் ஒத்திசைவு செயல்பாட்டில்',
      cloudAnonymous: 'உள்ளூர் + விருந்தினர் முறை',
      signOut: 'வெளியேறு',
      signInGoogle: 'Google உள்நுழைவு',
      signingIn: 'உள்நுழைகிறது...',
      workerModeBtn: 'தொழிலாளி',
      employerModeBtn: 'முதலாளி',
      liveVoice: 'நேரலை குரல்',
      verifiedJobsCount: 'சரிபார்க்கப்பட்டது',
      headerWorkerSub: 'குரல் வழி வேலை தேடல், நியாயமான சம்பளம் & திறன் பாஸ்போர்ட்',
      headerEmployerSub: 'KYC சரிபார்ப்பு, வேலை பதிவிடல், வருகை & UPI பணம் செலுத்தல்',
      workerBannerShort: 'நியாயமான வேலைகள்',
      employerBannerShort: 'சரிபார்க்கப்பட்ட பணி',
      stepPrefix: 'படி',
      stepChat: 'குரல் தேடல்',
      stepJobs: 'வேலை & வரைபடம்',
      stepTrust: 'நம்பிக்கை ஆய்வு',
      stepConfirmed: 'சம்பளம் லாக்',
      stepPassport: 'திறன் பாஸ்போர்ட்',
      stepAlerts: 'அறிவிப்பு & குழு',
      stepEmployer: 'முதலாளி பகுதி',
      navBottomChat: 'குரல் AI',
      navBottomJobs: 'வேலை',
      navBottomPassport: 'பாஸ்போர்ட்',
      navBottomAlerts: 'அறிவிப்பு',
      navBottomHire: 'ஆள் எடுப்பு',
      qrModalTitle: 'சரிபார்க்கப்பட்ட திறன் பாஸ்போர்ட்',
      qrModalVerifiedLabel: 'பொது QR சரிபார்ப்பு பதிவு',
      qrVerifiedJobs: 'சரிபார்க்கப்பட்ட வேலைகள்',
      qrTotalVerified: 'சரிபார்க்கப்பட்ட வருமானம்',
      qrAiVerifiedWork: 'AI-சரிபார்த்த வேலை',
      qrPassportStatus: 'பாஸ்போர்ட் நிலை',
      qrActiveVerified: 'செயலில் & சரிபார்க்கப்பட்டது',
      qrScanNote: 'KaamConnect கிளவுட் வழியாக தொழிலாளியின் திறன் பாஸ்போர்ட் QR குறியீட்டில் இருந்து ஸ்கேன் செய்யப்பட்டது.',
      qrClose: 'மூடு',
    },
    toasts: {
      signedIn: (name) => `${name} ஆக உள்நுழைந்தீர்கள். கிளவுட் ஒத்திசைவு செயல்பாட்டில் உள்ளது!`,
      signInFailed: 'முன்னோட்டத்தில் Google உள்நுழைவு இல்லை. விருந்தினர் முறை செயலில் உள்ளது.',
      signedOut: 'வெளியேறியது.',
      gpsGranted: 'GPS இயக்கப்பட்டது! Google Maps-ல் 5 கி.மீ சுற்றளவு வேலைகள் காட்டப்படுகின்றன.',
      gpsSkipped: 'GPS தவிர்க்கப்பட்டது. குரல் அல்லது தட்டச்சு மூலம் பகுதியை உள்ளிடவும்.',
      jobsRefreshed: 'அருகிலுள்ள வேலைகள் மற்றும் முதலாளி மதிப்பீடுகள் புதுப்பிக்கப்பட்டன.',
      jobAccepted: (title, pay) => `"${title}" ஏற்கப்பட்டது! தினசரி கூலி ₹${pay}/நாள் லாக் செய்யப்பட்டது.`,
      teamConfirmed: (count, title) => `"${title}" வேலைக்கு ${count} பேர் குழு உறுதியானது! கூலி லாக் ஆனது.`,
      complaintFiled: (employer) => `புகார் பதிவு செய்யப்பட்டது! "${employer}" கணக்கு KaamConnect-ல் தடை செய்யப்பட்டது.`,
      checkInSubmitted: (otp) => `தள வருகை பதிவு ஆனது! முதலாளியிடம் OTP ${otp} பகிரவும்.`,
      checkInVerified: 'GPS மற்றும் OTP மூலம் தொழிலாளி வருகை உறுதிசெய்யப்பட்டது!',
      upiPaid: (txnId, pay) => `₹${pay} UPI பணம் (${txnId}) பதிவு செய்யப்பட்டது. ரசீது சேமிக்கப்பட்டது!`,
      jobPosted: (title, city, isFair) =>
        isFair
          ? `${city}-ல் "${title}" நியாயமான கூலி முத்திரையுடன் பதிவிடப்பட்டது.`
          : `${city}-ல் "${title}" பதிவிடப்பட்டது (சந்தையை விட குறைவான கூலி என குறிக்கப்பட்டது).`,
      inviteSent: (worker, jobTitle) => `"${jobTitle}" வேலைக்காக ${worker}-க்கு முன்னுரிமை அழைப்பு அனுப்பப்பட்டது.`,
      liveSwitchedLanguage: (label) => `மொழி ${label}-க்கு மாற்றப்பட்டது`,
      liveSwitchedEmployer: 'முதலாளி முறைக்கு மாற்றப்பட்டது',
      liveSwitchedWorker: 'தொழிலாளி முறைக்கு மாற்றப்பட்டது',
      liveOpenedPassport: 'உங்கள் திறன் பாஸ்போர்ட் திறக்கப்பட்டது',
      liveOpenedAlerts: 'அவசர & குழு அறிவிப்புகள் திறக்கப்பட்டன',
      liveOpenedJobs: 'வேலைகள் & வரைபடம் திறக்கப்பட்டது',
      liveOpenedChat: 'குரல் உதவியாளர் திறக்கப்பட்டது',
      liveCalling: (employer, phone) => `${employer} (${phone})-க்கு அழைக்கப்படுகிறது...`,
      liveCannotAutoAccept: (employer) => `${employer} ஆபத்தானவர் என குறிக்கப்பட்டுள்ளார். ஏற்கும் முன் எச்சரிக்கையைப் பார்க்கவும்.`,
      voiceDetectedLanguage: (label) => `மொழி தானாக ${label}-க்கு மாற்றப்பட்டது`,
      loadingPassport: 'சரிபார்க்கப்பட்ட திறன் பாஸ்போர்ட் ஏற்றப்படுகிறது...',
      passportNotFound: 'கிளவுட் பதிவேட்டில் பாஸ்போர்ட் தகவல் கிடைக்கவில்லை.',
      passportLoadError: 'தற்போது பொது பாஸ்போர்ட்டை ஏற்ற முடியவில்லை.',
    },
    coPilot: {
      title: 'குரல் துணை',
      voiceOn: 'குரல் ஆன்',
      muted: 'மியூட்',
      replayVoice: 'மீண்டும் கேள்',
      stepChat: 'குரல் தேடல்',
      stepGps: 'GPS சுற்றளவு',
      stepJobs: 'அருகிலுள்ள வேலைகள்',
      stepTrust: 'முதலாளி ஆய்வு',
      stepConfirmed: 'சம்பளம் லாக்',
      stepPassport: 'திறன் பாஸ்போர்ட்',
      stepAlerts: 'அறிவிப்பு & குழு',
      stepEmployer: 'முதலாளி முறை',
    },
    pwa: {
      offlineBanner: 'ஆஃப்லைன் முறை — சேமித்த வேலைகள் & திறன் பாஸ்போர்ட் கிடைக்கும்',
      installApp: 'செயலியை நிறுவு',
      install: 'நிறுவு',
      iosModalTitle: 'KaamConnect நிறுவுக',
      iosModalSubtitle: 'ஆஃப்லைன் பயன்பாட்டிற்கு முகப்புத் திரையில் சேர்க்கவும்',
      iosStep1Prefix: '1. Safari கருவிப்பட்டியில்',
      iosStep1Share: 'Share',
      iosStep1Suffix: 'பொத்தானைத் தட்டவும்.',
      iosStep2: '2. கீழே சென்று "Add to Home Screen" தட்டவும்.',
      iosStep3: '3. மேல் வலது மூலையில் "Add" தட்டவும்.',
      gotIt: 'புரிந்தது',
    },
    map: {
      googleMapActive: 'Google Maps செயலில்',
      mapFallbackActive: 'நகர வரைபட கட்டம்',
      searchingFrom: 'மையம்:',
      pins: 'குறிகள்',
      gpsLive: 'GPS நேரலை',
      voicePin: 'குரல் பகுதி',
      cityPin: 'நகர மையம்',
      center: 'மையம்:',
      allCity: 'முழு நகரம்',
      radiusLabel: (km) => `${km} கி.மீ`,
      apiKeyMissingTitle: 'வரைபட கட்டம் செயலில்',
      apiKeyMissingDesc: 'முன்னோட்டத்தில் Google Maps விசை இல்லை; உள்ளூர் தூர வரைபடம் காட்டப்படுகிறது.',
      you: 'நீங்கள்',
      risk: 'ஆபத்து',
      fairBadge: 'நியாயம்',
      riskBadge: 'எச்சரிக்கை',
      plotted: 'காட்டப்பட்டது',
      busMetro: 'பஸ் / மெட்ரோ',
      walk: 'நடை',
      turnByTurn: 'வழிகாட்டி',
      inspectJob: 'வேலை பார்',
      directions: 'வழி',
      fairRateLegend: 'நியாயம் & சரிபார்த்தது',
      belowMarketLegend: 'குறைந்த கூலி',
      safetyAlertLegend: 'பாதுகாப்பு எச்சரிக்கை',
    },
    searchGrounding: {
      title: 'நேரலை நியாயமான கூலி விகிதம்',
      badge: 'Google தேடல்',
      subtitle: 'உள்ளூர் தினசரி கூலி விகிதம் மற்றும் ஒப்பந்ததாரர் தகவல்களைச் சரிபார்க்கவும்',
      checking: 'சரிபார்க்கிறது...',
      verifyLive: 'நேரலை விகிதம் பார்',
      placeholder: 'எ.கா: சென்னையில் எலக்ட்ரீஷியன் தினசரி சம்பளம்',
      fallbackNotice: 'நேரலை தேடல் பிஸியாக உள்ளது — KaamConnect சரிபார்க்கப்பட்ட விகிதம் காட்டப்படுகிறது.',
      sourcesLabel: 'Google தேடல் ஆதாரங்கள்:',
      defaultPrompt: (trade, loc, pay) =>
        `${loc}, இந்தியாவில் ${trade} இன்றைய தினசரி கூலி${pay ? ` (₹${pay}/நாளுடன் ஒப்பீடு)` : ''}`,
      localBenchmarkReply: (trade, loc, range, pay) =>
        `${loc}-ல் ${trade} வேலைக்கான சரிபார்க்கப்பட்ட சந்தை விகிதம்: ${range}/நாள்.${pay ? ` வழங்கப்படும் சம்பளம் ₹${pay}/நாள் ஒப்பீட்டிற்குப் பதிவு செய்யப்பட்டுள்ளது.` : ''} வேலை தொடங்குவதற்கு முன் முன்பணம் கொடுக்காதீர்கள்.`,
    },
    simCall: {
      verifiedTitle: 'பாதுகாப்பான அழைப்பு பாலம்',
      cautionTitle: 'எச்சரிக்கை: சரிபார்க்கப்படாத முதலாளி',
      directBridge: 'நேரடி அழைப்பு முன்னோட்டம்',
      scriptPreviewLabel: 'பேசுவதற்கான அழைப்பு உரை',
      verifiedScript: (workerName, jobTitle, pay, area) =>
        `வணக்கம், நான் KaamConnect-ல் இருந்து ${workerName} பேசுகிறேன். ${area}-ல் "${jobTitle}" (₹${pay}/நாள் லாக் கூலி) வேலைக்காக அழைக்கிறேன். எப்போது தளத்திற்கு வர வேண்டும்?`,
      unverifiedScript: (workerName, jobTitle, area) =>
        `வணக்கம், நான் ${workerName}. ${area}-ல் "${jobTitle}" வேலைக்கு வருவதற்கு முன் தினசரி சம்பளத்தை உறுதி செய்யவும் — நான் எந்த முன்பணமும் செலுத்த மாட்டேன்.`,
      callConnected: (phone) => `${phone} எண்ணுடன் இணைக்கப்பட்டது`,
      speakerOn: 'ஸ்பீக்கர் முன்னோட்டம் ஆன்',
      safePromptTip: 'குறிப்பு: இடத்தின் அடையாளத்தையும் நேரத்தையும் உறுதி செய்யவும். முன்பணம் தர வேண்டாம்.',
      unverifiedWarning: 'எச்சரிக்கை: இந்த முதலாளி சரிபார்க்கப்படவில்லை அல்லது முன்பணம் கேட்கிறார். பணம் அனுப்பாதீர்கள்.',
      replayVoice: 'உரையைக் கேள்',
      endCall: 'முன்னோட்டத்தை முடி',
      dial: 'எண்ணை அழை',
    },
    translatedChat: {
      title: 'தானியங்கி மொழிபெயர்ப்பு வேலை உரையாடல்',
      liveTranslationBadge: '6-மொழி நேரலை மொழிபெயர்ப்பு',
      viewingIn: 'காணும் மொழி',
      emptyState: 'கீழே செய்தி அனுப்பவும் — தொழிலாளி மற்றும் முதலாளி மொழிகளுக்கு தானாக மொழிபெயர்க்கப்படும்.',
      roleEmployer: 'முதலாளி',
      roleWorker: 'தொழிலாளி',
      originalLabel: 'அசல் செய்தி',
      placeholder: (langName) => `${langName}-ல் செய்தி தட்டச்சு செய்யவும்...`,
      send: 'அனுப்பு',
      sending: 'அனுப்புகிறது...',
      quickPhrases: [
        'நான் கிளம்பிவிட்டேன், 20 நிமிடத்தில் இடத்திற்கு வந்துவிடுவேன்.',
        'இடத்திற்கு அருகிலுள்ள சரியான கேட் அல்லது அடையாளத்தைத் தெரிவிக்கவும்.',
        'வேலை முடிந்துவிட்டது. வருகையை உறுதி செய்து UPI மூலம் பணம் அனுப்பவும்.',
        'வேலை இடத்தில் கருவிகள் மற்றும் பொருட்கள் தயாராக உள்ளதா?',
      ],
    },
    liveVoice: {
      title: 'KaamConnect நேரலை குரல்',
      badge: 'Gemini நேரலை ஆடியோ',
      subtitle: (modeLabel, langLabel) => `${modeLabel} · மொழி: ${langLabel}`,
      modeEmployer: 'முதலாளி முறை',
      modeWorker: 'தொழிலாளி முறை',
      connecting: 'நேரலை குரல் இணைகிறது...',
      listening: 'உங்கள் குரலைக் கேட்கிறது...',
      speaking: 'உதவியாளர் பேசுகிறார்...',
      errorStatus: 'நேரலை ஆடியோ இல்லை — கீழே தட்டச்சு செய்க',
      standby: 'தயார் — மைக் தட்டவும் அல்லது எழுதவும்',
      fallbackModeTitle: 'உலாவி குரல் & எழுத்து மாற்று இயக்கம்',
      fallbackTip: 'வேலைகளை வடிகட்ட அல்லது திரை மாற்ற மைக் தட்டவும் அல்லது கீழே எழுதவும்.',
      browserVoiceFallback: 'குரல் பதில் செயலில்',
      listeningNow: 'கேட்கிறது...',
      tapToStart: 'பேசத் தட்டவும்',
      speakPrompt: 'சொல்லுங்கள்: "BTM Layout எலக்ட்ரீஷியன் வேலை காட்டு" அல்லது "திறன் பாஸ்போர்ட் திற"',
      trySaying: 'இப்படி சொல்லிப் பாருங்கள்:',
      sample1: 'BTM Layout எலக்ட்ரீஷியன் வேலை தேடு',
      sample2: 'எந்த வேலைக்கு நியாயமான சம்பளம் உள்ளது',
      sample3: 'என் திறன் பாஸ்போர்ட் திற',
      transcriptLabel: 'நேரலை உரையாடல்',
      youLabel: 'நீங்கள்',
      helperLabel: 'KaamConnect AI',
      actionLabel: 'செயலி செயல்',
      placeholder: 'குரல் கட்டளை அல்லது கேள்வி எழுதுங்கள்...',
      endVoice: 'குரல் உதவியாளரை மூடு',
    },
  },
  'te-IN': {
    app: {
      brandSubtitle: 'వాయిస్ ఆధారిత పని & న్యాయమైన వేతన నెట్‌వర్క్',
      navigationLabel: 'నావిగేషన్',
      navChat: 'వాయిస్ అసిస్టెంట్',
      navJobs: 'పనులు & మ్యాప్',
      navPassport: 'స్కిల్ పాస్‌పోర్ట్',
      navAlerts: 'అత్యవసర & టీమ్ అలర్ట్‌లు',
      navEmployer: 'యజమాని కన్సోల్',
      liveWageProtector: 'వేతన లాక్-ఇన్ & మోసం రక్షణ',
      gpsRadiusActive: '5 కి.మీ GPS పరిధి సక్రియం',
      gpsAreaFallback: 'వాయిస్ / ప్రాంత కేంద్రం',
      cloudSignedIn: 'క్లౌడ్ సింక్ సక్రియం',
      cloudAnonymous: 'లోకల్ + గెస్ట్ మోడ్',
      signOut: 'సైన్ అవుట్',
      signInGoogle: 'Google సైన్-ఇన్',
      signingIn: 'సైన్ ఇన్ అవుతోంది...',
      workerModeBtn: 'కార్మికుడు',
      employerModeBtn: 'యజమాని',
      liveVoice: 'లైవ్ వాయిస్',
      verifiedJobsCount: 'వెరిఫైడ్',
      headerWorkerSub: 'మాట్లాడి పని వెతకండి, న్యాయమైన వేతనం & స్కిల్ పాస్‌పోర్ట్',
      headerEmployerSub: 'KYC వెరిఫై చేయండి, పనులు పోస్ట్ చేయండి, చెక్-ఇన్ & UPI చెల్లింపు చేయండి',
      workerBannerShort: 'న్యాయమైన పనులు',
      employerBannerShort: 'వెరిఫైడ్ నియామకం',
      stepPrefix: 'దశ',
      stepChat: 'వాయిస్ శోధన',
      stepJobs: 'పనులు & మ్యాప్',
      stepTrust: 'నమ్మకం తనిఖీ',
      stepConfirmed: 'వేతనం లాక్',
      stepPassport: 'స్కిల్ పాస్‌పోర్ట్',
      stepAlerts: 'అలర్ట్ & టీమ్',
      stepEmployer: 'యజమాని కన్సోల్',
      navBottomChat: 'వాయిస్ AI',
      navBottomJobs: 'పనులు',
      navBottomPassport: 'పాస్‌పోర్ట్',
      navBottomAlerts: 'అలర్ట్',
      navBottomHire: 'నియామకం',
      qrModalTitle: 'వెరిఫైడ్ స్కిల్ పాస్‌పోర్ట్',
      qrModalVerifiedLabel: 'పబ్లిక్ QR వెరిఫికేషన్ రికార్డ్',
      qrVerifiedJobs: 'వెరిఫైడ్ పనులు',
      qrTotalVerified: 'వెరిఫైడ్ సంపాదన',
      qrAiVerifiedWork: 'AI-వెరిఫైడ్ పని',
      qrPassportStatus: 'పాస్‌పోర్ట్ స్థితి',
      qrActiveVerified: 'యాక్టివ్ & వెరిఫైడ్',
      qrScanNote: 'KaamConnect క్లౌడ్ ద్వారా కార్మికుని స్కిల్ పాస్‌పోర్ట్ QR కోడ్ నుండి నేరుగా స్కాన్ చేయబడింది.',
      qrClose: 'మూసివేయండి',
    },
    toasts: {
      signedIn: (name) => `${name} గా సైన్ ఇన్ అయ్యారు. క్లౌడ్ సింక్ సక్రియమైంది!`,
      signInFailed: 'ప్రీవ్యూలో Google సైన్-ఇన్ అందుబాటులో లేదు. గెస్ట్ మోడ్ సక్రియమైంది.',
      signedOut: 'సైన్ అవుట్ అయ్యారు.',
      gpsGranted: 'GPS సక్రియమైంది! Google Maps లో 5 కి.మీ లోపల పనులు చూపబడుతున్నాయి.',
      gpsSkipped: 'GPS వదిలివేయబడింది. వెతకడానికి వాయిస్ ఉపయోగించండి లేదా ప్రాంతం టైప్ చేయండి.',
      jobsRefreshed: 'సమీప పనులు మరియు యజమాని ట్రస్ట్ స్కోర్‌లు అప్‌డేట్ చేయబడ్డాయి.',
      jobAccepted: (title, pay) => `"${title}" అంగీకరించబడింది! రోజువారీ వేతనం ₹${pay}/రోజుకు లాక్ అయింది.`,
      teamConfirmed: (count, title) => `"${title}" కోసం ${count} మంది టీమ్ ఖరారైంది! వేతనాలు లాక్ అయ్యాయి.`,
      complaintFiled: (employer) => `ఫిర్యాదు నమోదైంది! "${employer}" ఖాతాను KaamConnect నుండి బ్యాన్ చేయడం జరిగింది.`,
      checkInSubmitted: (otp) => `సైట్ చెక్-ఇన్ సమర్పించబడింది! యజమానికి OTP ${otp} చెప్పండి.`,
      checkInVerified: 'GPS మరియు OTP ద్వారా కార్మికుడి రాక ధృవీకరించబడింది!',
      upiPaid: (txnId, pay) => `₹${pay} UPI చెల్లింపు (${txnId}) నమోదైంది. రసీదు సింక్ అయింది!`,
      jobPosted: (title, city, isFair) =>
        isFair
          ? `${city} లో "${title}" న్యాయమైన వేతన బ్యాడ్జ్‌తో పోస్ట్ చేయబడింది.`
          : `${city} లో "${title}" పోస్ట్ చేయబడింది (మార్కెట్ కంటే తక్కువ వేతనంగా గుర్తించబడింది).`,
      inviteSent: (worker, jobTitle) => `"${jobTitle}" కోసం ${worker} కు ప్రాధాన్యత ఆహ్వానం పంపబడింది.`,
      liveSwitchedLanguage: (label) => `భాష ${label} కు మార్చబడింది`,
      liveSwitchedEmployer: 'యజమాని మోడ్‌కు మార్చబడింది',
      liveSwitchedWorker: 'కార్మికుడి మోడ్‌కు మార్చబడింది',
      liveOpenedPassport: 'మీ స్కిల్ పాస్‌పోర్ట్ తెరవబడింది',
      liveOpenedAlerts: 'అత్యవసర & టీమ్ అలర్ట్‌లు తెరవబడ్డాయి',
      liveOpenedJobs: 'పనులు & మ్యాప్ తెరవబడింది',
      liveOpenedChat: 'వాయిస్ అసిస్టెంట్ తెరవబడింది',
      liveCalling: (employer, phone) => `${employer} (${phone}) కు కాల్ చేస్తోంది...`,
      liveCannotAutoAccept: (employer) => `${employer} రిస్క్‌గా గుర్తించబడింది. అంగీకరించే ముందు హెచ్చరిక చూడండి.`,
      voiceDetectedLanguage: (label) => `భాష ఆటోమేటిక్‌గా ${label} కు మారింది`,
      loadingPassport: 'వెరిఫైడ్ స్కిల్ పాస్‌పోర్ట్ లోడ్ అవుతోంది...',
      passportNotFound: 'క్లౌడ్ డైరెక్టరీలో పాస్‌పోర్ట్ రికార్డ్ కనుగొనబడలేదు.',
      passportLoadError: 'ప్రస్తుతం పబ్లిక్ పాస్‌పోర్ట్ లోడ్ చేయలేకపోయాము.',
    },
    coPilot: {
      title: 'వాయిస్ కో-పైలట్',
      voiceOn: 'వాయిస్ ఆన్',
      muted: 'మ్యూట్',
      replayVoice: 'మళ్ళీ వినండి',
      stepChat: 'వాయిస్ శోధన',
      stepGps: 'GPS పరిధి',
      stepJobs: 'సమీప పనులు',
      stepTrust: 'యజమాని తనిఖీ',
      stepConfirmed: 'వేతనం లాక్',
      stepPassport: 'స్కిల్ పాస్‌పోర్ట్',
      stepAlerts: 'అలర్ట్ & టీమ్',
      stepEmployer: 'యజమాని మోడ్',
    },
    pwa: {
      offlineBanner: 'ఆఫ్‌లైన్ మోడ్ — సేవ్ చేసిన పనులు & స్కిల్ పాస్‌పోర్ట్ అందుబాటులో ఉన్నాయి',
      installApp: 'యాప్ ఇన్‌స్టాల్ చేయండి',
      install: 'ఇన్‌స్టాల్',
      iosModalTitle: 'KaamConnect ఇన్‌స్టాల్ చేయండి',
      iosModalSubtitle: 'ఆఫ్‌లైన్ వినియోగం కోసం హోమ్ స్క్రీన్‌కు జోడించండి',
      iosStep1Prefix: '1. Safari టూల్‌బార్‌లో',
      iosStep1Share: 'Share',
      iosStep1Suffix: 'బటన్ నొక్కండి.',
      iosStep2: '2. క్రిందికి స్క్రోల్ చేసి "Add to Home Screen" నొక్కండి.',
      iosStep3: '3. పై కుడి మూలలో "Add" నొక్కండి.',
      gotIt: 'అర్థమైంది',
    },
    map: {
      googleMapActive: 'Google Maps సక్రియం',
      mapFallbackActive: 'సిటీ గ్రిడ్ మ్యాప్',
      searchingFrom: 'కేంద్రం:',
      pins: 'పిన్‌లు',
      gpsLive: 'GPS లైవ్',
      voicePin: 'వాయిస్ ప్రాంతం',
      cityPin: 'నగర కేంద్రం',
      center: 'కేంద్రం:',
      allCity: 'నగరమంతా',
      radiusLabel: (km) => `${km} కి.మీ`,
      apiKeyMissingTitle: 'ఇంటరాక్టివ్ మ్యాప్ గ్రిడ్ సక్రియం',
      apiKeyMissingDesc: 'ప్రీవ్యూలో Google Maps కీ అందుబాటులో లేదు; స్థానిక దూర మ్యాప్ ఉపయోగించబడుతోంది.',
      you: 'మీరు',
      risk: 'రిస్క్',
      fairBadge: 'న్యాయం',
      riskBadge: 'హెచ్చరిక',
      plotted: 'చూపబడినవి',
      busMetro: 'బస్సు / మెట్రో',
      walk: 'నడక',
      turnByTurn: 'మార్గదర్శి',
      inspectJob: 'పని చూడండి',
      directions: 'దిశలు',
      fairRateLegend: 'న్యాయమైన & వెరిఫైడ్',
      belowMarketLegend: 'తక్కువ వేతనం',
      safetyAlertLegend: 'భద్రతా హెచ్చరిక',
    },
    searchGrounding: {
      title: 'లైవ్ న్యాయమైన వేతన రేటు',
      badge: 'Google శోధన',
      subtitle: 'తాజా స్థానిక రోజువారీ వేతన రేట్లు మరియు కాంట్రాక్టర్ సమాచారం తనిఖీ చేయండి',
      checking: 'తనిఖీ చేస్తోంది...',
      verifyLive: 'లైవ్ రేటు చూడండి',
      placeholder: 'ఉదా: హైదరాబాద్‌లో ఎలక్ట్రీషియన్ రోజువారీ వేతనం',
      fallbackNotice: 'లైవ్ శోధన బిజీగా ఉంది — KaamConnect వెరిఫైడ్ స్థానిక రేటు చూపబడుతోంది.',
      sourcesLabel: 'Google శోధన మూలాలు:',
      defaultPrompt: (trade, loc, pay) =>
        `${loc}, భారతదేశంలో ${trade} ప్రస్తుత రోజువారీ వేతనం${pay ? ` (₹${pay}/రోజుతో పోలిక)` : ''}`,
      localBenchmarkReply: (trade, loc, range, pay) =>
        `${loc} లో ${trade} కోసం వెరిఫైడ్ మార్కెట్ రేటు: ${range}/రోజు.${pay ? ` ఆఫర్ చేసిన వేతనం ₹${pay}/రోజు పోలిక కోసం నమోదైంది.` : ''} పని ప్రారంభించే ముందు అడ్వాన్స్ ఫీజు చెల్లించవద్దు.`,
    },
    simCall: {
      verifiedTitle: 'సురక్షిత కాల్ బ్రిడ్జ్',
      cautionTitle: 'జాగ్రత్త: వెరిఫై చేయని యజమాని',
      directBridge: 'డైరెక్ట్ కాల్ ప్రీవ్యూ',
      scriptPreviewLabel: 'మాట్లాడటానికి కాల్ స్క్రిప్ట్',
      verifiedScript: (workerName, jobTitle, pay, area) =>
        `నమస్తే, నేను KaamConnect నుండి ${workerName}. ${area} లో "${jobTitle}" (₹${pay}/రోజు లాక్ వేతనం) కోసం కాల్ చేస్తున్నాను. నేను ఎప్పుడు రావాలి?`,
      unverifiedScript: (workerName, jobTitle, area) =>
        `నమస్తే, నేను ${workerName}. ${area} లో "${jobTitle}" పనికి రావడానికి ముందు రోజువారీ వేతనం ఖాయం చేయండి — నేను ఎలాంటి అడ్వాన్స్ ఫీజు చెల్లించను.`,
      callConnected: (phone) => `${phone} కు కాల్ కనెక్ట్ అయింది`,
      speakerOn: 'స్పీకర్ ప్రీవ్యూ ఆన్',
      safePromptTip: 'సూచన: స్థలం మరియు సమయం నిర్ధారించుకోండి. ఎప్పుడూ అడ్వాన్స్ డబ్బు ఇవ్వకండి.',
      unverifiedWarning: 'హెచ్చరిక: ఈ యజమాని వెరిఫై చేయబడలేదు లేదా అడ్వాన్స్ అడుగుతున్నారు. డబ్బు పంపవద్దు.',
      replayVoice: 'స్క్రిప్ట్ వినండి',
      endCall: 'ప్రీవ్యూ ముగించు',
      dial: 'నంబర్ డయల్ చేయి',
    },
    translatedChat: {
      title: 'ఆటో-అనువాద పని చాట్',
      liveTranslationBadge: '6-భాషల లైవ్ అనువాదం',
      viewingIn: 'చూసే భాష',
      emptyState: 'క్రింద సందేశం పంపండి — ఇది కార్మికుడు మరియు యజమాని భాషల మధ్య ఆటోమేటిక్‌గా అనువాదమవుతుంది.',
      roleEmployer: 'యజమాని',
      roleWorker: 'కార్మికుడు',
      originalLabel: 'అసలు సందేశం',
      placeholder: (langName) => `${langName} లో సందేశం టైప్ చేయండి...`,
      send: 'పంపండి',
      sending: 'పంపుతోంది...',
      quickPhrases: [
        'నేను బయలుదేరాను, 20 నిమిషాల్లో సైట్‌కు చేరుకుంటాను.',
        'దయచేసి సైట్ దగ్గర ఉన్న సరైన గేట్ లేదా ల్యాండ్‌మార్క్ చెప్పండి.',
        'పని పూర్తయింది. దయచేసి చెక్-ఇన్ వెరిఫై చేసి UPI ద్వారా చెల్లించండి.',
        'సైట్‌లో అవసరమైన టూల్స్ మరియు మెటీరియల్స్ సిద్ధంగా ఉన్నాయా?',
      ],
    },
    liveVoice: {
      title: 'KaamConnect లైవ్ వాయిస్',
      badge: 'Gemini లైవ్ ఆడియో',
      subtitle: (modeLabel, langLabel) => `${modeLabel} · భాష: ${langLabel}`,
      modeEmployer: 'యజమాని మోడ్',
      modeWorker: 'కార్మికుడి మోడ్',
      connecting: 'లైవ్ వాయిస్ కనెక్ట్ అవుతోంది...',
      listening: 'మీ మాట వింటోంది...',
      speaking: 'అసిస్టెంట్ మాట్లాడుతున్నారు...',
      errorStatus: 'లైవ్ ఆడియో అందుబాటులో లేదు — క్రింద టైప్ చేయండి',
      standby: 'సిద్ధం — మైక్ నొక్కండి లేదా టైప్ చేయండి',
      fallbackModeTitle: 'బ్రౌజర్ వాయిస్ & టెక్స్ట్ బ్యాకప్ సక్రియం',
      fallbackTip: 'పనులను ఫిల్టర్ చేయడానికి లేదా స్క్రీన్ మార్చడానికి మైక్ నొక్కండి లేదా క్రింద టైప్ చేయండి.',
      browserVoiceFallback: 'వాయిస్ సమాధానం సక్రియం',
      listeningNow: 'వింటోంది...',
      tapToStart: 'మాట్లాడటానికి నొక్కండి',
      speakPrompt: 'చెప్పండి: "BTM Layout ఎలక్ట్రీషియన్ పని చూపించు" లేదా "నా స్కిల్ పాస్‌పోర్ట్ తెరువు"',
      trySaying: 'ఇలా చెప్పి చూడండి:',
      sample1: 'BTM Layout లో ఎలక్ట్రీషియన్ పనులు వెతుకు',
      sample2: 'ఏ పనికి న్యాయమైన వేతనం ఉంది',
      sample3: 'నా స్కిల్ పాస్‌పోర్ట్ తెరువు',
      transcriptLabel: 'లైవ్ సంభాషణ',
      youLabel: 'మీరు',
      helperLabel: 'KaamConnect AI',
      actionLabel: 'యాప్ చర్య',
      placeholder: 'వాయిస్ ఆదేశం లేదా ప్రశ్న టైప్ చేయండి...',
      endVoice: 'వాయిస్ అసిస్టెంట్ మూసివేయండి',
    },
  },
  'mr-IN': {
    app: {
      brandSubtitle: 'आवाजाद्वारे काम आणि योग्य मजुरी नेटवर्क',
      navigationLabel: 'नेव्हिगेशन',
      navChat: 'व्हॉइस सहाय्यक',
      navJobs: 'कामे आणि नकाशा',
      navPassport: 'स्किल पासपोर्ट',
      navAlerts: 'तातडीचे आणि टीम अलर्ट',
      navEmployer: 'मालक कन्सोल',
      liveWageProtector: 'मजुरी लॉक-इन आणि फसवणूक सुरक्षा',
      gpsRadiusActive: '5 किमी GPS परिघ सक्रिय',
      gpsAreaFallback: 'आवाज / परिसर केंद्र',
      cloudSignedIn: 'क्लाउड सिंक सक्रिय',
      cloudAnonymous: 'लोकल + गेस्ट मोड',
      signOut: 'साइन आउट',
      signInGoogle: 'Google साइन-इन',
      signingIn: 'साइन इन होत आहे...',
      workerModeBtn: 'कामगार',
      employerModeBtn: 'मालक',
      liveVoice: 'लाइव्ह आवाज',
      verifiedJobsCount: 'व्हेरिफाइड',
      headerWorkerSub: 'बोलून काम शोधा, योग्य मजुरी सुरक्षा आणि स्किल पासपोर्ट',
      headerEmployerSub: 'KYC तपासा, योग्य मजुरीचे काम पोस्ट करा, चेक-इन आणि UPI पेमेंट करा',
      workerBannerShort: 'योग्य मजुरी कामे',
      employerBannerShort: 'व्हेरिफाइड भरती',
      stepPrefix: 'टप्पा',
      stepChat: 'व्हॉइस शोध',
      stepJobs: 'कामे आणि नकाशा',
      stepTrust: 'विश्वास तपासणी',
      stepConfirmed: 'मजुरी लॉक',
      stepPassport: 'स्किल पासपोर्ट',
      stepAlerts: 'अलर्ट आणि टीम',
      stepEmployer: 'मालक कन्सोल',
      navBottomChat: 'व्हॉइस AI',
      navBottomJobs: 'कामे',
      navBottomPassport: 'पासपोर्ट',
      navBottomAlerts: 'अलर्ट',
      navBottomHire: 'भरती',
      qrModalTitle: 'व्हेरिफाइड स्किल पासपोर्ट',
      qrModalVerifiedLabel: 'सार्वजनिक QR पडताळणी नोंद',
      qrVerifiedJobs: 'सत्यापित कामे',
      qrTotalVerified: 'सत्यापित कमाई',
      qrAiVerifiedWork: 'AI-तपासलेले काम',
      qrPassportStatus: 'पासपोर्ट स्थिती',
      qrActiveVerified: 'सक्रिय आणि व्हेरिफाइड',
      qrScanNote: 'KaamConnect क्लाउडद्वारे कामगाराच्या स्किल पासपोर्ट QR कोडवरून थेट स्कॅन केले.',
      qrClose: 'बंद करा',
    },
    toasts: {
      signedIn: (name) => `${name} म्हणून साइन इन यशस्वी. क्लाउड सिंक सक्रिय आहे!`,
      signInFailed: 'प्रीव्ह्यूमध्ये Google साइन-इन उपलब्ध नाही. गेस्ट मोड सक्रिय आहे.',
      signedOut: 'साइन आउट झाले.',
      gpsGranted: 'GPS सक्रिय! Google Maps वर 5 किमी परिघातील कामे दिसत आहेत.',
      gpsSkipped: 'GPS वगळले. शोधण्यासाठी आवाज वापरा किंवा परिसर टाइप करा.',
      jobsRefreshed: 'जवळची कामे आणि मालकांचे विश्वास गुण अद्यतनित केले.',
      jobAccepted: (title, pay) => `"${title}" स्वीकारले! दैनिक मजुरी ₹${pay}/दिवस लॉक झाली.`,
      teamConfirmed: (count, title) => `"${title}" साठी ${count} कामगारांची टीम पक्की! मजुरी लॉक झाली.`,
      complaintFiled: (employer) => `तक्रार नोंदवली! "${employer}" चे खाते KaamConnect वरून बॅन करण्यात आले.`,
      checkInSubmitted: (otp) => `साइट चेक-इन पूर्ण! मालकाला OTP ${otp} सांगा.`,
      checkInVerified: 'GPS आणि OTP द्वारे कामगाराची उपस्थिती तपासली!',
      upiPaid: (txnId, pay) => `₹${pay} चे UPI पेमेंट (${txnId}) नोंदवले गेले. पावती सिंक झाली!`,
      jobPosted: (title, city, isFair) =>
        isFair
          ? `${city} मध्ये "${title}" योग्य मजुरी बॅजसह पोस्ट झाले.`
          : `${city} मध्ये "${title}" पोस्ट झाले (बाजार दरापेक्षा कमी चिन्हांकित).`,
      inviteSent: (worker, jobTitle) => `"${jobTitle}" साठी ${worker} यांना प्राधान्य निमंत्रण पाठवले.`,
      liveSwitchedLanguage: (label) => `भाषा ${label} मध्ये बदलली`,
      liveSwitchedEmployer: 'मालक मोड सुरू केला',
      liveSwitchedWorker: 'कामगार मोड सुरू केला',
      liveOpenedPassport: 'तुमचा स्किल पासपोर्ट उघडला',
      liveOpenedAlerts: 'तातडीचे आणि टीम अलर्ट उघडले',
      liveOpenedJobs: 'कामे आणि नकाशा उघडला',
      liveOpenedChat: 'व्हॉइस सहाय्यक उघडला',
      liveCalling: (employer, phone) => `${employer} (${phone}) यांना कॉल केला जात आहे...`,
      liveCannotAutoAccept: (employer) => `${employer} धोकादायक चिन्हांकित आहे. स्वीकारण्यापूर्वी चेतावणी वाचा.`,
      voiceDetectedLanguage: (label) => `भाषा आपोआप ${label} मध्ये बदलली`,
      loadingPassport: 'व्हेरिफाइड स्किल पासपोर्ट लोड होत आहे...',
      passportNotFound: 'क्लाउड डिरेक्टरीमध्ये पासपोर्ट नोंद सापडली नाही.',
      passportLoadError: 'सध्या सार्वजनिक पासपोर्ट लोड होऊ शकला नाही.',
    },
    coPilot: {
      title: 'व्हॉइस को-पायलट',
      voiceOn: 'आवाज चालू',
      muted: 'म्यूट',
      replayVoice: 'पुन्हा ऐका',
      stepChat: 'व्हॉइस शोध',
      stepGps: 'GPS परिघ',
      stepJobs: 'जवळची कामे',
      stepTrust: 'मालक तपासणी',
      stepConfirmed: 'मजुरी लॉक',
      stepPassport: 'स्किल पासपोर्ट',
      stepAlerts: 'अलर्ट आणि टीम',
      stepEmployer: 'मालक मोड',
    },
    pwa: {
      offlineBanner: 'ऑफलाइन मोड — सेव्ह केलेली कामे आणि स्किल पासपोर्ट उपलब्ध आहेत',
      installApp: 'अ‍ॅप इंस्टॉल करा',
      install: 'इंस्टॉल',
      iosModalTitle: 'KaamConnect इंस्टॉल करा',
      iosModalSubtitle: 'ऑफलाइन वापरासाठी होम स्क्रीनवर जोडा',
      iosStep1Prefix: '1. Safari टूलबारमधील',
      iosStep1Share: 'Share',
      iosStep1Suffix: 'बटणावर टॅप करा.',
      iosStep2: '2. खाली स्क्रोल करा आणि "Add to Home Screen" निवडा.',
      iosStep3: '3. वरच्या उजव्या कोपऱ्यात "Add" टॅप करा.',
      gotIt: 'समजले',
    },
    map: {
      googleMapActive: 'Google Maps सक्रिय',
      mapFallbackActive: 'शहर ग्रिड नकाशा',
      searchingFrom: 'केंद्र:',
      pins: 'पिन्स',
      gpsLive: 'GPS लाइव्ह',
      voicePin: 'बोललेला परिसर',
      cityPin: 'शहर केंद्र',
      center: 'केंद्र:',
      allCity: 'संपूर्ण शहर',
      radiusLabel: (km) => `${km} किमी`,
      apiKeyMissingTitle: 'इंटरअ‍ॅक्टिव्ह मॅप ग्रिड सक्रिय',
      apiKeyMissingDesc: 'प्रीव्ह्यूमध्ये Google Maps की उपलब्ध नाही; स्थानिक अंतर नकाशा वापरला जात आहे.',
      you: 'तुम्ही',
      risk: 'धोका',
      fairBadge: 'योग्य',
      riskBadge: 'इशारा',
      plotted: 'दाखवलेली',
      busMetro: 'बस / मेट्रो',
      walk: 'चालत',
      turnByTurn: 'मार्गदर्शन',
      inspectJob: 'काम पहा',
      directions: 'दिशा',
      fairRateLegend: 'योग्य आणि व्हेरिफाइड',
      belowMarketLegend: 'कमी मजुरी',
      safetyAlertLegend: 'सुरक्षा इशारा',
    },
    searchGrounding: {
      title: 'लाइव्ह योग्य मजुरी दर',
      badge: 'Google शोध',
      subtitle: 'सध्याचे स्थानिक दैनिक मजुरी दर आणि कंत्राटदार माहिती तपासा',
      checking: 'तपासत आहे...',
      verifyLive: 'लाइव्ह दर तपासा',
      placeholder: 'उदा: पुण्यात इलेक्ट्रिशियन दैनिक मजुरी',
      fallbackNotice: 'लाइव्ह शोध व्यस्त आहे — KaamConnect चा सत्यापित स्थानिक दर दाखवला जात आहे.',
      sourcesLabel: 'Google शोध स्रोत:',
      defaultPrompt: (trade, loc, pay) =>
        `${loc}, भारतात ${trade} चा सध्याचा दैनिक मजुरी दर${pay ? ` (₹${pay}/दिवसाशी तुलना)` : ''}`,
      localBenchmarkReply: (trade, loc, range, pay) =>
        `${loc} मध्ये ${trade} साठी सत्यापित बाजार दर: ${range}/दिवस.${pay ? ` दिलेली मजुरी ₹${pay}/दिवस तुलनेसाठी नोंदवली आहे.` : ''} काम सुरू करण्यापूर्वी कोणतीही अ‍ॅडव्हान्स फी देऊ नका.`,
    },
    simCall: {
      verifiedTitle: 'सुरक्षित कॉल ब्रिज',
      cautionTitle: 'सावधान: अनव्हेरिफाइड मालक',
      directBridge: 'थेट कॉल प्रीव्ह्यू',
      scriptPreviewLabel: 'बोलण्यासाठी कॉल स्क्रिप्ट',
      verifiedScript: (workerName, jobTitle, pay, area) =>
        `नमस्कार, मी KaamConnect वरून ${workerName} बोलत आहे. ${area} मधील "${jobTitle}" (₹${pay}/दिवस लॉक मजुरी) कामाबद्दल फोन केला आहे. कामावर कधी येऊ?`,
      unverifiedScript: (workerName, jobTitle, area) =>
        `नमस्कार, मी ${workerName} बोलत आहे. ${area} मधील "${jobTitle}" कामावर येण्यापूर्वी कृपया दैनिक मजुरी नक्की सांगा — मी कोणतीही अ‍ॅडव्हान्स फी भरणार नाही.`,
      callConnected: (phone) => `${phone} शी कॉल जोडला गेला`,
      speakerOn: 'स्पीकर प्रीव्ह्यू चालू',
      safePromptTip: 'टीप: कामाचे ठिकाण आणि वेळ पक्की करा. कधीही आगाऊ पैसे देऊ नका.',
      unverifiedWarning: 'इशारा: हा मालक व्हेरिफाइड नाही किंवा अ‍ॅडव्हान्स मागतो. पैसे पाठवू नका.',
      replayVoice: 'स्क्रिप्ट ऐका',
      endCall: 'प्रीव्ह्यू बंद करा',
      dial: 'नंबर लावा',
    },
    translatedChat: {
      title: 'स्वयंचलित भाषांतर काम चॅट',
      liveTranslationBadge: '6-भाषा लाइव्ह भाषांतर',
      viewingIn: 'पाहण्याची भाषा',
      emptyState: 'खाली संदेश पाठवा — कामगार आणि मालकाच्या भाषेत तो आपोआप भाषांतरित होईल.',
      roleEmployer: 'मालक',
      roleWorker: 'कामगार',
      originalLabel: 'मूळ संदेश',
      placeholder: (langName) => `${langName} मध्ये संदेश लिहा...`,
      send: 'पाठवा',
      sending: 'पाठवत आहे...',
      quickPhrases: [
        'मी निघालो आहे आणि 20 मिनिटांत साइटवर पोहोचेन.',
        'कृपया साइटजवळचा अचूक गेट किंवा खूण सांगा.',
        'काम पूर्ण झाले आहे. कृपया चेक-इन तपासा आणि UPI मजुरी द्या.',
        'साइटवर आवश्यक साधने आणि साहित्य तयार आहेत का?',
      ],
    },
    liveVoice: {
      title: 'KaamConnect लाइव्ह आवाज',
      badge: 'Gemini लाइव्ह ऑडिओ',
      subtitle: (modeLabel, langLabel) => `${modeLabel} · भाषा: ${langLabel}`,
      modeEmployer: 'मालक मोड',
      modeWorker: 'कामगार मोड',
      connecting: 'लाइव्ह आवाज जोडला जात आहे...',
      listening: 'तुमचा आवाज ऐकत आहे...',
      speaking: 'सहाय्यक बोलत आहे...',
      errorStatus: 'लाइव्ह ऑडिओ उपलब्ध नाही — खाली टाइप करा',
      standby: 'तयार — माईक दाबा किंवा टाइप करा',
      fallbackModeTitle: 'ब्राउझर आवाज आणि मजकूर पर्याय सक्रिय',
      fallbackTip: 'कामे फिल्टर करण्यासाठी किंवा स्क्रीन बदलण्यासाठी माईक दाबा किंवा खाली टाइप करा.',
      browserVoiceFallback: 'आवाज उत्तर सक्रिय',
      listeningNow: 'ऐकत आहे...',
      tapToStart: 'बोलण्यासाठी दाबा',
      speakPrompt: 'म्हणा उदा: "पुण्यात इलेक्ट्रिशियन काम दाखवा" किंवा "माझा स्किल पासपोर्ट उघडा"',
      trySaying: 'असे बोलून पहा:',
      sample1: 'BTM Layout मध्ये इलेक्ट्रिशियन कामे शोधा',
      sample2: 'कोणत्या कामाला योग्य मजुरी आहे',
      sample3: 'माझा स्किल पासपोर्ट उघडा',
      transcriptLabel: 'लाइव्ह संभाषण',
      youLabel: 'तुम्ही',
      helperLabel: 'KaamConnect AI',
      actionLabel: 'अ‍ॅप कृती',
      placeholder: 'आवाज आज्ञा किंवा प्रश्न टाइप करा...',
      endVoice: 'व्हॉइस सहाय्यक बंद करा',
    },
  },
};
