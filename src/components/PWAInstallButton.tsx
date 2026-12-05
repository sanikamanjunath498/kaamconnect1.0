import React, { useState } from 'react';
import { Download, WifiOff, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { LanguageCode } from '../types';
import { UI_TRANSLATIONS } from '../data/i18n';

export const PWAInstallButton: React.FC<{
  variant?: 'header' | 'sidebar';
  language?: LanguageCode;
}> = ({ variant = 'header', language = 'en-IN' }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const t = UI_TRANSLATIONS[language]?.pwa || UI_TRANSLATIONS['en-IN'].pwa;

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={() => void install()}
        className={
          variant === 'sidebar'
            ? 'w-full bg-white/15 hover:bg-white/25 text-white border border-white/20 font-bold py-2 px-3 rounded-xl text-xs flex items-center justify-center gap-2 transition-colors'
            : 'inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl px-2.5 lg:px-3 py-1.5 text-xs font-bold whitespace-nowrap shrink-0 shadow-sm active:scale-95 transition-all'
        }
      >
        <Download className="w-3.5 h-3.5 shrink-0" />
        <span>{t.installApp}</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className={
            variant === 'sidebar'
              ? 'w-full bg-white/15 hover:bg-white/25 text-white border border-white/20 font-bold py-2 px-3 rounded-xl text-xs flex items-center justify-center gap-2 transition-colors'
              : 'inline-flex items-center gap-1.5 bg-white/15 lg:bg-[#EEF0FA] text-white lg:text-[#1B1F6B] border border-white/25 lg:border-indigo-200 rounded-xl px-2.5 py-1.5 text-xs font-bold whitespace-nowrap shrink-0'
          }
        >
          <Download className="w-3.5 h-3.5 shrink-0" />
          <span>{t.install}</span>
        </button>

        {showIOSGuide && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="w-full max-w-sm rounded-3xl bg-white p-5 shadow-xl space-y-3 text-slate-900">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-extrabold text-[#1B1F6B]">{t.iosModalTitle}</h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  className="text-slate-400 hover:text-slate-700"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {t.iosModalSubtitle}
                <br />
                {t.iosStep1Prefix} <strong>{t.iosStep1Share}</strong> {t.iosStep1Suffix}
                <br />
                {t.iosStep2}
                <br />
                {t.iosStep3}
              </p>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="w-full rounded-xl bg-[#1B1F6B] py-2 text-xs font-bold text-white"
              >
                {t.gotIt}
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};

export const OfflineIndicator: React.FC<{ language?: LanguageCode }> = ({ language = 'en-IN' }) => {
  const isOnline = useOnlineStatus();
  const t = UI_TRANSLATIONS[language]?.pwa || UI_TRANSLATIONS['en-IN'].pwa;

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="bg-amber-500 text-white px-4 py-1.5 text-[11px] font-bold flex items-center justify-center gap-2 shrink-0 z-30 shadow-sm"
    >
      <WifiOff className="w-3.5 h-3.5 shrink-0" />
      <span>{t.offlineBanner}</span>
    </div>
  );
};
