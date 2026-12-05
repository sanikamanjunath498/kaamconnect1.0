import {
  EmployerSubMode,
  JobStatus,
  LanguageCode,
  ScamCheckItem,
  TradeType,
  WorkPhoto,
} from '../../types';

const TRADE_MAP: Record<TradeType, Record<LanguageCode, string>> = {
  Electrician: {
    'en-IN': 'Electrician',
    'hi-IN': 'इलेक्ट्रीशियन',
    'kn-IN': 'ಎಲೆಕ್ಟ್ರಿಷಿಯನ್',
    'ta-IN': 'எலக்ட்ரீஷியன்',
    'te-IN': 'ఎలక్ట్రీషియన్',
    'mr-IN': 'इलेक्ट्रीशियन',
  },
  Plumber: {
    'en-IN': 'Plumber',
    'hi-IN': 'प्लंबर',
    'kn-IN': 'ಪ್ಲಂಬರ್',
    'ta-IN': 'பிளம்பர்',
    'te-IN': 'ప్లంబర్',
    'mr-IN': 'प्लंबर',
  },
  Painter: {
    'en-IN': 'Painter',
    'hi-IN': 'पेंटर',
    'kn-IN': 'ಪೇಂಟರ್',
    'ta-IN': 'பெயிண்டர்',
    'te-IN': 'పెయింటర్',
    'mr-IN': 'पेंटर',
  },
  Mason: {
    'en-IN': 'Mason',
    'hi-IN': 'मिस्त्री',
    'kn-IN': 'ಮೇಸನ್',
    'ta-IN': 'கொத்தனார்',
    'te-IN': 'మేస్త్రీ',
    'mr-IN': 'गवंडी',
  },
  Helper: {
    'en-IN': 'Helper',
    'hi-IN': 'हेल्पर',
    'kn-IN': 'ಸಹಾಯಕ',
    'ta-IN': 'உதவியாளர்',
    'te-IN': 'హెల్పర్',
    'mr-IN': 'हेल्पर',
  },
};

const CITY_MAP: Record<string, Record<LanguageCode, string>> = {
  Pune: {
    'en-IN': 'Pune',
    'hi-IN': 'पुणे',
    'kn-IN': 'ಪುಣೆ',
    'ta-IN': 'புனே',
    'te-IN': 'పుణె',
    'mr-IN': 'पुणे',
  },
  Bengaluru: {
    'en-IN': 'Bengaluru',
    'hi-IN': 'बेंगलुरु',
    'kn-IN': 'ಬೆಂಗಳೂರು',
    'ta-IN': 'பெங்களூரு',
    'te-IN': 'బెంగళూరు',
    'mr-IN': 'बेंगळुरू',
  },
  Mumbai: {
    'en-IN': 'Mumbai',
    'hi-IN': 'मुंबई',
    'kn-IN': 'ಮುಂಬೈ',
    'ta-IN': 'மும்பை',
    'te-IN': 'ముంబై',
    'mr-IN': 'मुंबई',
  },
  Delhi: {
    'en-IN': 'Delhi',
    'hi-IN': 'दिल्ली',
    'kn-IN': 'ದೆಹಲಿ',
    'ta-IN': 'டெல்லி',
    'te-IN': 'ఢిల్లీ',
    'mr-IN': 'दिल्ली',
  },
  Hyderabad: {
    'en-IN': 'Hyderabad',
    'hi-IN': 'हैदराबाद',
    'kn-IN': 'ಹೈದರಾಬಾದ್',
    'ta-IN': 'ஹைதராபாத்',
    'te-IN': 'హైదరాబాద్',
    'mr-IN': 'हैदराबाद',
  },
  Chennai: {
    'en-IN': 'Chennai',
    'hi-IN': 'चेन्नई',
    'kn-IN': 'ಚೆನ್ನೈ',
    'ta-IN': 'சென்னை',
    'te-IN': 'చెన్నై',
    'mr-IN': 'चेन्नई',
  },
};

export function translateTrade(trade: TradeType | string, lang: LanguageCode): string {
  const row = TRADE_MAP[trade as TradeType];
  return row ? row[lang] || row['en-IN'] : trade;
}

export function translateCity(city: string, lang: LanguageCode): string {
  const row = CITY_MAP[city];
  return row ? row[lang] || row['en-IN'] : city;
}

export function translateSubMode(subMode: EmployerSubMode, lang: LanguageCode): string {
  const map: Record<EmployerSubMode, Record<LanguageCode, string>> = {
    homeowner: {
      'en-IN': 'Homeowner',
      'hi-IN': 'घर मालिक',
      'kn-IN': 'ಮನೆ ಮಾಲೀಕ',
      'ta-IN': 'வீட்டு உரிமையாளர்',
      'te-IN': 'ఇంటి యజమాని',
      'mr-IN': 'घरमालक',
    },
    contractor: {
      'en-IN': 'Contractor',
      'hi-IN': 'ठेकेदार',
      'kn-IN': 'ಗುತ್ತಿಗೆದಾರ',
      'ta-IN': 'ஒப்பந்ததாரர்',
      'te-IN': 'కాంట్రాక్టర్',
      'mr-IN': 'कंत्राटदार',
    },
  };
  return map[subMode][lang] || map[subMode]['en-IN'];
}

export function translateWageStatus(status: 'Fair rate' | 'Below market', lang: LanguageCode): string {
  const map: Record<'Fair rate' | 'Below market', Record<LanguageCode, string>> = {
    'Fair rate': {
      'en-IN': 'Fair rate',
      'hi-IN': 'उचित वेतन',
      'kn-IN': 'ನ್ಯಾಯಯುತ ದರ',
      'ta-IN': 'நியாயமான கூலி',
      'te-IN': 'న్యాయమైన రేటు',
      'mr-IN': 'योग्य दर',
    },
    'Below market': {
      'en-IN': 'Below market',
      'hi-IN': 'बाज़ार से कम',
      'kn-IN': 'ಮಾರುಕಟ್ಟೆಗಿಂತ ಕಡಿಮೆ',
      'ta-IN': 'சந்தையை விட குறைவு',
      'te-IN': 'మార్కెట్ కంటే తక్కువ',
      'mr-IN': 'बाजारापेक्षा कमी',
    },
  };
  return map[status][lang] || status;
}

export function translateJobStatus(status: JobStatus, lang: LanguageCode): string {
  const map: Record<JobStatus, Record<LanguageCode, string>> = {
    Open: {
      'en-IN': 'Open',
      'hi-IN': 'खुला',
      'kn-IN': 'ತೆರೆದಿದೆ',
      'ta-IN': 'திறந்த',
      'te-IN': 'ఓపెన్',
      'mr-IN': 'खुले',
    },
    Accepted: {
      'en-IN': 'Accepted',
      'hi-IN': 'स्वीकृत',
      'kn-IN': 'ಒಪ್ಪಿಕೊಳ್ಳಲಾಗಿದೆ',
      'ta-IN': 'ஏற்கப்பட்டது',
      'te-IN': 'అంగీకరించబడింది',
      'mr-IN': 'स्वीकारले',
    },
    Reported: {
      'en-IN': 'Reported',
      'hi-IN': 'रिपोर्ट किया गया',
      'kn-IN': 'ವರದಿಯಾಗಿದೆ',
      'ta-IN': 'புகார் செய்யப்பட்டது',
      'te-IN': 'రిపోర్ట్ అయింది',
      'mr-IN': 'तक्रार नोंदवली',
    },
    Banned: {
      'en-IN': 'Banned',
      'hi-IN': 'बैन',
      'kn-IN': 'ಬ್ಯಾನ್',
      'ta-IN': 'தடை',
      'te-IN': 'బ్యాన్',
      'mr-IN': 'बॅन',
    },
  };
  return map[status][lang] || status;
}

export function translateVerificationTag(tag: string, lang: LanguageCode): string {
  if (lang === 'en-IN') return tag;
  const map: Record<string, Record<LanguageCode, string>> = {
    'OTP & RWA Verified': {
      'en-IN': 'OTP & RWA Verified',
      'hi-IN': 'OTP और RWA वेरिफाइड',
      'kn-IN': 'OTP ಮತ್ತು RWA ವೆರಿಫೈಡ್',
      'ta-IN': 'OTP & RWA சரிபார்க்கப்பட்டது',
      'te-IN': 'OTP & RWA వెరిఫైడ్',
      'mr-IN': 'OTP आणि RWA व्हेरिफाइड',
    },
    'OTP, RWA & Photo ID Verified': {
      'en-IN': 'OTP, RWA & Photo ID Verified',
      'hi-IN': 'OTP, RWA और फ़ोटो ID वेरिफाइड',
      'kn-IN': 'OTP, RWA ಮತ್ತು ಫೋಟೋ ID ವೆರಿಫೈಡ್',
      'ta-IN': 'OTP, RWA & புகைப்பட ID சரிபார்க்கப்பட்டது',
      'te-IN': 'OTP, RWA & ఫోటో ID వెరిఫైడ్',
      'mr-IN': 'OTP, RWA आणि फोटो ID व्हेरिफाइड',
    },
    'GST Verified': {
      'en-IN': 'GST Verified',
      'hi-IN': 'GST वेरिफाइड',
      'kn-IN': 'GST ವೆರಿಫೈಡ್',
      'ta-IN': 'GST சரிபார்க்கப்பட்டது',
      'te-IN': 'GST వెరిఫైడ్',
      'mr-IN': 'GST व्हेरिफाइड',
    },
    'GSTIN Verified': {
      'en-IN': 'GSTIN Verified',
      'hi-IN': 'GSTIN वेरिफाइड',
      'kn-IN': 'GSTIN ವೆರಿಫೈಡ್',
      'ta-IN': 'GSTIN சரிபார்க்கப்பட்டது',
      'te-IN': 'GSTIN వెరిఫైడ్',
      'mr-IN': 'GSTIN व्हेरिफाइड',
    },
    'GSTIN & License Photo Verified': {
      'en-IN': 'GSTIN & License Photo Verified',
      'hi-IN': 'GSTIN और लाइसेंस फ़ोटो वेरिफाइड',
      'kn-IN': 'GSTIN ಮತ್ತು ಪರವಾನಗಿ ಫೋಟೋ ವೆರಿಫೈಡ್',
      'ta-IN': 'GSTIN & உரிமப் புகைப்படம் சரிபார்க்கப்பட்டது',
      'te-IN': 'GSTIN & లైసెన్స్ ఫోటో వెరిఫైడ్',
      'mr-IN': 'GSTIN आणि परवाना फोटो व्हेरिफाइड',
    },
    Unverified: {
      'en-IN': 'Unverified',
      'hi-IN': 'अनवेरिफाइड',
      'kn-IN': 'ವೆರಿಫೈಡ್ ಅಲ್ಲ',
      'ta-IN': 'சரிபார்க்கப்படாதது',
      'te-IN': 'వెరిఫై కానిది',
      'mr-IN': 'अनव्हेरिफाइड',
    },
  };
  return map[tag]?.[lang] || tag;
}

export function translateDuration(duration: string, lang: LanguageCode): string {
  if (lang === 'en-IN') return duration;
  const halfMap: Record<LanguageCode, string> = {
    'en-IN': 'Half day',
    'hi-IN': 'आधा दिन',
    'kn-IN': 'ಅರ್ಧ ದಿನ',
    'ta-IN': 'அரை நாள்',
    'te-IN': 'అర రోజు',
    'mr-IN': 'अर्धा दिवस',
  };
  if (duration.toLowerCase() === 'half day') return halfMap[lang];
  const m = duration.match(/^(\d+)\s+days?$/i);
  if (!m) return duration;
  const n = Number(m[1]);
  const unit: Record<LanguageCode, string> = {
    'en-IN': n === 1 ? 'day' : 'days',
    'hi-IN': 'दिन',
    'kn-IN': n === 1 ? 'ದಿನ' : 'ದಿನಗಳು',
    'ta-IN': n === 1 ? 'நாள்' : 'நாட்கள்',
    'te-IN': n === 1 ? 'రోజు' : 'రోజులు',
    'mr-IN': n === 1 ? 'दिवस' : 'दिवस',
  };
  return `${n} ${unit[lang]}`;
}

export function translateTiming(timing: string, lang: LanguageCode): string {
  if (lang === 'en-IN') return timing;
  const todayWord: Record<LanguageCode, string> = {
    'en-IN': 'Today',
    'hi-IN': 'आज',
    'kn-IN': 'ಇಂದು',
    'ta-IN': 'இன்று',
    'te-IN': 'ఈరోజు',
    'mr-IN': 'आज',
  };
  const tomorrowWord: Record<LanguageCode, string> = {
    'en-IN': 'Tomorrow',
    'hi-IN': 'कल',
    'kn-IN': 'ನಾಳೆ',
    'ta-IN': 'நாளை',
    'te-IN': 'రేపు',
    'mr-IN': 'उद्या',
  };
  return timing
    .replace(/^Today/i, todayWord[lang])
    .replace(/^Tomorrow/i, tomorrowWord[lang]);
}

export function translateAvailability(avail: string, lang: LanguageCode): string {
  if (lang === 'en-IN') return avail;
  if (avail === 'Available Today') {
    const m: Record<LanguageCode, string> = {
      'en-IN': 'Available Today',
      'hi-IN': 'आज उपलब्ध',
      'kn-IN': 'ಇಂದು ಲಭ್ಯ',
      'ta-IN': 'இன்று கிடைக்கும்',
      'te-IN': 'ఈరోజు అందుబాటులో',
      'mr-IN': 'आज उपलब्ध',
    };
    return m[lang];
  }
  if (avail === 'Available Tomorrow') {
    const m: Record<LanguageCode, string> = {
      'en-IN': 'Available Tomorrow',
      'hi-IN': 'कल उपलब्ध',
      'kn-IN': 'ನಾಳೆ ಲಭ್ಯ',
      'ta-IN': 'நாளை கிடைக்கும்',
      'te-IN': 'రేపు అందుబాటులో',
      'mr-IN': 'उद्या उपलब्ध',
    };
    return m[lang];
  }
  return avail;
}

export function translatePaymentStatus(
  status: 'Paid via UPI' | 'Wage Locked',
  lang: LanguageCode
): string {
  const map: Record<'Paid via UPI' | 'Wage Locked', Record<LanguageCode, string>> = {
    'Paid via UPI': {
      'en-IN': 'Paid via UPI',
      'hi-IN': 'UPI से भुगतान पूर्ण',
      'kn-IN': 'UPI ಮೂಲಕ ಪಾವತಿ',
      'ta-IN': 'UPI மூலம் செலுத்தப்பட்டது',
      'te-IN': 'UPI ద్వారా చెల్లింపు',
      'mr-IN': 'UPI द्वारे पेमेंट पूर्ण',
    },
    'Wage Locked': {
      'en-IN': 'Wage Locked',
      'hi-IN': 'वेतन लॉक',
      'kn-IN': 'ಕೂಲಿ ಲಾಕ್',
      'ta-IN': 'சம்பளம் லாக்',
      'te-IN': 'వేతనం లాక్',
      'mr-IN': 'मजुरी लॉक',
    },
  };
  return map[status][lang] || status;
}

export function translateExperience(exp: string, lang: LanguageCode): string {
  if (lang === 'en-IN') return exp;
  const m = exp.match(/^(\d+)\s+years?$/i);
  if (!m) return exp;
  const unit: Record<LanguageCode, string> = {
    'en-IN': 'years',
    'hi-IN': 'साल',
    'kn-IN': 'ವರ್ಷಗಳು',
    'ta-IN': 'ஆண்டுகள்',
    'te-IN': 'సంవత్సరాలు',
    'mr-IN': 'वर्षे',
  };
  return `${m[1]} ${unit[lang]}`;
}

export function translateDateLabel(label: string, lang: LanguageCode): string {
  if (lang === 'en-IN') return label;
  const map: Record<string, Record<LanguageCode, string>> = {
    Today: { 'en-IN': 'Today', 'hi-IN': 'आज', 'kn-IN': 'ಇಂದು', 'ta-IN': 'இன்று', 'te-IN': 'ఈరోజు', 'mr-IN': 'आज' },
    '2 days ago': { 'en-IN': '2 days ago', 'hi-IN': '2 दिन पहले', 'kn-IN': '2 ದಿನಗಳ ಹಿಂದೆ', 'ta-IN': '2 நாட்களுக்கு முன்', 'te-IN': '2 రోజుల క్రితం', 'mr-IN': '2 दिवसांपूर्वी' },
    'Last week': { 'en-IN': 'Last week', 'hi-IN': 'पिछले हफ्ते', 'kn-IN': 'ಕಳೆದ ವಾರ', 'ta-IN': 'கடந்த வாரம்', 'te-IN': 'గత వారం', 'mr-IN': 'मागील आठवड्यात' },
    '2 weeks ago': { 'en-IN': '2 weeks ago', 'hi-IN': '2 हफ्ते पहले', 'kn-IN': '2 ವಾರಗಳ ಹಿಂದೆ', 'ta-IN': '2 வாரங்களுக்கு முன்', 'te-IN': '2 వారాల క్రితం', 'mr-IN': '2 आठवड्यांपूर्वी' },
    'Last month': { 'en-IN': 'Last month', 'hi-IN': 'पिछले महीने', 'kn-IN': 'ಕಳೆದ ತಿಂಗಳು', 'ta-IN': 'கடந்த மாதம்', 'te-IN': 'గత నెల', 'mr-IN': 'मागील महिन्यात' },
    'Just now': { 'en-IN': 'Just now', 'hi-IN': 'अभी', 'kn-IN': 'ಈಗಷ್ಟೇ', 'ta-IN': 'இப்போது', 'te-IN': 'ఇప్పుడే', 'mr-IN': 'आत्ताच' },
  };
  return map[label]?.[lang] || label;
}

export function translateScamCheck(item: ScamCheckItem, lang: LanguageCode): ScamCheckItem {
  if (lang === 'en-IN') return item;
  const labels: Record<string, Record<LanguageCode, string>> = {
    'Identity & Document verified': {
      'en-IN': 'Identity & Document verified',
      'hi-IN': 'पहचान और दस्तावेज़ सत्यापित',
      'kn-IN': 'ಗುರುತು ಮತ್ತು ದಾಖಲೆ ಪರಿಶೀಲಿಸಲಾಗಿದೆ',
      'ta-IN': 'அடையாளம் & ஆவணம் சரிபார்க்கப்பட்டது',
      'te-IN': 'గుర్తింపు & డాక్యుమెంట్ వెరిఫై చేయబడింది',
      'mr-IN': 'ओळख आणि दस्तऐवज सत्यापित',
    },
    'Payment & Dispute history': {
      'en-IN': 'Payment & Dispute history',
      'hi-IN': 'भुगतान और विवाद इतिहास',
      'kn-IN': 'ಪಾವತಿ ಮತ್ತು ವಿವಾದ ಇತಿಹಾಸ',
      'ta-IN': 'பணம் & தகராறு வரலாறு',
      'te-IN': 'చెల్లింపు & వివాద చరిత్ర',
      'mr-IN': 'पेमेंट आणि वाद इतिहास',
    },
    'No advance fee': {
      'en-IN': 'No advance fee',
      'hi-IN': 'कोई एडवांस फीस नहीं',
      'kn-IN': 'ಮುಂಗಡ ಶುಲ್ಕ ಇಲ್ಲ',
      'ta-IN': 'முன்பணம் இல்லை',
      'te-IN': 'అడ్వాన్స్ ఫీజు లేదు',
      'mr-IN': 'कोणतीही अ‍ॅडव्हान्स फी नाही',
    },
  };
  const passFailDetail: Record<string, Record<LanguageCode, string>> = {
    'Identity & Document verified:true': {
      'en-IN': item.detail,
      'hi-IN': 'आधार OTP / RWA या GST लाइसेंस फ़ोटो सत्यापित',
      'kn-IN': 'ಆಧಾರ್ OTP / RWA ಅಥವಾ GST ಪರವಾನಗಿ ಫೋಟೋ ಪರಿಶೀಲಿಸಲಾಗಿದೆ',
      'ta-IN': 'ஆதார் OTP / RWA அல்லது GST உரிமப் புகைப்படம் சரிபார்க்கப்பட்டது',
      'te-IN': 'ఆధార్ OTP / RWA లేదా GST లైసెన్స్ ఫోటో వెరిఫై చేయబడింది',
      'mr-IN': 'आधार OTP / RWA किंवा GST परवाना फोटो सत्यापित',
    },
    'Identity & Document verified:false': {
      'en-IN': item.detail,
      'hi-IN': 'अनवेरिफाइड नया खाता — कोई ID फ़ोटो अपलोड नहीं',
      'kn-IN': 'ಪರಿಶೀಲಿಸದ ಹೊಸ ಖಾತೆ — ಯಾವುದೇ ID ಫೋಟೋ ಇಲ್ಲ',
      'ta-IN': 'சரிபார்க்கப்படாத புதிய கணக்கு — ID புகைப்படம் இல்லை',
      'te-IN': 'వెరిఫై చేయని కొత్త ఖాతా — ID ఫోటో అప్‌లోడ్ కాలేదు',
      'mr-IN': 'अनव्हेरिफाइड नवीन खाते — कोणताही ID फोटो नाही',
    },
    'Payment & Dispute history:true': {
      'en-IN': item.detail,
      'hi-IN': 'सभी कामगारों को समय पर भुगतान · 0 विवाद',
      'kn-IN': 'ಎಲ್ಲಾ ಕಾರ್ಮಿಕರಿಗೆ ಸಮಯಕ್ಕೆ ಸರಿಯಾಗಿ ಪಾವತಿ · 0 ವಿವಾದಗಳು',
      'ta-IN': 'அனைத்து தொழிலாளர்களுக்கும் சரியான நேரத்தில் பணம் · 0 தகராறு',
      'te-IN': 'కార్మికులందరికీ సమయానికి చెల్లింపు · 0 వివాదాలు',
      'mr-IN': 'सर्व कामगारांना वेळेवर पेमेंट · 0 वाद',
    },
    'Payment & Dispute history:false': {
      'en-IN': item.detail,
      'hi-IN': 'कोई सत्यापित भुगतान नहीं · एडवांस-फीस शिकायतें दर्ज',
      'kn-IN': 'ಯಾವುದೇ ಪರಿಶೀಲಿಸಿದ ಪಾವತಿ ಇಲ್ಲ · ಮುಂಗಡ ಶುಲ್ಕ ದೂರುಗಳಿವೆ',
      'ta-IN': 'சரிபார்க்கப்பட்ட பணம் இல்லை · முன்பண புகார்கள் உள்ளன',
      'te-IN': 'వెరిఫై చేసిన చెల్లింపులు లేవు · అడ్వాన్స్-ఫీజు ఫిర్యాదులు ఉన్నాయి',
      'mr-IN': 'सत्यापित पेमेंट नाही · अ‍ॅडव्हान्स-फी तक्रारी नोंदवलेल्या आहेत',
    },
    'No advance fee:true': {
      'en-IN': item.detail,
      'hi-IN': 'काम के बाद सीधा नकद या UPI भुगतान — शून्य फीस',
      'kn-IN': 'ಕೆಲಸದ ನಂತರ ನೇರ ನಗದು ಅಥವಾ UPI ಪಾವತಿ — ಶೂನ್ಯ ಶುಲ್ಕ',
      'ta-IN': 'வேலைக்குப் பிறகு நேரடி பணம் அல்லது UPI — கட்டணம் இல்லை',
      'te-IN': 'పని తర్వాత నేరుగా నగదు లేదా UPI — ఎటువంటి ఫీజు లేదు',
      'mr-IN': 'कामानंतर थेट रोख किंवा UPI पेमेंट — शून्य फी',
    },
    'No advance fee:false': {
      'en-IN': item.detail,
      'hi-IN': 'चेतावनी: काम देने से पहले एडवांस फीस मांगता है',
      'kn-IN': 'ಎಚ್ಚರಿಕೆ: ಕೆಲಸಕ್ಕೂ ಮುನ್ನ ಮುಂಗಡ ಶುಲ್ಕ ಕೇಳುತ್ತದೆ',
      'ta-IN': 'எச்சரிக்கை: வேலைக்கு முன் முன்பணம் கேட்கிறது',
      'te-IN': 'హెచ్చరిక: పనికి ముందు అడ్వాన్స్ ఫీజు అడుగుతుంది',
      'mr-IN': 'इशारा: कामापूर्वी अ‍ॅडव्हान्स फी मागतो',
    },
  };
  const key = `${item.label}:${item.passed}`;
  return {
    ...item,
    label: labels[item.label]?.[lang] || item.label,
    detail: passFailDetail[key]?.[lang] || item.detail,
  };
}

export function translateUnverifiedReason(reason: string, lang: LanguageCode): string {
  if (lang === 'en-IN') return reason;
  const map: Record<string, Record<LanguageCode, string>> = {
    'New account': { 'en-IN': 'New account', 'hi-IN': 'नया खाता', 'kn-IN': 'ಹೊಸ ಖಾತೆ', 'ta-IN': 'புதிய கணக்கு', 'te-IN': 'కొత్త ఖాతా', 'mr-IN': 'नवीन खाते' },
    'Asks advance fee': { 'en-IN': 'Asks advance fee', 'hi-IN': 'एडवांस फीस मांगता है', 'kn-IN': 'ಮುಂಗಡ ಶುಲ್ಕ ಕೇಳುತ್ತದೆ', 'ta-IN': 'முன்பணம் கேட்கிறது', 'te-IN': 'అడ్వాన్స్ ఫీజు అడుగుతుంది', 'mr-IN': 'अ‍ॅडव्हान्स फी मागतो' },
    'No past jobs': { 'en-IN': 'No past jobs', 'hi-IN': 'कोई पिछला काम नहीं', 'kn-IN': 'ಹಿಂದಿನ ಕೆಲಸಗಳಿಲ್ಲ', 'ta-IN': 'முந்தைய வேலைகள் இல்லை', 'te-IN': 'గత పనులు లేవు', 'mr-IN': 'मागील कोणतेही काम नाही' },
    'Unverified posting': { 'en-IN': 'Unverified posting', 'hi-IN': 'अनवेरिफाइड पोस्ट', 'kn-IN': 'ಪರಿಶೀಲಿಸದ ಪೋಸ್ಟ್', 'ta-IN': 'சரிபார்க்கப்படாத பதிவு', 'te-IN': 'వెరిఫై చేయని పోస్ట్', 'mr-IN': 'अनव्हेरिफाइड पोस्ट' },
    'KYC verification incomplete': { 'en-IN': 'KYC verification incomplete', 'hi-IN': 'KYC सत्यापन अधूरा', 'kn-IN': 'KYC ಪರಿಶೀಲನೆ ಅಪೂರ್ಣ', 'ta-IN': 'KYC சரிபார்ப்பு முழுமையடையவில்லை', 'te-IN': 'KYC వెరిఫికేషన్ అసంపూర్తి', 'mr-IN': 'KYC पडताळणी अपूर्ण' },
  };
  return map[reason]?.[lang] || reason;
}

export function translateWorkPhoto(photo: WorkPhoto, lang: LanguageCode): WorkPhoto {
  if (lang === 'en-IN') return photo;
  const titleMap: Record<string, Record<LanguageCode, string>> = {
    '3-Phase DB Box Wiring': {
      'en-IN': '3-Phase DB Box Wiring',
      'hi-IN': '3-फ़ेज़ DB बॉक्स वायरिंग',
      'kn-IN': '3-ಫೇಸ್ DB ಬಾಕ್ಸ್ ವೈರಿಂಗ್',
      'ta-IN': '3-பேஸ் DB பாக்ஸ் வயரிங்',
      'te-IN': '3-ఫేజ్ DB బాక్స్ వైరింగ్',
      'mr-IN': '3-फेज DB बॉक्स वायरिंग',
    },
    'Ceiling Fan & Regulator Setup': {
      'en-IN': 'Ceiling Fan & Regulator Setup',
      'hi-IN': 'सीलिंग फैन और रेगुलेटर सेटअप',
      'kn-IN': 'ಸೀಲಿಂಗ್ ಫ್ಯಾನ್ ಮತ್ತು ರೆಗ್ಯುಲೇಟರ್ ಸೆಟಪ್',
      'ta-IN': 'சீலிங் ஃபேன் & ரெகுலேட்டர் பொருத்துதல்',
      'te-IN': 'సీలింగ్ ఫ్యాನ್ & రెగ్యులేటర్ సెటప్',
      'mr-IN': 'सीलिंग फॅन आणि रेग्युलेटर सेटअप',
    },
    'Modular Switchboard Fitting': {
      'en-IN': 'Modular Switchboard Fitting',
      'hi-IN': 'मॉड्यूलर स्विचबोर्ड फिटिंग',
      'kn-IN': 'ಮಾಡ್ಯುಲರ್ ಸ್ವಿಚ್‌ಬೋರ್ಡ್ ಫಿಟ್ಟಿಂಗ್',
      'ta-IN': 'மாடுலர் சுவிட்ச்போர்டு பொருத்துதல்',
      'te-IN': 'మాడ్యులర్ స్విచ్‌బోర్డ్ ఫిట్టింగ్',
      'mr-IN': 'मॉड्युलर स्विचबोर्ड फिटिंग',
    },
    'Shop LED Track Lighting': {
      'en-IN': 'Shop LED Track Lighting',
      'hi-IN': 'दुकान LED ट्रैक लाइटिंग',
      'kn-IN': 'ಅಂಗಡಿ LED ಟ್ರ್ಯಾಕ್ ಲೈಟಿಂಗ್',
      'ta-IN': 'கடை LED டிராக் லைட்டிங்',
      'te-IN': 'షాప్ LED ట్రాక్ లైటింగ్',
      'mr-IN': 'दुकान LED ट्रॅक लाइटिंग',
    },
  };
  return {
    ...photo,
    title: titleMap[photo.title]?.[lang] || photo.title,
  };
}

export function formatRupeesDaily(pay: number, lang: LanguageCode): string {
  const perDay: Record<LanguageCode, string> = {
    'en-IN': 'day',
    'hi-IN': 'दिन',
    'kn-IN': 'ದಿನ',
    'ta-IN': 'நாள்',
    'te-IN': 'రోజు',
    'mr-IN': 'दिवस',
  };
  return `₹${pay}/${perDay[lang]}`;
}

export function getLocalizedQuickPrompts(lang: LanguageCode): Array<{ label: string; query: string }> {
  const prompts: Record<LanguageCode, Array<{ label: string; query: string }>> = {
    'en-IN': [
      { label: 'BTM Layout Electrician', query: 'I am Karthik, Electrician in BTM Layout' },
      { label: 'Plumber in Bengaluru', query: 'Find Plumber jobs in Bengaluru' },
      { label: 'Fair Pay Check?', query: 'Which job has the fairest pay rate?' },
      { label: 'Employer Verified?', query: 'How verified is the employer and contact number?' },
    ],
    'hi-IN': [
      { label: 'BTM Layout इलेक्ट्रीशियन', query: 'मैं राजू, BTM Layout में इलेक्ट्रीशियन हूँ' },
      { label: 'बेंगलुरु प्लंबर काम', query: 'बेंगलुरु में प्लंबर का काम दिखाओ' },
      { label: 'सही वेतन कौन सा है?', query: 'किस काम में सबसे सही और उचित वेतन है?' },
      { label: 'मालिक की जांच व नंबर', query: 'नियोक्ता कैसे वेरिफाइड है और संपर्क नंबर क्या है?' },
    ],
    'kn-IN': [
      { label: 'BTM Layout ಎಲೆಕ್ಟ್ರಿಷಿಯನ್', query: 'ನಾನು ರಾಜು, BTM Layout ನಲ್ಲಿ ಎಲೆಕ್ಟ್ರಿಷಿಯನ್' },
      { label: 'ಬೆಂಗಳೂರು ಪ್ಲಂಬರ್ ಕೆಲಸ', query: 'ಬೆಂಗಳೂರಿನಲ್ಲಿ ಪ್ಲಂಬರ್ ಕೆಲಸ ಹುಡುಕಿ' },
      { label: 'ನ್ಯಾಯಯುತ ಕೂಲಿ ಯಾವುದು?', query: 'ಯಾವ ಕೆಲಸಕ್ಕೆ ಅತ್ಯುತ್ತಮ ನ್ಯಾಯಯುತ ಕೂಲಿ ಇದೆ?' },
      { label: 'ಮಾಲೀಕರ ಪರಿಶೀಲನೆ ಮತ್ತು ನಂಬರ್', query: 'ಮಾಲೀಕರು ಹೇಗೆ ವೆರಿಫೈಡ್ ಆಗಿದ್ದಾರೆ ಮತ್ತು ಫೋನ್ ನಂಬರ್?' },
    ],
    'ta-IN': [
      { label: 'BTM Layout எலக்ட்ரீஷியன்', query: 'நான் ராஜு, BTM Layout எலக்ட்ரீஷியன்' },
      { label: 'பெங்களூரு பிளம்பர் வேலை', query: 'பெங்களூருவில் பிளம்பர் வேலை காட்டு' },
      { label: 'நியாயமான சம்பளம் எது?', query: 'எந்த வேலைக்கு நியாயமான சம்பளம் உள்ளது?' },
      { label: 'முதலாளி சரிபார்ப்பு & எண்', query: 'முதலாளி எப்படி சரிபார்க்கப்பட்டார் மற்றும் தொடர்பு எண்?' },
    ],
    'te-IN': [
      { label: 'BTM Layout ఎలక్ట్రీషియన్', query: 'నేను రాజు, BTM Layout ఎలక్ట్రీషియన్' },
      { label: 'బెంగళూరు ప్లంబర్ పనులు', query: 'బెంగళూరులో ప్లంబర్ పనులు చూపించు' },
      { label: 'న్యాయమైన వేతనం ఏది?', query: 'ఏ పనికి అత్యంత న్యాయమైన వేతనం ఉంది?' },
      { label: 'యజమాని వెరిఫికేషన్ & నంబర్', query: 'యజమాని ఎలా వెరిఫై చేయబడ్డారు మరియు ఫోన్ నంబర్ ఏమిటి?' },
    ],
    'mr-IN': [
      { label: 'BTM Layout इलेक्ट्रिशियन', query: 'मी राजू, BTM Layout मध्ये इलेक्ट्रिशियन आहे' },
      { label: 'बेंगळुरू प्लंबर कामे', query: 'बेंगळुरू मध्ये प्लंबर कामे दाखवा' },
      { label: 'योग्य मजुरी कोणती?', query: 'कोणत्या कामाला सर्वात योग्य मजुरी आहे?' },
      { label: 'मालक पडताळणी आणि नंबर', query: 'मालक कसे व्हेरिफाइड आहेत आणि संपर्क नंबर काय आहे?' },
    ],
  };
  return prompts[lang] || prompts['en-IN'];
}

export const QUICK_PHRASE_TRANSLATIONS: Record<string, Partial<Record<LanguageCode, string>>> = {
  // Phrase 0: On the way
  'I have started and will reach the site in 20 minutes.': {
    'en-IN': 'I have started and will reach the site in 20 minutes.',
    'hi-IN': 'मैं निकल चुका हूँ और 20 मिनट में साइट पर पहुँच जाऊँगा।',
    'kn-IN': 'ನಾನು ಹೊರಟಿದ್ದೇನೆ, 20 ನಿಮಿಷಗಳಲ್ಲಿ ಸ್ಥಳಕ್ಕೆ ತಲುಪುತ್ತೇನೆ.',
    'ta-IN': 'நான் கிளம்பிவிட்டேன், 20 நிமிடத்தில் இடத்திற்கு வந்துவிடுவேன்.',
    'te-IN': 'నేను బయలుదేరాను, 20 నిమిషాల్లో సైట్‌కు చేరుకుంటాను.',
    'mr-IN': 'मी निघालो आहे आणि 20 मिनिटांत साइटवर पोहोचेन.',
  },
  // Phrase 1: Gate / Landmark
  'Please share the exact gate or landmark near the site.': {
    'en-IN': 'Please share the exact gate or landmark near the site.',
    'hi-IN': 'कृपया साइट के पास का सही गेट या लैंडमार्क बताएं।',
    'kn-IN': 'ದಯವಿಟ್ಟು ಸ್ಥಳದ ಹತ್ತಿರದ ಸರಿಯಾದ ಗೇಟ್ ಅಥವಾ ಗುರುತು ತಿಳಿಸಿ.',
    'ta-IN': 'இடத்திற்கு அருகிலுள்ள சரியான கேட் அல்லது அடையாளத்தைத் தெரிவிக்கவும்.',
    'te-IN': 'దయచేసి సైట్ దగ్గర ఉన్న సరైన గేట్ లేదా ల్యాండ్‌మార్క్ చెప్పండి.',
    'mr-IN': 'कृपया साइटजवळचा अचूक गेट किंवा खूण सांगा.',
  },
  // Phrase 2: Work complete / UPI
  'Work is complete. Please verify check-in and release UPI wage.': {
    'en-IN': 'Work is complete. Please verify check-in and release UPI wage.',
    'hi-IN': 'काम पूरा हो गया है। कृपया चेक-इन वेरिफाई करें और UPI से भुगतान करें।',
    'kn-IN': 'ಕೆಲಸ ಪೂರ್ಣಗೊಂಡಿದೆ. ದಯವಿಟ್ಟು ಚೆಕ್-ಇನ್ ಪರಿಶೀಲಿಸಿ UPI ಪಾವತಿ ಮಾಡಿ.',
    'ta-IN': 'வேலை முடிந்துவிட்டது. வருகையை உறுதி செய்து UPI மூலம் பணம் அனுப்பவும்.',
    'te-IN': 'పని పూర్తయింది. దయచేసి చెక్-ఇన్ వెరిఫై చేసి UPI ద్వారా చెల్లించండి.',
    'mr-IN': 'काम पूर्ण झाले आहे. कृपया चेक-इन तपासा आणि UPI मजुरी द्या.',
  },
  // Phrase 3: Tools ready
  'Can you confirm tools and materials are ready on site?': {
    'en-IN': 'Can you confirm tools and materials are ready on site?',
    'hi-IN': 'क्या साइट पर ज़रूरी औज़ार और सामग्री तैयार हैं?',
    'kn-IN': 'ಸ್ಥಳದಲ್ಲಿ ಅಗತ್ಯ ಉಪಕರಣಗಳು ಮತ್ತು ಸಾಮಗ್ರಿಗಳು ಸಿದ್ಧವಿವೆಯೇ?',
    'ta-IN': 'வேலை இடத்தில் கருவிகள் மற்றும் பொருட்கள் தயாராக உள்ளதா?',
    'te-IN': 'సైట్‌లో అవసరమైన టూల్స్ మరియు మెటీరియల్స్ సిద్ధంగా ఉన్నాయా?',
    'mr-IN': 'साइटवर आवश्यक साधने आणि साहित्य तयार आहेत का?',
  },
};
