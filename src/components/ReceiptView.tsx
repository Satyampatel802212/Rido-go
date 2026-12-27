import React, { useState } from 'react';
import { CheckCircle2, HelpCircle, Star, X } from 'lucide-react';
import {
  CompletedTrip,
  LocationOption,
  PaymentMethodOption,
  PromoOffer,
  RATING_TAGS,
  RideOption,
} from '../data/rides';
import { CaptainAvatar } from './TrackingSheet';
import { RouteMap } from './RouteMap';

interface ReceiptViewProps {
  ride: RideOption;
  pickup: LocationOption;
  drop: LocationOption;
  distanceKm: number;
  durationMin: number;
  paymentMethod: PaymentMethodOption;
  baseFare: number;
  discount: number;
  finalFare: number;
  promo: PromoOffer | null;
  onClose: () => void;
  onOpenHelp: () => void;
  onOpenSafety: () => void;
  onSubmitReceipt: (trip: CompletedTrip) => void;
  onBookAnother: () => void;
}

const TIP_AMOUNTS = [0, 10, 20, 30];

export const ReceiptView: React.FC<ReceiptViewProps> = ({
  ride,
  pickup,
  drop,
  distanceKm,
  durationMin,
  paymentMethod,
  baseFare,
  discount,
  finalFare,
  promo,
  onClose,
  onOpenHelp,
  onOpenSafety,
  onSubmitReceipt,
  onBookAnother,
}) => {
  const [rating, setRating] = useState(5);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [tip, setTip] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const captainFirstName = ride.captain.name.split(' ')[0];
  const displayTotal = finalFare + tip;
  const tagBucket = rating >= 4 ? 'high' : rating === 3 ? 'mid' : 'low';
  const availableTags = RATING_TAGS[tagBucket];

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag],
    );
  };

  const handleDone = () => {
    if (submitted) {
      onBookAnother();
      return;
    }
    setSubmitted(true);
    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
    const trip: CompletedTrip = {
      id: `trip-${Date.now()}`,
      dateLabel: `Today, ${timeStr}`,
      pickup: pickup.name,
      drop: drop.name,
      distanceKm,
      durationMin: Math.max(1, durationMin - 1),
      rideName: ride.name,
      rideCategory: ride.category,
      captainName: ride.captain.name,
      captainPhoto: ride.captain.photo,
      vehicle: ride.captain.vehicle,
      plate: ride.captain.plate,
      paymentMethod: paymentMethod.shortLabel,
      baseFare,
      promoCode: promo?.code ?? null,
      discount,
      tip,
      totalPaid: displayTotal,
      rating,
    };
    onSubmitReceipt(trip);
  };

  const doneLabel = submitted
    ? 'Thanks for riding with Rapido Go!'
    : tip > 0
    ? `Pay ₹${tip} Tip & Done`
    : 'Submit Rating & Done';

  return (
    <div className="flex-1 w-full lg:grid lg:grid-cols-[1fr_440px] lg:min-h-[calc(100vh-64px)]">
      {/* Desktop Left Route Recap Column */}
      <div className="hidden lg:flex relative">
        <RouteMap
          screen="completed"
          trackingPhase="arrived"
          pickup={pickup}
          drop={drop}
          distanceKm={distanceKm}
          durationMin={durationMin}
          etaMin={0}
          rideCategory={ride.category}
          captainProgress={1}
          onOpenSafety={onOpenSafety}
        />
      </div>

      {/* Receipt Panel matching Ride_Completed___Payment.html */}
      <div className="w-full max-w-[430px] lg:max-w-none mx-auto flex-1 flex flex-col bg-light-surface lg:border-l lg:border-light-outline-variant px-4 lg:px-6 py-4 lg:py-6 gap-4 overflow-y-auto">
        {/* Top Contextual Header */}
        <header className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close receipt"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>

          <span className="font-title text-[15px] leading-[20px] font-semibold text-light-on-surface">
            Ride Receipt
          </span>

          <button
            type="button"
            onClick={onOpenHelp}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <HelpCircle className="w-[18px] h-[18px] text-light-primary" aria-hidden="true" />
            <span className="font-label text-[12px] leading-[14px] font-semibold">Help</span>
          </button>
        </header>

        {/* Arrival & Total Paid Hero */}
        <section className="flex flex-col items-center text-center gap-1 py-2">
          <div className="w-14 h-14 rounded-full bg-light-surface-variant flex items-center justify-center text-light-primary mb-1">
            <CheckCircle2 className="w-8 h-8 fill-light-primary text-light-on-primary" aria-hidden="true" />
          </div>
          <h1 className="font-headline text-[24px] leading-[30px] font-bold tracking-[-0.25px] text-light-on-surface">
            You&apos;ve arrived!
          </h1>
          <p className="font-body text-[13px] leading-[18px] text-light-on-surface-variant">
            {distanceKm.toFixed(1)} km in {Math.max(1, durationMin - 1)} mins • Paid via {paymentMethod.shortLabel}
          </p>
          <p className="font-display text-[28px] leading-[34px] font-extrabold tracking-[-0.25px] text-light-on-surface tabular-nums mt-1">
            ₹{displayTotal}
          </p>
        </section>

        {/* Fare Breakdown Card */}
        <article className="w-full rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-4 flex flex-col gap-3">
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

          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <span className="font-body text-[13px] leading-[18px] text-light-on-surface-variant">
                {ride.name} fare ({distanceKm.toFixed(1)} km)
              </span>
              <span className="font-body text-[13px] leading-[18px] text-light-on-surface tabular-nums">
                ₹{baseFare}
              </span>
            </div>

            {discount > 0 && promo && (
              <div className="flex items-center justify-between gap-2">
                <span className="font-body text-[13px] leading-[18px] text-success">
                  Promo discount ({promo.code})
                </span>
                <span className="font-body text-[13px] leading-[18px] text-success tabular-nums">
                  -₹{discount}
                </span>
              </div>
            )}

            {tip > 0 && (
              <div className="flex items-center justify-between gap-2">
                <span className="font-body text-[13px] leading-[18px] text-light-on-surface-variant">
                  Tip for {captainFirstName}
                </span>
                <span className="font-body text-[13px] leading-[18px] text-light-on-surface tabular-nums">
                  ₹{tip}
                </span>
              </div>
            )}
          </div>

          <div className="h-px bg-light-surface-container" />

          <div className="flex items-center justify-between gap-2">
            <span className="font-title text-[15px] leading-[20px] font-semibold text-light-on-surface">
              Total Paid
            </span>
            <span className="font-title text-[17px] leading-[22px] font-bold text-light-on-surface tabular-nums">
              ₹{displayTotal}
            </span>
          </div>
        </article>

        {/* Rate Captain & Add Tip Card */}
        <article className="w-full rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-4 flex flex-col gap-3.5">
          <div className="flex items-center gap-3">
            <CaptainAvatar name={ride.captain.name} photo={ride.captain.photo} />
            <div className="min-w-0 flex-1">
              <h2 className="font-title text-[15px] leading-[20px] font-semibold text-light-on-surface truncate">
                Rate {ride.captain.name}
              </h2>
              <p className="font-body text-[13px] leading-[18px] text-light-on-surface-variant truncate">
                {ride.captain.vehicle} • {ride.captain.plate}
              </p>
            </div>
          </div>

          {/* Interactive 5-Star Rating */}
          <div className="flex items-center justify-center gap-2 py-1" role="group" aria-label="Rate your captain">
            {[1, 2, 3, 4, 5].map((star) => {
              const active = star <= rating;
              return (
                <button
                  key={star}
                  type="button"
                  disabled={submitted}
                  aria-label={`${star} ${star === 1 ? 'star' : 'stars'}`}
                  aria-pressed={active}
                  onClick={() => {
                    setRating(star);
                    setSelectedTags([]);
                  }}
                  className="p-1 rounded-full transition-transform hover:scale-110 active:scale-95 disabled:cursor-default focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                >
                  <Star
                    className={`w-[30px] h-[30px] transition-colors ${
                      active
                        ? 'text-accent fill-accent'
                        : 'text-light-outline-variant fill-transparent'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Quick Compliment / Feedback Tags */}
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {availableTags.map((tag) => {
              const picked = selectedTags.includes(tag);
              return (
                <button
                  key={tag}
                  type="button"
                  disabled={submitted}
                  onClick={() => toggleTag(tag)}
                  className={`px-2.5 py-1 rounded-full text-[12px] font-semibold transition-colors whitespace-nowrap ${
                    picked
                      ? 'bg-light-surface-variant text-light-primary border border-light-primary'
                      : 'bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant hover:bg-light-surface-container'
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>

          {/* Optional Tip Chips */}
          <div className="flex flex-col gap-2">
            <span className="font-label text-[12px] leading-[14px] font-semibold text-light-on-surface-variant text-center">
              Add a tip for your captain (100% goes to {captainFirstName})
            </span>
            <div className="grid grid-cols-4 gap-2" role="group" aria-label="Tip amount">
              {TIP_AMOUNTS.map((amount) => {
                const active = tip === amount;
                return (
                  <button
                    key={amount}
                    type="button"
                    disabled={submitted}
                    aria-pressed={active}
                    onClick={() => setTip(amount)}
                    className={`inline-flex items-center justify-center py-2 rounded-full font-label text-[12px] leading-[14px] font-semibold tabular-nums transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant hover:bg-light-surface-container'
                    }`}
                  >
                    {amount === 0 ? 'No Tip' : `+₹${amount}`}
                  </button>
                );
              })}
            </div>
          </div>
        </article>

        {/* Done CTA */}
        <div className="mt-auto pt-2 flex flex-col gap-2">
          <button
            type="button"
            onClick={handleDone}
            className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container active:scale-[0.99] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
          >
            <span className="font-label text-[14px] leading-[18px] font-semibold whitespace-nowrap">
              {doneLabel}
            </span>
          </button>

          {submitted && (
            <button
              type="button"
              onClick={onBookAnother}
              className="w-full min-h-[42px] inline-flex items-center justify-center px-6 py-2 rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container font-label text-[14px] font-semibold transition-colors"
            >
              Book Another Ride
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
