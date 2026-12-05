import QRCode from 'qrcode';
import { WorkerProfile } from '../types';
import { normalizePassportId } from '../services/firestoreSync';

export function buildPassportInspectUrl(profile: WorkerProfile): string {
  const origin =
    typeof window !== 'undefined' && window.location?.origin
      ? window.location.origin
      : 'https://kaamconnect.app';
  const params = new URLSearchParams({
    passport: normalizePassportId(profile.passportCode),
    name: profile.name,
    trade: profile.trade,
    area: profile.area,
    jobs: String(profile.verifiedJobs),
    rating: String(profile.rating),
    earned: String(profile.totalVerifiedEarnings),
  });
  return `${origin}/?${params.toString()}`;
}

export async function generatePassportQrDataUrl(inspectUrl: string): Promise<string> {
  return QRCode.toDataURL(inspectUrl, {
    width: 280,
    margin: 2,
    color: {
      dark: '#1B1F6B',
      light: '#FFFFFF',
    },
    errorCorrectionLevel: 'M',
  });
}

export function buildWhatsAppPassportUrl(profile: WorkerProfile, inspectUrl: string): string {
  const text = [
    `*KaamConnect Verified Skill Passport* (${profile.passportCode})`,
    `Worker: ${profile.name} | Trade: ${profile.trade}`,
    `Area: ${profile.area} | Experience: ${profile.experience}`,
    `Rating: ${profile.rating}★ | Verified Jobs: ${profile.verifiedJobs} | Verified Earned: Rs ${profile.totalVerifiedEarnings.toLocaleString('en-IN')}`,
    `Inspect & Verify Passport: ${inspectUrl}`,
  ].join('\n');
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}

export async function renderPassportCardPng(
  profile: WorkerProfile,
  qrDataUrl: string
): Promise<string> {
  const canvas = document.createElement('canvas');
  canvas.width = 960;
  canvas.height = 560;
  const ctx = canvas.getContext('2d');
  if (!ctx) return qrDataUrl;

  // Card background
  ctx.fillStyle = '#F8FAFC';
  ctx.fillRect(0, 0, 960, 560);

  // Outer card frame
  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = '#CBD5E1';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(24, 24, 912, 512, 28);
  ctx.fill();
  ctx.stroke();

  // Top Indigo Banner
  ctx.fillStyle = '#1B1F6B';
  ctx.beginPath();
  ctx.roundRect(24, 24, 912, 132, [28, 28, 0, 0]);
  ctx.fill();

  // Terracotta accent bar
  ctx.fillStyle = '#C2410C';
  ctx.fillRect(24, 150, 912, 8);

  // Header brand text
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 34px Poppins, sans-serif';
  ctx.fillText('KaamConnect Skill Passport', 60, 82);

  ctx.fillStyle = '#C7D2FE';
  ctx.font = '600 20px Poppins, sans-serif';
  ctx.fillText('AI-Verified Tradesperson Credential · Zero Middlemen', 60, 120);

  // Passport code badge top-right
  ctx.fillStyle = '#C2410C';
  ctx.beginPath();
  ctx.roundRect(700, 54, 200, 56, 14);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 24px Poppins, sans-serif';
  ctx.fillText(profile.passportCode, 730, 91);

  // Worker Identity section
  ctx.fillStyle = '#1B1F6B';
  ctx.font = 'bold 40px Poppins, sans-serif';
  ctx.fillText(profile.name, 60, 224);

  ctx.fillStyle = '#C2410C';
  ctx.font = 'bold 24px Poppins, sans-serif';
  ctx.fillText(`${profile.trade} · ${profile.area}`, 60, 264);

  ctx.fillStyle = '#475569';
  ctx.font = '600 20px Poppins, sans-serif';
  ctx.fillText(`Experience: ${profile.experience}`, 60, 300);

  // 3 KPI boxes
  const stats = [
    { label: 'RATING', value: `${profile.rating} ★`, color: '#1B1F6B' },
    { label: 'VERIFIED JOBS', value: String(profile.verifiedJobs), color: '#047857' },
    {
      label: 'VERIFIED EARNED',
      value: `Rs ${profile.totalVerifiedEarnings.toLocaleString('en-IN')}`,
      color: '#C2410C',
    },
  ];
  stats.forEach((s, idx) => {
    const x = 60 + idx * 195;
    const y = 334;
    ctx.fillStyle = '#EEF0FA';
    ctx.beginPath();
    ctx.roundRect(x, y, 180, 96, 18);
    ctx.fill();
    ctx.fillStyle = '#64748B';
    ctx.font = 'bold 14px Poppins, sans-serif';
    ctx.fillText(s.label, x + 16, y + 30);
    ctx.fillStyle = s.color;
    ctx.font = 'bold 26px Poppins, sans-serif';
    ctx.fillText(s.value, x + 16, y + 72);
  });

  // Top AI Badge footer
  const topBadge =
    profile.workPhotos[0]?.verifiedBadge ||
    profile.skills[0]?.badge ||
    'Gemini Vision Verified Work';
  ctx.fillStyle = '#ECFDF5';
  ctx.beginPath();
  ctx.roundRect(60, 452, 565, 52, 14);
  ctx.fill();
  ctx.fillStyle = '#065F46';
  ctx.font = 'bold 18px Poppins, sans-serif';
  ctx.fillText(`✓ ${topBadge}`, 80, 485);

  // QR Code panel on right
  ctx.fillStyle = '#F8FAFC';
  ctx.strokeStyle = '#E2E8F0';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(658, 190, 242, 314, 20);
  ctx.fill();
  ctx.stroke();

  const qrImg = await new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = qrDataUrl;
  });
  ctx.drawImage(qrImg, 679, 206, 200, 200);

  ctx.fillStyle = '#1B1F6B';
  ctx.font = 'bold 16px Poppins, sans-serif';
  ctx.fillText('SCAN TO VERIFY', 710, 440);
  ctx.fillStyle = '#64748B';
  ctx.font = '500 13px Poppins, sans-serif';
  ctx.fillText('Live KaamConnect Record', 694, 464);

  return canvas.toDataURL('image/png');
}
