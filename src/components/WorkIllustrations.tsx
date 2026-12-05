import React from 'react';
import { WorkPhoto } from '../types';

export const WorkIllustrationSvg: React.FC<{ type: WorkPhoto['svgType'] }> = ({ type }) => {
  if (type === 'db') {
    return (
      <svg viewBox="0 0 200 120" className="w-full h-24 object-cover bg-slate-800">
        <rect width="200" height="120" fill="#1E293B" />
        <rect x="45" y="15" width="110" height="90" rx="6" fill="#CBD5E1" stroke="#475569" strokeWidth="3" />
        <rect x="58" y="30" width="84" height="24" rx="2" fill="#0F172A" />
        <rect x="64" y="34" width="10" height="16" fill="#38BDF8" />
        <rect x="78" y="34" width="10" height="16" fill="#38BDF8" />
        <rect x="92" y="34" width="10" height="16" fill="#F97316" />
        <rect x="106" y="34" width="10" height="16" fill="#38BDF8" />
        <rect x="120" y="34" width="10" height="16" fill="#38BDF8" />
        <path d="M69 54 C69 75, 85 75, 85 95" stroke="#EF4444" strokeWidth="2.5" fill="none" />
        <path d="M97 54 C97 75, 110 75, 110 95" stroke="#3B82F6" strokeWidth="2.5" fill="none" />
        <path d="M125 54 C125 75, 132 75, 132 95" stroke="#22C55E" strokeWidth="2.5" fill="none" />
      </svg>
    );
  }
  if (type === 'fan') {
    return (
      <svg viewBox="0 0 200 120" className="w-full h-24 object-cover bg-amber-50">
        <rect width="200" height="120" fill="#FEF3C7" />
        <line x1="100" y1="0" x2="100" y2="48" stroke="#334155" strokeWidth="4" />
        <circle cx="100" cy="12" r="8" fill="#1B1F6B" />
        <ellipse cx="52" cy="54" rx="34" ry="7" fill="#C2410C" />
        <ellipse cx="148" cy="54" rx="34" ry="7" fill="#C2410C" />
        <circle cx="100" cy="54" r="16" fill="#1E293B" />
        <circle cx="100" cy="54" r="7" fill="#F59E0B" />
      </svg>
    );
  }
  if (type === 'switch') {
    return (
      <svg viewBox="0 0 200 120" className="w-full h-24 object-cover bg-slate-100">
        <rect width="200" height="120" fill="#E2E8F0" />
        <rect x="40" y="22" width="120" height="76" rx="10" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="3" />
        <rect x="56" y="38" width="16" height="44" rx="3" fill="#F1F5F9" stroke="#64748B" strokeWidth="1.5" />
        <rect x="80" y="38" width="16" height="44" rx="3" fill="#F1F5F9" stroke="#64748B" strokeWidth="1.5" />
        <circle cx="126" cy="50" r="11" fill="#F8FAFC" stroke="#475569" strokeWidth="2" />
        <circle cx="126" cy="46" r="2" fill="#0F172A" />
        <circle cx="121" cy="54" r="2" fill="#0F172A" />
        <circle cx="131" cy="54" r="2" fill="#0F172A" />
        <circle cx="126" cy="74" r="4" fill="#22C55E" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 200 120" className="w-full h-24 object-cover bg-indigo-950">
      <rect width="200" height="120" fill="#1E1B4B" />
      <line x1="20" y1="26" x2="180" y2="26" stroke="#94A3B8" strokeWidth="4" />
      <rect x="45" y="30" width="22" height="28" rx="4" fill="#F8FAFC" />
      <polygon points="45,58 67,58 85,110 27,110" fill="#FDE047" opacity="0.28" />
      <rect x="133" y="30" width="22" height="28" rx="4" fill="#F8FAFC" />
      <polygon points="133,58 155,58 173,110 115,110" fill="#FDE047" opacity="0.28" />
    </svg>
  );
};

export const PassportQrSvg: React.FC = () => (
  <svg viewBox="0 0 60 60" className="w-full h-full fill-[#1B1F6B]">
    <rect x="4" y="4" width="16" height="16" rx="2" fill="none" stroke="#1B1F6B" strokeWidth="4" />
    <rect x="9" y="9" width="6" height="6" />
    <rect x="40" y="4" width="16" height="16" rx="2" fill="none" stroke="#1B1F6B" strokeWidth="4" />
    <rect x="45" y="9" width="6" height="6" />
    <rect x="4" y="40" width="16" height="16" rx="2" fill="none" stroke="#1B1F6B" strokeWidth="4" />
    <rect x="9" y="45" width="6" height="6" />
    <rect x="26" y="6" width="6" height="6" />
    <rect x="26" y="16" width="8" height="6" />
    <rect x="6" y="26" width="10" height="6" />
    <rect x="22" y="26" width="14" height="8" fill="#C2410C" />
    <rect x="42" y="26" width="12" height="6" />
    <rect x="26" y="40" width="6" height="14" />
    <rect x="38" y="38" width="8" height="8" />
    <rect x="48" y="48" width="8" height="8" />
  </svg>
);

export const WorkerAvatarSvg: React.FC = () => (
  <svg className="w-14 h-14" viewBox="0 0 64 64">
    <circle cx="32" cy="24" r="12" fill="#9A3412" />
    <path d="M18 20 C18 11, 46 11, 46 20 Z" fill="#F97316" />
    <rect x="16" y="19" width="32" height="3" rx="1.5" fill="#EA580C" />
    <path d="M12 58 C12 43, 52 43, 52 58 Z" fill="#1E293B" />
  </svg>
);
