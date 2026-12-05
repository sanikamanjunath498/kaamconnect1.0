import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {
  MapPin,
  Navigation,
  ShieldCheck,
  AlertTriangle,
  Route as RouteIcon,
  ExternalLink,
  X,
} from 'lucide-react';
import { JobListing, LanguageCode, RadiusOption, TradeType } from '../types';
import {
  formatRupeesDaily,
  translateCity,
  translateTrade,
  translateWageStatus,
  UI_TRANSLATIONS,
} from '../data/i18n';

interface JobRadiusMapProps {
  centerLat: number;
  centerLng: number;
  centerLabel: string;
  radiusKm?: RadiusOption;
  onRadiusChange?: (radius: RadiusOption) => void;
  jobs: JobListing[];
  language: LanguageCode;
  onSelectJob: (jobId: string) => void;
  heightClassName?: string;
}

export const TRADE_PIN_STYLES: Record<
  TradeType,
  { background: string; borderColor: string; glyphColor: string; glyph: string; dotClass: string }
> = {
  Electrician: {
    background: '#1B1F6B',
    borderColor: '#12154D',
    glyphColor: '#FDE68A',
    glyph: 'E',
    dotClass: 'bg-[#1B1F6B]',
  },
  Plumber: {
    background: '#0284C7',
    borderColor: '#0369A1',
    glyphColor: '#FFFFFF',
    glyph: 'P',
    dotClass: 'bg-[#0284C7]',
  },
  Painter: {
    background: '#D97706',
    borderColor: '#92400E',
    glyphColor: '#FFFFFF',
    glyph: 'A',
    dotClass: 'bg-[#D97706]',
  },
  Mason: {
    background: '#7C3AED',
    borderColor: '#5B21B6',
    glyphColor: '#FFFFFF',
    glyph: 'M',
    dotClass: 'bg-[#7C3AED]',
  },
  Helper: {
    background: '#0D9488',
    borderColor: '#115E59',
    glyphColor: '#FFFFFF',
    glyph: 'H',
    dotClass: 'bg-[#0D9488]',
  },
};

const RADIUS_OPTIONS: Array<{ value: RadiusOption; label: string }> = [
  { value: 2, label: '2 km' },
  { value: 5, label: '5 km' },
  { value: 10, label: '10 km' },
  { value: 0, label: 'All City' },
];

export function buildGoogleMapsDirectionsUrl(
  originLat: number,
  originLng: number,
  destLat: number,
  destLng: number,
  mode: 'transit' | 'walking' | 'driving' = 'transit'
): string {
  return `https://www.google.com/maps/dir/?api=1&origin=${originLat},${originLng}&destination=${destLat},${destLng}&travelmode=${mode}`;
}

function RadiusCircleOverlay({
  centerLat,
  centerLng,
  radiusKm,
}: {
  centerLat: number;
  centerLng: number;
  radiusKm: RadiusOption;
}) {
  const map = useMap();
  const circleRef = useRef<google.maps.Circle | null>(null);

  useEffect(() => {
    if (!map || typeof google === 'undefined' || !google.maps?.Circle) return;

    if (radiusKm === 0) {
      if (circleRef.current) {
        circleRef.current.setMap(null);
      }
      map.panTo({ lat: centerLat, lng: centerLng });
      map.setZoom(11);
      return;
    }

    const radiusMeters = radiusKm * 1000;
    if (!circleRef.current) {
      circleRef.current = new google.maps.Circle({
        map,
        center: { lat: centerLat, lng: centerLng },
        radius: radiusMeters,
        strokeColor: '#1B1F6B',
        strokeOpacity: 0.75,
        strokeWeight: 2,
        fillColor: '#C2410C',
        fillOpacity: 0.11,
        clickable: false,
      });
    } else {
      if (circleRef.current.getMap() !== map) {
        circleRef.current.setMap(map);
      }
      circleRef.current.setCenter({ lat: centerLat, lng: centerLng });
      circleRef.current.setRadius(radiusMeters);
    }

    map.panTo({ lat: centerLat, lng: centerLng });
    const targetZoom = radiusKm === 2 ? 13 : radiusKm === 5 ? 12 : 11;
    map.setZoom(targetZoom);
  }, [map, centerLat, centerLng, radiusKm]);

  useEffect(() => {
    return () => {
      if (circleRef.current) {
        circleRef.current.setMap(null);
        circleRef.current = null;
      }
    };
  }, []);

  return null;
}

function RoutePolylineOverlay({
  originLat,
  originLng,
  destLat,
  destLng,
  travelMode,
  onRouteComputed,
}: {
  originLat: number;
  originLng: number;
  destLat: number;
  destLng: number;
  travelMode: 'TRANSIT' | 'WALKING';
  onRouteComputed: (summary: { distanceKm: string; etaMins: number } | null) => void;
}) {
  const map = useMap();
  const routesLib = useMapsLibrary('routes');
  const polylinesRef = useRef<google.maps.Polyline[]>([]);
  const lastFetchedKeyRef = useRef<string | null>(null);
  const onRouteComputedRef = useRef(onRouteComputed);

  useEffect(() => {
    onRouteComputedRef.current = onRouteComputed;
  });

  const originKey = `${originLat.toFixed(5)},${originLng.toFixed(5)}`;
  const destKey = `${destLat.toFixed(5)},${destLng.toFixed(5)}`;

  useEffect(() => {
    if (!map || !routesLib?.Route?.computeRoutes) return;

    const requestKey = `${originKey}->${destKey}:${travelMode}`;
    if (lastFetchedKeyRef.current === requestKey) return;

    let cancelled = false;
    polylinesRef.current.forEach((p) => p.setMap(null));
    polylinesRef.current = [];

    const routePromise = routesLib.Route.computeRoutes({
      origin: { lat: originLat, lng: originLng },
      destination: { lat: destLat, lng: destLng },
      travelMode: travelMode as google.maps.TravelMode,
      fields: ['path', 'distanceMeters', 'durationMillis', 'viewport'],
    });
    const timeoutPromise = new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error('Route timeout')), 7000)
    );

    Promise.race([routePromise, timeoutPromise])
      .then(({ routes }) => {
        if (cancelled) return;
        lastFetchedKeyRef.current = requestKey;
        const primary = routes?.[0];
        if (!primary) {
          onRouteComputedRef.current(null);
          return;
        }
        const newPolylines = primary.createPolylines();
        newPolylines.forEach((p: google.maps.Polyline) => {
          p.setOptions({
            strokeColor: '#C2410C',
            strokeWeight: 5,
            strokeOpacity: 0.9,
          });
          p.setMap(map);
        });
        polylinesRef.current = newPolylines;
        if (primary.viewport) {
          map.fitBounds(primary.viewport);
        }
        const distKm = ((primary.distanceMeters ?? 0) / 1000).toFixed(1);
        const mins = Math.max(2, Math.round((primary.durationMillis ?? 0) / 60000));
        onRouteComputedRef.current({ distanceKm: distKm, etaMins: mins });
      })
      .catch(() => {
        if (cancelled) return;
        lastFetchedKeyRef.current = requestKey;
        onRouteComputedRef.current(null);
      });

    return () => {
      cancelled = true;
    };
  }, [map, routesLib, originKey, destKey, travelMode, originLat, originLng, destLat, destLng]);

  useEffect(() => {
    return () => {
      polylinesRef.current.forEach((p) => p.setMap(null));
      polylinesRef.current = [];
    };
  }, []);

  return null;
}

function JobMarkerItem({
  job,
  isSelected,
  onSelectMarker,
  onInspectJob,
}: {
  job: JobListing;
  isSelected: boolean;
  onSelectMarker: (jobId: string, marker: google.maps.marker.AdvancedMarkerElement) => void;
  onInspectJob: (jobId: string) => void;
}) {
  const [markerRef, marker] = useAdvancedMarkerRef();

  const handleClick = useCallback(() => {
    if (marker) {
      onSelectMarker(job.id, marker);
    } else {
      onInspectJob(job.id);
    }
  }, [marker, job.id, onSelectMarker, onInspectJob]);

  const tradeStyle = TRADE_PIN_STYLES[job.trade] || TRADE_PIN_STYLES.Electrician;

  const pinColors =
    job.status === 'Accepted'
      ? { background: '#059669', borderColor: '#065F46', glyphColor: '#FFFFFF', glyph: '✓' }
      : !job.isFair || job.asksAdvanceFee || !job.employer.verified
      ? { background: '#DC2626', borderColor: '#991B1B', glyphColor: '#FFFFFF', glyph: '!' }
      : {
          background: tradeStyle.background,
          borderColor: tradeStyle.borderColor,
          glyphColor: tradeStyle.glyphColor,
          glyph: tradeStyle.glyph,
        };

  return (
    <AdvancedMarker
      ref={markerRef}
      position={{ lat: job.lat, lng: job.lng }}
      title={`${job.trade}: ${job.title} (${job.payLabel})`}
      zIndex={isSelected ? 1000 : 10}
      onClick={handleClick}
    >
      <Pin
        background={pinColors.background}
        borderColor={pinColors.borderColor}
        glyphColor={pinColors.glyphColor}
        glyphText={pinColors.glyph}
        scale={isSelected ? 1.2 : 0.96}
      />
    </AdvancedMarker>
  );
}

export const JobRadiusMap: React.FC<JobRadiusMapProps> = ({
  centerLat,
  centerLng,
  centerLabel,
  radiusKm = 5,
  onRadiusChange,
  jobs,
  language,
  onSelectJob,
  heightClassName = 'h-56 lg:h-[360px]',
}) => {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [selectedMarker, setSelectedMarker] =
    useState<google.maps.marker.AdvancedMarkerElement | null>(null);
  const [routeTargetJobId, setRouteTargetJobId] = useState<string | null>(null);
  const [travelMode, setTravelMode] = useState<'TRANSIT' | 'WALKING'>('TRANSIT');
  const [routeSummary, setRouteSummary] = useState<{ distanceKm: string; etaMins: number } | null>(
    null
  );

  const activeJob = jobs.find((j) => j.id === selectedId) || null;
  const routeJob = jobs.find((j) => j.id === routeTargetJobId) || null;

  const handleSelectMarker = useCallback(
    (jobId: string, marker: google.maps.marker.AdvancedMarkerElement) => {
      setSelectedId(jobId);
      setSelectedMarker(marker);
    },
    []
  );

  const handleCloseInfo = useCallback(() => {
    setSelectedId(null);
    setSelectedMarker(null);
  }, []);

  const tMap = UI_TRANSLATIONS[language]?.map || UI_TRANSLATIONS['en-IN'].map;
  const localizedRadiusOptions: Array<{ value: RadiusOption; label: string }> = [
    { value: 2, label: tMap.radiusLabel(2) },
    { value: 5, label: tMap.radiusLabel(5) },
    { value: 10, label: tMap.radiusLabel(10) },
    { value: 0, label: tMap.allCity },
  ];

  const radiusHeading = radiusKm === 0 ? tMap.allCity : tMap.radiusLabel(radiusKm);

  if (!apiKey) {
    return (
      <div className="bg-white rounded-3xl p-3.5 border border-slate-200 shadow-2xs space-y-2.5">
        <div className="flex items-center justify-between text-xs font-bold text-[#1B1F6B]">
          <span className="flex items-center gap-1.5">
            <Navigation className="w-3.5 h-3.5 text-[#C2410C]" />
            {radiusHeading} · {centerLabel}
          </span>
          <span className="text-[10.5px] text-[#64748B]">
            {jobs.length} {tMap.plotted}
          </span>
        </div>
        {onRadiusChange && (
          <div className="grid grid-cols-4 gap-1 bg-slate-100 p-1 rounded-xl">
            {localizedRadiusOptions.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => onRadiusChange(opt.value)}
                className={`py-1 rounded-lg text-[10.5px] font-bold transition-colors ${
                  radiusKm === opt.value
                    ? 'bg-[#1B1F6B] text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        )}
        <p className="text-[11px] text-[#64748B]">
          {tMap.apiKeyMissingDesc} ({centerLabel})
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl p-3 border border-slate-200/90 shadow-2xs space-y-2.5">
      <div className="flex items-center justify-between gap-2 px-1">
        <div className="flex items-center gap-1.5 min-w-0">
          <span className="w-6 h-6 rounded-lg bg-[#EEF0FA] text-[#1B1F6B] flex items-center justify-center shrink-0">
            <Navigation className="w-3.5 h-3.5 text-[#C2410C]" />
          </span>
          <div className="min-w-0">
            <p className="text-[11px] font-extrabold text-[#1B1F6B] truncate">
              {tMap.googleMapActive} · {radiusHeading}
            </p>
            <p className="text-[10px] text-[#64748B] truncate">{centerLabel}</p>
          </div>
        </div>
        <span className="text-[10px] font-bold bg-[#EEF0FA] text-[#1B1F6B] px-2 py-1 rounded-full shrink-0 tabular-nums">
          {jobs.length} {tMap.pins}
        </span>
      </div>

      {/* Adjustable Radius Selector (2 km / 5 km / 10 km / All City) */}
      {onRadiusChange && (
        <div className="grid grid-cols-4 gap-1 bg-slate-100 p-1 rounded-xl">
          {localizedRadiusOptions.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => onRadiusChange(opt.value)}
              className={`py-1 rounded-lg text-[10.5px] font-bold transition-all ${
                radiusKm === opt.value
                  ? 'bg-[#1B1F6B] text-white shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}

      {/* Active Route Preview Bar */}
      {routeJob && (
        <div className="bg-[#EEF0FA] border border-indigo-200 rounded-2xl p-2.5 flex items-center justify-between gap-2 text-[11px]">
          <div className="min-w-0">
            <p className="font-extrabold text-[#1B1F6B] truncate flex items-center gap-1">
              <RouteIcon className="w-3.5 h-3.5 text-[#C2410C] shrink-0" />
              {tMap.directions} · {routeJob.area}:{' '}
              {routeSummary ? `${routeSummary.distanceKm} km · ~${routeSummary.etaMins} min` : routeJob.distanceLabel}
            </p>
            <div className="flex items-center gap-1.5 mt-1">
              {(['TRANSIT', 'WALKING'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setTravelMode(m)}
                  className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                    travelMode === m
                      ? 'bg-[#1B1F6B] text-white'
                      : 'bg-white text-slate-700 border border-slate-200'
                  }`}
                >
                  {m === 'TRANSIT' ? tMap.busMetro : tMap.walk}
                </button>
              ))}
              <a
                href={buildGoogleMapsDirectionsUrl(
                  centerLat,
                  centerLng,
                  routeJob.lat,
                  routeJob.lng,
                  travelMode === 'WALKING' ? 'walking' : 'transit'
                )}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 bg-[#C2410C] text-white px-2 py-0.5 rounded-md text-[10px] font-bold"
              >
                {tMap.turnByTurn}
                <ExternalLink className="w-2.5 h-2.5" />
              </a>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setRouteTargetJobId(null);
              setRouteSummary(null);
            }}
            className="text-slate-500 hover:text-slate-900 p-1 shrink-0"
            aria-label={tMap.directions}
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Explicit sized container required for Google Map rendering */}
      <div className={`w-full ${heightClassName} rounded-2xl overflow-hidden border border-slate-200 relative`}>
        <GoogleMap
          mapId="DEMO_MAP_ID"
          defaultCenter={{ lat: centerLat, lng: centerLng }}
          defaultZoom={12}
          gestureHandling="greedy"
          disableDefaultUI
          zoomControl
          // Attribution ID for AI Studio Google Maps integration
          internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
          style={{ width: '100%', height: '100%' }}
        >
            <RadiusCircleOverlay
              centerLat={centerLat}
              centerLng={centerLng}
              radiusKm={radiusKm}
            />

            {routeJob && (
              <RoutePolylineOverlay
                originLat={centerLat}
                originLng={centerLng}
                destLat={routeJob.lat}
                destLng={routeJob.lng}
                travelMode={travelMode}
                onRouteComputed={setRouteSummary}
              />
            )}

            {/* Worker / Search Center Pin */}
            <AdvancedMarker
              position={{ lat: centerLat, lng: centerLng }}
              title={`${tMap.center} ${centerLabel}`}
              zIndex={900}
            >
              <Pin
                background="#C2410C"
                borderColor="#7C2D12"
                glyphColor="#FFFFFF"
                scale={1.05}
              />
            </AdvancedMarker>

            {/* Trade-Colored Matching Job Markers */}
            {jobs.slice(0, 24).map((job) => (
              <JobMarkerItem
                key={job.id}
                job={job}
                isSelected={selectedId === job.id}
                onSelectMarker={handleSelectMarker}
                onInspectJob={onSelectJob}
              />
            ))}

            {activeJob && selectedMarker && (
              <InfoWindow
                anchor={selectedMarker}
                maxWidth={240}
                onCloseClick={handleCloseInfo}
              >
                <div className="p-1 space-y-1.5 text-slate-900">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold uppercase text-[#C2410C]">
                      {translateTrade(activeJob.trade, language)}
                    </span>
                    <span className="text-[10px] font-semibold text-slate-500">
                      {activeJob.distanceLabel}
                    </span>
                  </div>
                  <p className="text-xs font-extrabold leading-tight">{activeJob.title}</p>
                  <p className="text-[11px] text-slate-600">
                    {activeJob.area}, {translateCity(activeJob.city, language)}
                  </p>
                  <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                    <span className="text-[#1B1F6B]">
                      {formatRupeesDaily(activeJob.pay, language)}
                    </span>
                    <span className={activeJob.isFair ? 'text-emerald-700' : 'text-red-700'}>
                      {translateWageStatus(activeJob.wageStatus, language)}
                    </span>
                  </div>
                  <p className="text-[10.5px] text-slate-700 flex items-center gap-1">
                    {activeJob.employer.verified ? (
                      <ShieldCheck className="w-3 h-3 text-emerald-600 shrink-0" />
                    ) : (
                      <AlertTriangle className="w-3 h-3 text-red-600 shrink-0" />
                    )}
                    <span className="truncate">{activeJob.employer.name}</span>
                  </p>
                  <div className="grid grid-cols-2 gap-1.5 pt-0.5">
                    <button
                      type="button"
                      onClick={() => onSelectJob(activeJob.id)}
                      className="bg-[#C2410C] text-white text-[10.5px] font-bold py-1.5 px-2 rounded-lg"
                    >
                      {tMap.inspectJob}
                    </button>
                    <button
                      type="button"
                      onClick={() => setRouteTargetJobId(activeJob.id)}
                      className="bg-[#1B1F6B] text-white text-[10.5px] font-bold py-1.5 px-2 rounded-lg flex items-center justify-center gap-1"
                    >
                      <RouteIcon className="w-3 h-3" />
                      {tMap.directions}
                    </button>
                  </div>
                </div>
              </InfoWindow>
            )}
          </GoogleMap>
      </div>

      {/* Trade-Colored Pin Legend */}
      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[10px] text-[#64748B] px-1">
        <span className="inline-flex items-center gap-1 font-semibold text-slate-700">
          <MapPin className="w-3 h-3 text-[#C2410C]" />
          {tMap.you}
        </span>
        {(Object.keys(TRADE_PIN_STYLES) as TradeType[]).map((t) => (
          <span key={t} className="inline-flex items-center gap-1">
            <span className={`w-2 h-2 rounded-full ${TRADE_PIN_STYLES[t].dotClass}`} />
            {translateTrade(t, language)}
          </span>
        ))}
        <span className="inline-flex items-center gap-1 text-red-700 font-semibold">
          <span className="w-2 h-2 rounded-full bg-red-600" />
          {tMap.risk}
        </span>
      </div>
    </div>
  );
};
