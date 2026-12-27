import React, { useState } from 'react';
import {
  CheckCircle2,
  MessageSquare,
  Navigation,
  Phone,
  Radar,
  Share2,
  Star,
  Wallet,
} from 'lucide-react';
import {
  LocationOption,
  PaymentMethodOption,
  RideOption,
  TrackingPhase,
} from '../data/rides';

interface TrackingSheetProps {
  ride: RideOption;
  pickup: LocationOption;
  drop: LocationOption;
  paymentMethod: PaymentMethodOption;
  finalFare: number;
  ridePin: string;
  phase: TrackingPhase;
  searchProgress: number;
  etaMin: number;
  distanceAwayM: number;
  onPhaseChange: (phase: TrackingPhase) => void;
  onCallCaptain: () => void;
  onMessageCaptain: () => void;
  onCancelClick: () => void;
  onShareTrip: () => void;
  onCompleteRide: () => void;
}

export const CaptainAvatar: React.FC<{
  name: string;
  photo: string;
  sizeClass?: string;
}> = ({ name, photo, sizeClass = 'w-12 h-12' }) => {
  const [failed, setFailed] = useState(false);
  const initials = name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  if (failed) {
    return (
      <div
        className={`${sizeClass} rounded-full bg-light-surface-variant text-light-primary border border-light-outline-variant flex items-center justify-center font-title font-bold text-sm shrink-0`}
        aria-label={name}
      >
        {initials}
      </div>
    );
  }

  return (
    <img
      src={photo}
      alt={`Captain ${name}`}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${sizeClass} rounded-full object-cover border border-light-outline-variant shrink-0`}
    />
  );
};

export const TrackingSheet: React.FC<TrackingSheetProps> = ({
  ride,
  pickup,
  drop,
  paymentMethod,
  finalFare,
  ridePin,
  phase,
  searchProgress,
  etaMin,
  distanceAwayM,
  onPhaseChange,
  onCallCaptain,
  onMessageCaptain,
  onCancelClick,
  onShareTrip,
  onCompleteRide,
}) => {
  const isMatching = phase === 'matching';
  const captain = ride.captain;

  const headingText =
    phase === 'arrived'
      ? 'Captain has arrived'
      : phase === 'in_trip'
      ? 'Heading to destination'
      : 'Captain is on the way';

  const subtitleText =
    phase === 'arrived'
      ? `Share Ride PIN ${ridePin} to begin your trip`
      : phase === 'in_trip'
      ? `En route to ${drop.name}`
      : `${distanceAwayM} m away • Arrives at 10:${String(16 + etaMin).padStart(2, '0')} AM`;

  return (
    <section className="relative z-30 -mt-6 lg:mt-0 flex-1 rounded-t-xl lg:rounded-none bg-light-surface border-t border-light-outline-variant lg:border-t-0 lg:border-l shadow-[0_-8px_24px_rgba(24,28,28,0.10)] lg:shadow-none px-4 lg:px-6 pt-3 lg:pt-6 pb-6 flex flex-col gap-3.5 overflow-y-auto">
      {/* Drag Handle (Mobile) */}
      <div className="w-10 h-1 rounded-full bg-light-outline-variant mx-auto lg:hidden" aria-hidden="true" />

      {/* State Switcher Buttons (Captain Assigned / Matching...) matching Stitch HTML */}
      <div className="flex items-center gap-2" role="group" aria-label="Ride status state">
        <button
          type="button"
          aria-pressed={!isMatching}
          onClick={() => onPhaseChange('assigned')}
          className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-label text-[14px] leading-[18px] font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
            !isMatching
              ? 'bg-light-primary text-light-on-primary'
              : 'bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant hover:bg-light-surface-container-low'
          }`}
        >
          Captain Assigned
        </button>

        <button
          type="button"
          aria-pressed={isMatching}
          onClick={() => onPhaseChange('matching')}
          className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-label text-[14px] leading-[18px] font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
            isMatching
              ? 'bg-light-primary text-light-on-primary'
              : 'bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant hover:bg-light-surface-container-low'
          }`}
        >
          Matching...
        </button>
      </div>

      {/* PANEL 1: Driver Matching State */}
      {isMatching ? (
        <div className="animate-sheet-enter flex flex-col gap-3.5">
          <article className="w-full rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-4 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-12 rounded-full bg-light-surface-variant flex items-center justify-center text-light-primary shrink-0">
                <span className="absolute inset-0 rounded-full bg-light-primary/20 animate-radar-sweep" aria-hidden="true" />
                <Radar className="relative w-6 h-6" aria-hidden="true" />
              </div>
              <div className="min-w-0 flex-1">
                <h2 className="font-title text-[17px] leading-[22px] font-bold text-light-on-surface">
                  Finding your {ride.name}
                </h2>
                <p className="font-body text-[13px] leading-[18px] text-light-on-surface-variant">
                  Notifying 6 nearby captains around {pickup.name}
                </p>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-2 rounded-full bg-light-surface-container overflow-hidden">
              <div
                className="h-full rounded-full bg-light-primary transition-all duration-300 ease-out"
                style={{ width: `${Math.max(15, Math.min(100, searchProgress))}%` }}
              />
            </div>

            <div className="flex items-center justify-between gap-2 pt-1">
              <span className="font-body text-[13px] leading-[18px] text-light-on-surface-variant tabular-nums">
                Estimated fare • ₹{finalFare} ({paymentMethod.shortLabel})
              </span>
              <button
                type="button"
                onClick={onCancelClick}
                className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container font-label text-[14px] font-semibold whitespace-nowrap shrink-0 transition-colors"
              >
                Cancel Search
              </button>
            </div>
          </article>

          {/* Compact Route Preview while Matching */}
          <article className="w-full rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-3.5 flex items-center gap-3">
            <div className="flex flex-col items-center gap-1 shrink-0" aria-hidden="true">
              <span className="w-2.5 h-2.5 rounded-full bg-light-primary" />
              <span className="w-0.5 h-4 bg-light-outline-variant" />
              <span className="w-2.5 h-2.5 rounded-sm bg-accent" />
            </div>
            <div className="flex flex-col gap-0.5 min-w-0 flex-1">
              <p className="font-title text-[15px] leading-[20px] font-semibold text-light-on-surface truncate">
                {pickup.name}
              </p>
              <p className="font-body text-[13px] leading-[18px] text-light-on-surface-variant truncate">
                {drop.name}
              </p>
            </div>
          </article>

          <button
            type="button"
            onClick={() => onPhaseChange('assigned')}
            className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-light-surface-variant text-light-primary hover:bg-light-surface-container-high font-label text-[14px] font-semibold transition-colors"
          >
            Preview Assigned Captain
          </button>
        </div>
      ) : (
        /* PANEL 2: Captain Assigned & Live Tracking */
        <div className="animate-sheet-enter flex flex-col gap-3.5 flex-1">
          {/* Arrival Header & 4-Digit Start OTP */}
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <h1 className="font-headline text-[20px] leading-[26px] font-bold tracking-[-0.15px] text-light-on-surface">
                {headingText}
              </h1>
              <p className="font-body text-[13px] leading-[18px] text-light-on-surface-variant tabular-nums">
                {subtitleText}
              </p>
            </div>

            {/* Start Ride PIN Badge */}
            <div className="flex flex-col items-center px-3 py-2 rounded-md bg-light-secondary-container text-light-on-secondary-container shrink-0">
              <span className="font-label text-[11px] leading-[13px] font-semibold tracking-[0.25px] uppercase">
                Ride PIN
              </span>
              <span className="font-mono text-[17px] leading-[22px] font-bold tabular-nums">
                {ridePin}
              </span>
            </div>
          </div>

          {/* Captain & Vehicle Details Card */}
          <article className="w-full rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-3 flex flex-col gap-3">
            <div className="flex items-start gap-3">
              <CaptainAvatar name={captain.name} photo={captain.photo} />
              <div className="min-w-0 flex-1 flex flex-col gap-1">
                <div className="flex items-center gap-2">
                  <h2 className="font-title text-[17px] leading-[22px] font-bold text-light-on-surface truncate">
                    {captain.name}
                  </h2>
                  <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-light-surface-variant text-light-on-surface-variant font-label text-[12px] leading-[14px] font-semibold tabular-nums shrink-0">
                    <Star className="w-3.5 h-3.5 text-accent fill-accent" aria-hidden="true" />
                    {captain.rating.toFixed(1)}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <p className="font-body text-[13px] leading-[18px] text-light-on-surface-variant">
                    {captain.vehicle} • {captain.color}
                  </p>
                  <span className="px-2 py-0.5 rounded-sm bg-light-surface-container-low border border-light-outline-variant font-mono text-[12px] leading-[16px] font-semibold tracking-[0.4px] text-light-on-surface tabular-nums">
                    {captain.plate}
                  </span>
                </div>
              </div>
            </div>

            {/* Contact Captain Actions */}
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={onCallCaptain}
                className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />
                <span className="font-label text-[14px] leading-[18px] font-semibold">Call Captain</span>
              </button>

              <button
                type="button"
                onClick={onMessageCaptain}
                className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container transition-colors whitespace-nowrap"
              >
                <MessageSquare className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />
                <span className="font-label text-[14px] leading-[18px] font-semibold">Message</span>
              </button>
            </div>
          </article>

          {/* Trip Route & Fare Summary */}
          <article className="w-full rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-3 flex flex-col gap-2.5">
            <div className="flex items-center gap-3">
              <div className="flex flex-col items-center gap-1 shrink-0" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-light-primary" />
                <span className="w-0.5 h-4 bg-light-outline-variant" />
                <span className="w-2.5 h-2.5 rounded-sm bg-accent" />
              </div>
              <div className="flex flex-col gap-0.5 min-w-0 flex-1">
                <p className="font-title text-[15px] leading-[20px] font-semibold text-light-on-surface truncate">
                  {pickup.name}
                </p>
                <p className="font-body text-[13px] leading-[18px] text-light-on-surface-variant truncate">
                  {drop.name}
                </p>
              </div>
            </div>

            <div className="h-px bg-light-surface-container" />

            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <Wallet className="w-[18px] h-[18px] text-light-primary shrink-0" aria-hidden="true" />
                <span className="font-body text-[13px] leading-[18px] text-light-on-surface-variant truncate">
                  {ride.name} • {paymentMethod.shortLabel}
                </span>
              </div>
              <span className="font-title text-[17px] leading-[22px] font-bold text-light-on-surface tabular-nums shrink-0">
                ₹{finalFare}
              </span>
            </div>
          </article>

          {/* Advance Trip Simulation Control */}
          <div className="flex items-center gap-2 pt-0.5">
            {phase === 'in_trip' ? (
              <button
                type="button"
                onClick={onCompleteRide}
                className="w-full min-h-[42px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-light-surface-variant text-light-primary hover:bg-light-surface-container-high font-label text-[13px] font-semibold transition-colors"
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Complete Ride &amp; View Receipt</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={onCompleteRide}
                className="w-full min-h-[40px] inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-light-surface-container-lowest border border-dashed border-light-outline-variant text-light-on-surface-variant hover:text-light-primary hover:border-light-primary font-label text-[13px] font-semibold transition-colors"
              >
                <Navigation className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Simulate Arrival &amp; Payment Receipt</span>
              </button>
            )}
          </div>

          {/* Bottom Primary & Secondary Actions */}
          <div className="grid grid-cols-3 gap-2 pt-1 mt-auto">
            <button
              type="button"
              onClick={onCancelClick}
              className="col-span-1 min-h-[46px] inline-flex items-center justify-center px-3 py-2.5 rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container transition-colors whitespace-nowrap"
            >
              <span className="font-label text-[14px] leading-[18px] font-semibold">Cancel</span>
            </button>

            <button
              type="button"
              onClick={onShareTrip}
              className="col-span-2 min-h-[46px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container active:scale-[0.99] transition-all whitespace-nowrap"
            >
              <Share2 className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
              <span className="font-label text-[14px] leading-[18px] font-semibold">Share Live Trip</span>
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
