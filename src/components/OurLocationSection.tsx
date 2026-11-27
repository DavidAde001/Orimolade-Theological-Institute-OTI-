import React, { useState, useCallback, useEffect } from 'react';
import {
  APIProvider,
  Map as GoogleMap,
  AdvancedMarker,
  InfoWindow,
  useAdvancedMarkerRef,
  useMap,
  useApiLoadingStatus,
  APILoadingStatus
} from '@vis.gl/react-google-maps';
import { MapPin, Navigation, Crosshair, ExternalLink } from 'lucide-react';
import { INSTITUTION_INFO } from '../data/institutionData';
import { useTheme } from '../context/ThemeContext';
import { AnimatedSection, SpotlightCard, TextReveal } from './AnimatedSection';

const OTI_COORDINATES = {
  lat: 8.511282,
  lng: 4.592990
};

const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${OTI_COORDINATES.lat},${OTI_COORDINATES.lng}`;
const MAPS_SEARCH_URL = `https://www.google.com/maps/search/?api=1&query=${OTI_COORDINATES.lat},${OTI_COORDINATES.lng}`;

const CampusMapCanvas: React.FC<{ isDark: boolean }> = ({ isDark }) => {
  const map = useMap();
  const status = useApiLoadingStatus();
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);

  const handleRecenter = useCallback(() => {
    if (map) {
      map.panTo(OTI_COORDINATES);
      map.setZoom(16);
    }
    setInfoOpen(true);
  }, [map]);

  useEffect(() => {
    const onFocusCampusMap = () => {
      handleRecenter();
    };
    window.addEventListener('oti-focus-campus-map', onFocusCampusMap);
    return () => window.removeEventListener('oti-focus-campus-map', onFocusCampusMap);
  }, [handleRecenter]);

  if (status === APILoadingStatus.FAILED || status === APILoadingStatus.AUTH_FAILURE) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-zinc-100 dark:bg-[#0B1120] text-zinc-700 dark:text-slate-300 space-y-4">
        <div className="w-12 h-12 rounded-2xl bg-[#BE123C]/10 text-[#BE123C] dark:text-rose-400 flex items-center justify-center">
          <MapPin className="w-6 h-6" />
        </div>
        <div className="space-y-1 max-w-md">
          <p className="font-display-modern font-bold text-lg text-zinc-950 dark:text-white">
            Orimolade Theological Institute
          </p>
          <p className="text-xs text-zinc-600 dark:text-slate-400">
            Interactive map unavailable right now. Use the button below to open our exact coordinates ({OTI_COORDINATES.lat}, {OTI_COORDINATES.lng}) in Google Maps.
          </p>
        </div>
        <a
          href={DIRECTIONS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-zinc-950 hover:bg-[#BE123C] dark:bg-rose-600 dark:hover:bg-rose-500 rounded-full transition-colors"
        >
          <Navigation className="w-3.5 h-3.5" />
          <span>Get Directions</span>
        </a>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full">
      <GoogleMap
        defaultCenter={OTI_COORDINATES}
        defaultZoom={16}
        mapId="DEMO_MAP_ID"
        colorScheme={isDark ? 'DARK' : 'LIGHT'}
        gestureHandling="cooperative"
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        style={{ width: '100%', height: '100%' }}
      >
        <AdvancedMarker
          ref={markerRef}
          position={OTI_COORDINATES}
          title="Orimolade Theological Institute"
          onClick={() => setInfoOpen((prev) => !prev)}
        >
          <div className="flex flex-col items-center cursor-pointer group select-none">
            <div className="px-3 py-1.5 rounded-xl bg-zinc-950 text-white text-xs font-semibold shadow-lg border border-white/20 whitespace-nowrap flex items-center gap-2 mb-1.5 group-hover:bg-[#BE123C] transition-colors">
              <span className="w-2 h-2 rounded-full bg-[#E11D48] group-hover:bg-white shrink-0" />
              <span>Orimolade Theological Institute</span>
            </div>
            <div className="relative flex items-center justify-center">
              <span className="absolute w-7 h-7 rounded-full bg-[#BE123C]/30 animate-ping" />
              <span className="relative w-4 h-4 rounded-full bg-[#BE123C] border-2 border-white shadow-md" />
            </div>
          </div>
        </AdvancedMarker>

        {infoOpen && marker && (
          <InfoWindow
            anchor={marker}
            maxWidth={270}
            onCloseClick={() => setInfoOpen(false)}
          >
            <div className="p-1 text-zinc-900 space-y-2">
              <div>
                <p className="font-bold text-sm text-zinc-950 leading-snug">
                  Orimolade Theological Institute
                </p>
                <p className="text-[11px] text-zinc-600 mt-1 leading-relaxed">
                  Etche Educational Resource Center, Sango-Niger Basin Road, Beside Mount Sinai, Ilorin.
                </p>
              </div>
              <div className="pt-1 border-t border-zinc-200 flex items-center justify-between gap-2">
                <span className="text-[10px] font-mono text-zinc-500">
                  {OTI_COORDINATES.lat}, {OTI_COORDINATES.lng}
                </span>
                <a
                  href={DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#BE123C] hover:underline"
                >
                  <span>Directions</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>

      {/* Quick Re-center Campus Control */}
      <button
        type="button"
        onClick={handleRecenter}
        title="Center map on Orimolade Theological Institute"
        className="absolute bottom-4 left-4 z-10 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/95 dark:bg-zinc-900/95 text-zinc-900 dark:text-white border border-zinc-200 dark:border-white/15 text-xs font-semibold shadow-md hover:border-[#BE123C] dark:hover:border-rose-400 transition-colors cursor-pointer backdrop-blur-sm"
      >
        <Crosshair className="w-3.5 h-3.5 text-[#BE123C] dark:text-rose-400" />
        <span>Center on Campus</span>
      </button>
    </div>
  );
};

export const OurLocationSection: React.FC = () => {
  const { theme } = useTheme();
  const apiKey = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined) || '';

  return (
    <section
      id="our-location-section"
      className="py-24 lg:py-32 bg-[#F8FAFC] dark:bg-[#050811] border-t border-zinc-200/80 dark:border-white/[0.08] overflow-hidden"
      aria-label="Our Location"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Location Details & Get Directions CTA */}
          <AnimatedSection animation="fade-left" className="lg:col-span-5 flex flex-col justify-between">
            <div className="space-y-6">
              <p className="text-xs font-mono-tabular font-semibold tracking-wide text-[#BE123C] dark:text-rose-400">
                Campus Map · Ilorin, Kwara State
              </p>

              <TextReveal>
                <h2 className="font-display-modern text-3xl sm:text-4xl lg:text-5xl font-bold text-zinc-950 dark:text-white tracking-tight leading-[1.08]">
                  Our Location
                </h2>
              </TextReveal>

              <p className="text-base text-zinc-600 dark:text-slate-300 leading-relaxed">
                Visit <strong className="font-semibold text-zinc-950 dark:text-white">{INSTITUTION_INFO.name}</strong> in Ilorin for admissions enquiries, academic programmes, and campus tours.
              </p>

              <SpotlightCard className="p-6 rounded-3xl bg-white dark:bg-[#0B1120] border border-zinc-200/80 dark:border-white/[0.09] shadow-xs">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-[#BE123C]/10 dark:bg-rose-500/15 text-[#BE123C] dark:text-rose-400 flex items-center justify-center shrink-0 mt-0.5">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div className="space-y-1">
                      <span className="text-xs font-mono-tabular font-semibold text-zinc-500 dark:text-slate-400 block">
                        Campus Address
                      </span>
                      <p className="text-sm font-medium text-zinc-900 dark:text-slate-100 leading-relaxed">
                        {INSTITUTION_INFO.fullAddress}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-zinc-200/70 dark:border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs">
                    <span className="text-zinc-500 dark:text-slate-400">GPS Coordinates</span>
                    <span className="font-mono-tabular font-semibold text-zinc-950 dark:text-white">
                      {OTI_COORDINATES.lat}, {OTI_COORDINATES.lng}
                    </span>
                  </div>
                </div>
              </SpotlightCard>
            </div>

            <div className="pt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-xs sm:text-sm font-semibold text-white bg-zinc-950 hover:bg-[#BE123C] dark:bg-rose-600 dark:hover:bg-rose-500 rounded-full shadow-md transition-colors cursor-pointer whitespace-nowrap"
              >
                <Navigation className="w-4 h-4" />
                <span>Get Directions</span>
              </a>

              <a
                href={MAPS_SEARCH_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-3.5 text-xs sm:text-sm font-semibold text-zinc-900 dark:text-white bg-white dark:bg-white/[0.06] border border-zinc-200 dark:border-white/15 hover:border-zinc-400 dark:hover:border-white/30 rounded-full transition-colors whitespace-nowrap"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </AnimatedSection>

          {/* Right Column: Interactive Google Map with Explicit Height */}
          <AnimatedSection animation="scale" delay={100} className="lg:col-span-7">
            <div className="w-full h-[380px] sm:h-[440px] lg:h-[490px] rounded-3xl overflow-hidden border border-zinc-200/80 dark:border-white/10 bg-zinc-100 dark:bg-[#0B1120] shadow-lg">
              {apiKey ? (
                <APIProvider
                  apiKey={apiKey}
                  libraries={['marker']}
                  language="en"
                  region="NG"
                >
                  <CampusMapCanvas isDark={theme === 'dark'} />
                </APIProvider>
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#BE123C]/10 text-[#BE123C] dark:text-rose-400 flex items-center justify-center">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div className="space-y-1.5 max-w-md">
                    <p className="font-display-modern text-lg font-bold text-zinc-950 dark:text-white">
                      Orimolade Theological Institute
                    </p>
                    <p className="text-xs text-zinc-600 dark:text-slate-400">
                      {INSTITUTION_INFO.fullAddress} ({OTI_COORDINATES.lat}, {OTI_COORDINATES.lng})
                    </p>
                  </div>
                  <a
                    href={DIRECTIONS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-zinc-950 hover:bg-[#BE123C] dark:bg-rose-600 dark:hover:bg-rose-500 rounded-full transition-colors"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>Get Directions</span>
                  </a>
                </div>
              )}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};
