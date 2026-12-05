import React from 'react';
import { Volume2, VolumeX, RotateCcw, Sparkles } from 'lucide-react';
import { LanguageCode } from '../types';
import { GuidanceStep, getVoiceGuidance, SUPPORTED_LANGUAGES } from '../data/voiceGuide';
import { UI_TRANSLATIONS } from '../data/i18n';

interface VoiceCoPilotBannerProps {
  step: GuidanceStep;
  language: LanguageCode;
  autoSpeak: boolean;
  onToggleAutoSpeak: () => void;
  onReplayVoice: () => void;
}

export const VoiceCoPilotBanner: React.FC<VoiceCoPilotBannerProps> = ({
  step,
  language,
  autoSpeak,
  onToggleAutoSpeak,
  onReplayVoice,
}) => {
  const guidanceText = getVoiceGuidance(step, language);
  const langMeta = SUPPORTED_LANGUAGES.find((l) => l.code === language) || SUPPORTED_LANGUAGES[0];
  const t = UI_TRANSLATIONS[language]?.coPilot || UI_TRANSLATIONS['en-IN'].coPilot;

  const stepLabelMap: Record<GuidanceStep, string> = {
    chat: t.stepChat,
    gps: t.stepGps,
    jobs: t.stepJobs,
    trust: t.stepTrust,
    confirmed: t.stepConfirmed,
    passport: t.stepPassport,
    alerts: t.stepAlerts,
    employer: t.stepEmployer,
  };

  return (
    <div className="bg-[#EEF0FA] border-b border-indigo-200/80 px-4 lg:px-6 py-2 shrink-0 z-10">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-1.5 lg:gap-4">
        <div className="flex flex-col lg:flex-row lg:items-center gap-1 lg:gap-3 min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2 min-w-0">
            <div className="flex items-center gap-1.5 min-w-0">
              <span className="w-5 h-5 rounded-lg bg-[#1B1F6B] text-white flex items-center justify-center shrink-0">
                <Sparkles className="w-3 h-3 text-orange-300" />
              </span>
              <span className="text-[11px] font-extrabold text-[#1B1F6B] truncate">
                {t.title} · {langMeta.nativeLabel}
              </span>
              <span className="text-[10px] font-semibold text-[#C2410C] bg-white/80 border border-orange-200/80 px-1.5 py-0.5 rounded-md truncate">
                {stepLabelMap[step]}
              </span>
            </div>

            <div className="flex lg:hidden items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={onToggleAutoSpeak}
                title={autoSpeak ? t.muted : t.voiceOn}
                className={`px-2 py-1 rounded-lg text-[10px] font-bold flex items-center gap-1 border transition-colors ${
                  autoSpeak
                    ? 'bg-white text-[#1B1F6B] border-indigo-200'
                    : 'bg-slate-200/80 text-slate-600 border-slate-300'
                }`}
              >
                {autoSpeak ? <Volume2 className="w-3 h-3 text-[#C2410C]" /> : <VolumeX className="w-3 h-3" />}
                <span>{autoSpeak ? t.voiceOn : t.muted}</span>
              </button>

              <button
                type="button"
                onClick={onReplayVoice}
                className="bg-[#1B1F6B] hover:bg-[#12154D] text-white px-2 py-1 rounded-lg text-[10px] font-bold flex items-center gap-1 active:scale-95 transition-transform"
              >
                <RotateCcw className="w-3 h-3" />
                <span>{t.replayVoice}</span>
              </button>
            </div>
          </div>

          <p className="text-[11px] lg:text-xs text-slate-700 font-medium leading-snug line-clamp-2 lg:line-clamp-1">
            {guidanceText}
          </p>
        </div>

        <div className="hidden lg:flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onToggleAutoSpeak}
            title={autoSpeak ? t.muted : t.voiceOn}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold flex items-center gap-1 border transition-colors whitespace-nowrap ${
              autoSpeak
                ? 'bg-white text-[#1B1F6B] border-indigo-200'
                : 'bg-slate-200/80 text-slate-600 border-slate-300'
            }`}
          >
            {autoSpeak ? <Volume2 className="w-3.5 h-3.5 text-[#C2410C]" /> : <VolumeX className="w-3.5 h-3.5" />}
            <span>{autoSpeak ? t.voiceOn : t.muted}</span>
          </button>

          <button
            type="button"
            onClick={onReplayVoice}
            className="bg-[#1B1F6B] hover:bg-[#12154D] text-white px-2.5 py-1 rounded-lg text-[11px] font-bold flex items-center gap-1 active:scale-95 transition-transform whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{t.replayVoice}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
