import React from 'react';
import { Bike, Car, Star, X } from 'lucide-react';
import { CompletedTrip } from '../data/rides';

interface RecentTripsDrawerProps {
  trips: CompletedTrip[];
  onClose: () => void;
  onRebook: (pickupName: string, dropName: string) => void;
}

export const RecentTripsDrawer: React.FC<RecentTripsDrawerProps> = ({
  trips,
  onClose,
  onRebook,
}) => {
  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Recent Trips"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <aside className="animate-sheet-enter w-full max-w-[420px] h-full bg-light-surface border-l border-light-outline-variant flex flex-col shadow-xl">
        <header className="flex items-center justify-between px-5 py-4 border-b border-light-outline-variant">
          <div>
            <h2 className="font-headline text-[18px] font-bold text-light-on-surface">
              Recent Trips
            </h2>
            <p className="text-[12px] text-light-on-surface-variant">
              {trips.length} completed {trips.length === 1 ? 'ride' : 'rides'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close recent trips"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container transition-colors"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
          {trips.map((trip) => (
            <article
              key={trip.id}
              className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-4 flex flex-col gap-3"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="w-9 h-9 rounded-DEFAULT bg-light-surface-variant text-light-primary flex items-center justify-center shrink-0">
                    {trip.rideCategory === 'bike' ? (
                      <Bike className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <Car className="w-4 h-4" aria-hidden="true" />
                    )}
                  </span>
                  <div className="min-w-0">
                    <p className="font-title text-[14px] font-semibold text-light-on-surface truncate">
                      {trip.rideName}
                    </p>
                    <p className="text-[12px] text-light-on-surface-variant">{trip.dateLabel}</p>
                  </div>
                </div>
                <span className="font-title text-[16px] font-bold text-light-on-surface tabular-nums shrink-0">
                  ₹{trip.totalPaid}
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="flex flex-col items-center gap-1 shrink-0" aria-hidden="true">
                  <span className="w-2 h-2 rounded-full bg-light-primary" />
                  <span className="w-0.5 h-3.5 bg-light-outline-variant" />
                  <span className="w-2 h-2 rounded-sm bg-accent" />
                </div>
                <div className="min-w-0 flex-1 flex flex-col gap-0.5">
                  <p className="text-[13px] font-medium text-light-on-surface truncate">
                    {trip.pickup}
                  </p>
                  <p className="text-[12px] text-light-on-surface-variant truncate">{trip.drop}</p>
                </div>
              </div>

              <div className="h-px bg-light-surface-container" />

              <div className="flex items-center justify-between gap-2 text-[12px] text-light-on-surface-variant">
                <span className="inline-flex items-center gap-1 tabular-nums">
                  {trip.distanceKm.toFixed(1)} km · {trip.durationMin} min ·{' '}
                  <Star className="w-3 h-3 text-accent fill-accent" aria-hidden="true" />
                  {trip.rating}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onRebook(trip.pickup, trip.drop);
                    onClose();
                  }}
                  className="font-label font-semibold text-light-primary hover:underline whitespace-nowrap"
                >
                  Book again
                </button>
              </div>
            </article>
          ))}
        </div>
      </aside>
    </div>
  );
};
