import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Bike,
  Car,
  Clock,
  Crosshair,
  Shield,
} from 'lucide-react';
import {
  AppScreen,
  LocationOption,
  MAP_IMAGE_URL,
  RideCategory,
  TrackingPhase,
} from '../data/rides';

interface RouteMapProps {
  screen: AppScreen;
  trackingPhase: TrackingPhase;
  pickup: LocationOption;
  drop: LocationOption;
  distanceKm: number;
  durationMin: number;
  etaMin: number;
  rideCategory: RideCategory;
  captainProgress: number; // 0 to 1
  onBack?: () => void;
  onOpenSafety: () => void;
  onRecenter?: () => void;
}

function getCubicPoint(
  t: number,
  p0: { x: number; y: number },
  p1: { x: number; y: number },
  p2: { x: number; y: number },
  p3: { x: number; y: number },
) {
  const mt = 1 - t;
  return {
    x:
      mt * mt * mt * p0.x +
      3 * mt * mt * t * p1.x +
      3 * mt * t * t * p2.x +
      t * t * t * p3.x,
    y:
      mt * mt * mt * p0.y +
      3 * mt * mt * t * p1.y +
      3 * mt * t * t * p2.y +
      t * t * t * p3.y,
  };
}

export const RouteMap: React.FC<RouteMapProps> = ({
  screen,
  trackingPhase,
  pickup,
  drop,
  distanceKm,
  durationMin,
  etaMin,
  rideCategory,
  captainProgress,
  onBack,
  onOpenSafety,
  onRecenter,
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  const isTrackingApproach =
    screen === 'tracking' && (trackingPhase === 'assigned' || trackingPhase === 'matching' || trackingPhase === 'arrived');

  // Matching Stitch SVG coordinates for default Indiranagar <-> Koramangala view
  const route = useMemo(() => {
    if (isTrackingApproach) {
      const start = { x: 118, y: 112 };
      const c1 = { x: 148, y: 124 };
      const c2 = { x: 206, y: 168 };
      const end = { x: 272, y: 204 };
      return {
        start,
        c1,
        c2,
        end,
        path: `M ${start.x} ${start.y} C ${c1.x} ${c1.y}, ${c2.x} ${c2.y}, ${end.x} ${end.y}`,
      };
    }

    const start = { x: pickup.x, y: pickup.y };
    const end = { x: drop.x, y: drop.y };

    if (pickup.id === 'indiranagar' && drop.id === 'koramangala') {
      return {
        start,
        c1: { x: 140, y: 185 },
        c2: { x: 208, y: 132 },
        end,
        path: 'M 96 196 C 140 185, 165 135, 208 132 C 245 129, 265 92, 298 84',
      };
    }

    const dx = end.x - start.x;
    const dy = end.y - start.y;
    const c1 = { x: start.x + dx * 0.35, y: start.y + dy * 0.12 - 18 };
    const c2 = { x: start.x + dx * 0.68, y: start.y + dy * 0.85 + 14 };
    return {
      start,
      c1,
      c2,
      end,
      path: `M ${start.x} ${start.y} C ${c1.x} ${c1.y}, ${c2.x} ${c2.y}, ${end.x} ${end.y}`,
    };
  }, [isTrackingApproach, pickup, drop]);

  const movingMarker = useMemo(() => {
    if (screen !== 'tracking') return null;
    if (trackingPhase === 'matching') return route.start;
    if (trackingPhase === 'arrived') return route.end;
    const clamped = Math.max(0, Math.min(1, captainProgress));
    return getCubicPoint(clamped, route.start, route.c1, route.c2, route.end);
  }, [screen, trackingPhase, captainProgress, route]);

  const statusPillText = useMemo(() => {
    if (screen === 'tracking') {
      if (trackingPhase === 'matching') return 'Searching nearby...';
      if (trackingPhase === 'arrived') return 'Captain arrived';
      if (trackingPhase === 'in_trip') return `${Math.max(1, Math.round(durationMin * (1 - captainProgress)))} min to drop`;
      return etaMin <= 1 ? 'Arriving in 1 min' : `Arriving in ${etaMin} min`;
    }
    if (screen === 'completed') {
      return `${distanceKm.toFixed(1)} km completed`;
    }
    return `${durationMin} min • ${distanceKm.toFixed(1)} km`;
  }, [screen, trackingPhase, durationMin, distanceKm, etaMin, captainProgress]);

  const handleRecenterClick = () => {
    setZoomed((prev) => !prev);
    onRecenter?.();
  };

  return (
    <section
      aria-label="Route map"
      className="relative w-full h-[300px] lg:h-full lg:min-h-[640px] overflow-hidden bg-[#EDF3F0] select-none"
    >
      {/* Map Image Layer with Fallback */}
      <div
        className={`w-full h-full transition-transform duration-300 ease-out ${
          zoomed ? 'scale-105' : 'scale-100'
        }`}
      >
        {!imgFailed ? (
          <img
            src={MAP_IMAGE_URL}
            alt={`City route map from ${pickup.name} to ${drop.name}`}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <div
            className="w-full h-full"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(0,92,85,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,92,85,0.06) 1px, transparent 1px)',
              backgroundSize: '36px 36px',
            }}
          />
        )}

        {/* Route Polyline & Pins SVG Overlay */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          viewBox="0 0 390 300"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          aria-hidden="true"
        >
          {/* Soft shadow beneath route line */}
          <path
            d={route.path}
            stroke="rgba(0, 92, 85, 0.16)"
            strokeWidth="11"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Deep teal primary route line */}
          <path
            d={route.path}
            stroke="#005C55"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Animated mint dashed overlay */}
          <path
            d={route.path}
            stroke="#A3FAEF"
            strokeWidth="2"
            strokeDasharray="6 6"
            strokeLinecap="round"
            className="animate-route-dash"
          />

          {/* Ambient nearby idle vehicles on booking screen */}
          {screen === 'booking' && (
            <>
              <g transform="translate(148, 168)">
                <circle r="5" fill="#FFFFFF" stroke="#005C55" strokeWidth="1.5" />
                <circle r="2" fill="#005C55" />
              </g>
              <g transform="translate(232, 118)">
                <circle r="5" fill="#FFFFFF" stroke="#005C55" strokeWidth="1.5" />
                <circle r="2" fill="#005C55" />
              </g>
              <g transform="translate(168, 92)">
                <circle r="5" fill="#FFFFFF" stroke="#F59E0B" strokeWidth="1.5" />
                <circle r="2" fill="#F59E0B" />
              </g>
            </>
          )}

          {/* Matching radar rings around pickup */}
          {screen === 'tracking' && trackingPhase === 'matching' && (
            <g transform={`translate(${route.end.x}, ${route.end.y})`}>
              <circle r="22" fill="#005C55" fillOpacity="0.14" className="animate-captain-pulse" />
              <circle r="40" stroke="#005C55" strokeOpacity="0.22" strokeWidth="1.5" fill="none" />
            </g>
          )}

          {/* Pickup & Drop Pins */}
          {!isTrackingApproach ? (
            <>
              {/* Pickup Pin */}
              <circle cx={route.start.x} cy={route.start.y} r="14" fill="#005C55" fillOpacity="0.18" />
              <circle cx={route.start.x} cy={route.start.y} r="10" fill="#005C55" />
              <circle cx={route.start.x} cy={route.start.y} r="4" fill="#FFFFFF" />
              {/* Drop Pin */}
              <circle cx={route.end.x} cy={route.end.y} r="14" fill="#F59E0B" fillOpacity="0.22" />
              <circle cx={route.end.x} cy={route.end.y} r="10" fill="#F59E0B" />
              <rect
                x={route.end.x - 4}
                y={route.end.y - 4}
                width="8"
                height="8"
                rx="1.5"
                fill="#181C1C"
              />
            </>
          ) : (
            <>
              {/* Pickup Pin at end of approach route */}
              <circle cx={route.end.x} cy={route.end.y} r="14" fill="#005C55" fillOpacity="0.18" />
              <circle cx={route.end.x} cy={route.end.y} r="10" fill="#005C55" />
              <circle cx={route.end.x} cy={route.end.y} r="4" fill="#FFFFFF" />
            </>
          )}

          {/* Live Captain Marker */}
          {movingMarker && trackingPhase !== 'matching' && (
            <g transform={`translate(${movingMarker.x}, ${movingMarker.y})`}>
              <circle r="18" fill="#FEA619" fillOpacity="0.28" className="animate-captain-pulse" />
              <circle r="10.5" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="2" />
              <circle r="3.5" fill="#181C1C" />
            </g>
          )}
        </svg>
      </div>

      {/* Floating Top Navigation Controls (always visible on mobile, ETA pill always visible on desktop) */}
      <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between gap-3 pointer-events-none">
        <div className="flex items-center gap-2 pointer-events-auto">
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              aria-label="Go back"
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant shadow-sm hover:bg-light-surface-container-low transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              <ArrowLeft className="w-5 h-5" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2 pointer-events-auto">
          {/* Route / Arrival ETA Pill */}
          <div className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant shadow-sm">
            {screen === 'tracking' ? (
              rideCategory === 'bike' ? (
                <Bike className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />
              ) : (
                <Car className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />
              )
            ) : (
              <Clock className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />
            )}
            <span className="font-label text-[12px] leading-[14px] font-semibold tracking-[0.25px] text-light-on-surface tabular-nums whitespace-nowrap">
              {statusPillText}
            </span>
          </div>

          {/* Mobile Safety Button (Desktop has Safety in the top bar) */}
          <button
            type="button"
            onClick={onOpenSafety}
            className="lg:hidden inline-flex items-center justify-center gap-1 px-3 py-2 rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant shadow-sm hover:bg-light-surface-container-low transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary whitespace-nowrap"
          >
            <Shield className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />
            <span className="font-label text-[12px] leading-[14px] font-semibold">Safety</span>
          </button>
        </div>
      </div>

      {/* Desktop Route Legend Strip at bottom-left */}
      <div className="hidden lg:flex absolute bottom-5 left-5 z-20 items-center gap-4 px-4 py-2.5 rounded-full bg-light-surface-container-lowest/95 backdrop-blur-sm border border-light-outline-variant shadow-sm">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-2.5 h-2.5 rounded-full bg-light-primary shrink-0" aria-hidden="true" />
          <span className="text-[13px] font-semibold text-light-on-surface truncate max-w-[200px]">
            {pickup.name}
          </span>
        </div>
        <span className="text-light-outline-variant" aria-hidden="true">→</span>
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-2.5 h-2.5 rounded-sm bg-accent shrink-0" aria-hidden="true" />
          <span className="text-[13px] font-medium text-light-on-surface-variant truncate max-w-[200px]">
            {drop.name}
          </span>
        </div>
      </div>

      {/* Floating Recenter Map Button */}
      <div className="absolute bottom-8 lg:bottom-5 right-4 lg:right-5 z-20">
        <button
          type="button"
          onClick={handleRecenterClick}
          aria-label="Recenter map"
          title={zoomed ? 'Reset map view' : 'Zoom to route'}
          className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest text-light-primary border border-light-outline-variant shadow-sm hover:bg-light-surface-container-low transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
        >
          <Crosshair className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
};
