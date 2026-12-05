import React, { useEffect, useState } from 'react';
import { Globe, Search, ExternalLink, Loader2, ShieldCheck } from 'lucide-react';
import { LanguageCode, TradeType } from '../types';
import { TRADE_BENCHMARKS } from '../data/kaamData';
import { translateCity, translateTrade, UI_TRANSLATIONS } from '../data/i18n';

interface SearchGroundingCardProps {
  trade?: TradeType | string;
  city?: string;
  area?: string;
  pay?: number;
  defaultQuery: string;
  compactTitle?: string;
  language?: LanguageCode;
}

interface GroundedResult {
  answer: string;
  sources: Array<{ title: string; uri: string }>;
  isFallback?: boolean;
}

export const SearchGroundingCard: React.FC<SearchGroundingCardProps> = ({
  trade,
  city,
  area,
  pay,
  defaultQuery,
  compactTitle,
  language = 'en-IN',
}) => {
  const t = UI_TRANSLATIONS[language]?.searchGrounding || UI_TRANSLATIONS['en-IN'].searchGrounding;
  const [query, setQuery] = useState(defaultQuery);
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [result, setResult] = useState<GroundedResult | null>(null);

  useEffect(() => {
    setQuery(defaultQuery);
  }, [defaultQuery]);

  const buildLocalFallback = (): GroundedResult => {
    const resolvedTrade: TradeType =
      trade && trade in TRADE_BENCHMARKS ? (trade as TradeType) : 'Electrician';
    const benchmark = TRADE_BENCHMARKS[resolvedTrade];
    const cityStr = city ? translateCity(city, language) : '';
    const locationStr = [area, cityStr].filter(Boolean).join(', ') || 'India';
    const localizedTrade = translateTrade(resolvedTrade, language);

    return {
      answer: t.localBenchmarkReply(localizedTrade, locationStr, benchmark.marketRange, pay),
      sources: [],
      isFallback: true,
    };
  };

  const runSearch = async (searchQuery: string) => {
    const clean = searchQuery.trim();
    if (!clean) return;
    setLoading(true);
    setNotice(null);

    try {
      const controller = new AbortController();
      const timeoutId = window.setTimeout(() => controller.abort(), 7000);
      const res = await fetch('/api/search-grounding', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          query: clean,
          trade,
          city,
          area,
          pay,
          lang: language,
        }),
      });
      clearTimeout(timeoutId);

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || `HTTP ${res.status}`);
      }

      setResult({
        answer: data.answer || '',
        sources: Array.isArray(data.sources) ? data.sources : [],
        isFallback: false,
      });
    } catch {
      setNotice(t.fallbackNotice);
      setResult(buildLocalFallback());
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-3xl p-4 shadow-sm border border-slate-200/90 space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-xl bg-[#EEF0FA] text-[#1B1F6B] flex items-center justify-center shrink-0">
            <Globe className="w-4 h-4 text-[#C2410C]" />
          </div>
          <div>
            <h3 className="text-xs font-extrabold text-[#1B1F6B] leading-tight">
              {compactTitle || t.title}
            </h3>
            <p className="text-[10px] text-[#64748B] font-medium">
              {t.subtitle}
            </p>
          </div>
        </div>

        <button
          type="button"
          disabled={loading}
          onClick={() => void runSearch(query)}
          className="bg-[#1B1F6B] hover:bg-[#12154D] text-white text-[11px] font-bold px-3 py-1.5 rounded-xl flex items-center gap-1.5 shrink-0 disabled:opacity-50 active:scale-95 transition-transform"
        >
          {loading ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              {t.checking}
            </>
          ) : (
            <>
              <Search className="w-3.5 h-3.5" />
              {t.verifyLive}
            </>
          )}
        </button>
      </div>

      {/* Editable Query Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void runSearch(query);
        }}
        className="flex items-center gap-1.5"
      >
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t.placeholder}
          className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-1.5 text-[11px] font-medium text-slate-800 focus:outline-none focus:border-[#1B1F6B]"
        />
      </form>

      {notice && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-2.5 flex items-start gap-2 text-[11px] text-amber-900">
          <ShieldCheck className="w-4 h-4 text-[#C2410C] shrink-0 mt-0.5" />
          <span>{notice}</span>
        </div>
      )}

      {result && (
        <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-3 space-y-2">
          <p className="text-[11.5px] text-slate-800 leading-relaxed whitespace-pre-line">
            {result.answer}
          </p>

          {result.sources.length > 0 && (
            <div className="pt-2 border-t border-slate-200/80 space-y-1">
              <span className="text-[10px] font-bold text-[#64748B] block">
                {t.sourcesLabel}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {result.sources.slice(0, 4).map((src, idx) => (
                  <a
                    key={idx}
                    href={src.uri}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 bg-white border border-slate-200 hover:border-[#1B1F6B] text-[#1B1F6B] text-[10px] font-semibold px-2 py-1 rounded-lg max-w-full"
                  >
                    <span className="truncate max-w-[180px]">{src.title}</span>
                    <ExternalLink className="w-2.5 h-2.5 shrink-0" />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
