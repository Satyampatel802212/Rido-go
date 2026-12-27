import React from 'react';
import {
  ArrowUpDown,
  Bike,
  Car,
  CheckCircle2,
  Tag,
  User,
  Wallet,
  Zap,
} from 'lucide-react';
import {
  LocationOption,
  PaymentMethodOption,
  PromoOffer,
  RideFilter,
  RideOption,
  calculateFare,
} from '../data/rides';

interface BookingSheetProps {
  pickup: LocationOption;
  drop: LocationOption;
  filter: RideFilter;
  onFilterChange: (filter: RideFilter) => void;
  rides: RideOption[];
  selectedRideId: string;
  onSelectRide: (rideId: string) => void;
  onSwapRoute: () => void;
  onEditLocation: (target: 'pickup' | 'drop') => void;
  paymentMethod: PaymentMethodOption;
  onOpenPayment: () => void;
  promo: PromoOffer | null;
  onOpenPromo: () => void;
  isConfirming: boolean;
  onBookRide: () => void;
}

function RideIcon({ type, selected }: { type: RideOption['icon']; selected: boolean }) {
  const colorClass = selected ? 'text-light-primary' : 'text-light-on-surface-variant';
  if (type === 'moped') return <Zap className={`w-5 h-5 ${colorClass}`} aria-hidden="true" />;
  if (type === 'car' || type === 'sedan') {
    return <Car className={`w-6 h-6 ${colorClass}`} aria-hidden="true" />;
  }
  return <Bike className={`w-6 h-6 ${colorClass}`} aria-hidden="true" />;
}

export const BookingSheet: React.FC<BookingSheetProps> = ({
  pickup,
  drop,
  filter,
  onFilterChange,
  rides,
  selectedRideId,
  onSelectRide,
  onSwapRoute,
  onEditLocation,
  paymentMethod,
  onOpenPayment,
  promo,
  onOpenPromo,
  isConfirming,
  onBookRide,
}) => {
  const visibleRides = rides.filter((ride) => filter === 'all' || ride.category === filter);
  const selectedRide = rides.find((r) => r.id === selectedRideId) || rides[0];
  const selectedPricing = calculateFare(selectedRide, pickup, drop, promo);

  return (
    <section className="relative z-30 -mt-6 lg:mt-0 flex-1 rounded-t-xl lg:rounded-none bg-light-surface border-t border-light-outline-variant lg:border-t-0 lg:border-l shadow-[0_-8px_24px_rgba(24,28,28,0.10)] lg:shadow-none px-4 lg:px-6 pt-3 lg:pt-6 pb-6 flex flex-col gap-3.5 overflow-y-auto">
      {/* Drag Handle (Mobile) */}
      <div className="w-10 h-1 rounded-full bg-light-outline-variant mx-auto lg:hidden" aria-hidden="true" />

      {/* Desktop Sheet Heading */}
      <div className="hidden lg:flex flex-col gap-0.5 mb-1">
        <h1 className="font-headline text-[22px] leading-[28px] font-bold tracking-[-0.2px] text-light-on-surface">
          Choose your ride
        </h1>
        <p className="text-[13px] text-light-on-surface-variant">
          Compare nearby bikes and cabs with instant captain pickup
        </p>
      </div>

      {/* Pickup & Drop Route Card with Tap-to-Swap */}
      <article className="w-full rounded-md bg-light-surface-container-lowest border border-light-outline-variant px-3 py-2 flex items-center justify-between gap-2">
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <div className="flex flex-col items-center gap-1 shrink-0" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-light-primary" />
            <span className="w-0.5 h-4 bg-light-outline-variant" />
            <span className="w-2.5 h-2.5 rounded-sm bg-accent" />
          </div>
          <div className="flex flex-col gap-0.5 min-w-0 flex-1">
            <button
              type="button"
              onClick={() => onEditLocation('pickup')}
              className="text-left font-title text-[15px] leading-[20px] font-semibold text-light-on-surface hover:text-light-primary truncate py-1 transition-colors focus-visible:outline-none focus-visible:underline"
              title="Change pickup location"
            >
              {pickup.name}
            </button>
            <div className="h-px bg-light-surface-container" />
            <button
              type="button"
              onClick={() => onEditLocation('drop')}
              className="text-left font-body text-[13px] leading-[18px] text-light-on-surface-variant hover:text-light-primary truncate py-1 transition-colors focus-visible:outline-none focus-visible:underline"
              title="Change drop location"
            >
              {drop.name}
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={onSwapRoute}
          aria-label="Swap pickup and drop locations"
          title="Swap pickup and drop"
          className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-low text-light-primary hover:bg-light-surface-variant active:scale-95 transition-all shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
        >
          <ArrowUpDown className="w-[18px] h-[18px]" aria-hidden="true" />
        </button>
      </article>

      {/* Category Filter Tabs: All Rides / Bike / Car */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2" role="group" aria-label="Filter ride type">
          {(
            [
              { id: 'all', label: 'All Rides', icon: null },
              { id: 'bike', label: 'Bike', icon: 'bike' },
              { id: 'car', label: 'Car', icon: 'car' },
            ] as const
          ).map((item) => {
            const active = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => onFilterChange(item.id)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-label text-[14px] leading-[18px] font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                  active
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant hover:bg-light-surface-container-low'
                }`}
              >
                {item.icon === 'bike' && <Bike className="w-4 h-4 shrink-0" aria-hidden="true" />}
                {item.icon === 'car' && <Car className="w-4 h-4 shrink-0" aria-hidden="true" />}
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selectable Ride Options List */}
      <div className="flex flex-col gap-2">
        {visibleRides.map((ride) => {
          const isSelected = ride.id === selectedRide.id;
          const pricing = calculateFare(ride, pickup, drop, promo);
          const showStrike = pricing.discount > 0;

          return (
            <div
              key={ride.id}
              role="button"
              tabIndex={0}
              aria-pressed={isSelected}
              onClick={() => onSelectRide(ride.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectRide(ride.id);
                }
              }}
              className={`w-full rounded-md bg-light-surface-container-lowest p-3 flex items-center justify-between gap-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                isSelected
                  ? 'border-2 border-light-primary'
                  : 'border border-light-outline-variant hover:bg-light-surface-container-low'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className={`w-12 h-12 rounded-DEFAULT flex items-center justify-center shrink-0 transition-colors ${
                    isSelected ? 'bg-light-surface-variant' : 'bg-light-surface-container-low'
                  }`}
                >
                  <RideIcon type={ride.icon} selected={isSelected} />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-title text-[15px] leading-[20px] font-semibold text-light-on-surface truncate">
                      {ride.name}
                    </h3>
                    {ride.badge && (
                      <span className="px-2 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-[11px] leading-[14px] font-semibold whitespace-nowrap shrink-0">
                        {ride.badge}
                      </span>
                    )}
                    {ride.seats && (
                      <span className="inline-flex items-center gap-0.5 font-label text-[12px] leading-[14px] font-semibold text-light-on-surface-variant shrink-0">
                        <User className="w-3.5 h-3.5" aria-hidden="true" />
                        {ride.seats}
                      </span>
                    )}
                  </div>
                  <p className="font-body text-[13px] leading-[18px] text-light-on-surface-variant truncate">
                    {ride.etaMin} min away • {ride.tagline}
                  </p>
                </div>
              </div>

              <div className="text-right shrink-0">
                <span className="font-title text-[17px] leading-[22px] font-bold text-light-on-surface tabular-nums block">
                  ₹{pricing.finalFare}
                </span>
                {showStrike && (
                  <span className="font-label text-[12px] leading-[14px] font-semibold text-light-on-surface-variant line-through tabular-nums">
                    ₹{pricing.baseFare}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Payment Method & Promo Bar */}
      <div className="flex items-center justify-between gap-2 pt-1 mt-auto">
        <button
          type="button"
          onClick={onOpenPayment}
          className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
        >
          <Wallet className="w-[18px] h-[18px] text-light-primary shrink-0" aria-hidden="true" />
          <span className="font-label text-[14px] leading-[18px] font-semibold">
            {paymentMethod.label}
          </span>
        </button>

        <button
          type="button"
          onClick={onOpenPromo}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
            promo
              ? 'bg-light-surface-variant text-light-on-surface-variant border-light-outline-variant hover:bg-light-surface-container-high'
              : 'bg-light-surface-container-lowest text-light-primary border-light-outline-variant hover:bg-light-surface-container-low'
          }`}
        >
          <Tag className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />
          <span className="font-mono text-[13px] leading-[18px] font-semibold tracking-[0.5px]">
            {promo ? promo.code : 'Apply Promo'}
          </span>
        </button>
      </div>

      {/* Booking Confirmation Feedback Banner */}
      {isConfirming && (
        <div className="animate-sheet-enter rounded-md bg-light-surface-variant border border-light-primary p-3 flex items-center gap-3">
          <CheckCircle2 className="w-6 h-6 text-light-primary shrink-0" aria-hidden="true" />
          <div className="min-w-0 flex-1">
            <p className="font-title text-[15px] leading-[20px] font-semibold text-light-on-surface">
              Finding nearby {selectedRide.name}...
            </p>
            <p className="font-body text-[13px] leading-[18px] text-light-on-surface-variant">
              Captain will be assigned in a few seconds
            </p>
          </div>
        </div>
      )}

      {/* Primary Book CTA */}
      <button
        type="button"
        disabled={isConfirming}
        onClick={onBookRide}
        className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container active:scale-[0.99] disabled:opacity-90 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
      >
        <span className="font-label text-[14px] leading-[18px] font-semibold tabular-nums whitespace-nowrap">
          {isConfirming
            ? `Connecting to ${selectedRide.name}...`
            : `Book ${selectedRide.name} • ₹${selectedPricing.finalFare}`}
        </span>
      </button>
    </section>
  );
};
