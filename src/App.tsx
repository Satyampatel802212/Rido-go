import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Shield } from 'lucide-react';
import {
  AppScreen,
  CompletedTrip,
  LocationOption,
  PAYMENT_METHODS,
  PRESET_LOCATIONS,
  PROMO_OFFERS,
  PaymentMethodOption,
  PromoOffer,
  RIDE_OPTIONS,
  RideFilter,
  TrackingPhase,
  calculateFare,
  calculateRouteMetrics,
  loadSavedTrips,
  saveTrips,
} from './data/rides';
import { RouteMap } from './components/RouteMap';
import { BookingSheet } from './components/BookingSheet';
import { TrackingSheet } from './components/TrackingSheet';
import { ReceiptView } from './components/ReceiptView';
import {
  CallCaptainModal,
  CancelConfirmModal,
  HelpModal,
  LocationPickerModal,
  MessageCaptainModal,
  PaymentModal,
  PromoModal,
  SafetyModal,
} from './components/Overlays';
import { RecentTripsDrawer } from './components/RecentTripsDrawer';

export default function App() {
  const [screen, setScreen] = useState<AppScreen>('booking');
  const [pickup, setPickup] = useState<LocationOption>(PRESET_LOCATIONS[0]);
  const [drop, setDrop] = useState<LocationOption>(PRESET_LOCATIONS[1]);
  const [filter, setFilter] = useState<RideFilter>('all');
  const [selectedRideId, setSelectedRideId] = useState<string>(RIDE_OPTIONS[0].id);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodOption>(PAYMENT_METHODS[0]);
  const [promo, setPromo] = useState<PromoOffer | null>(PROMO_OFFERS[0]);
  const [isConfirming, setIsConfirming] = useState(false);

  // Live tracking state
  const [trackingPhase, setTrackingPhase] = useState<TrackingPhase>('assigned');
  const [searchProgress, setSearchProgress] = useState(66);
  const [captainProgress, setCaptainProgress] = useState(0);
  const [ridePin] = useState('4829');

  // Saved trip history
  const [trips, setTrips] = useState<CompletedTrip[]>(() => loadSavedTrips());

  // Modals & transient feedback
  const [locationTarget, setLocationTarget] = useState<'pickup' | 'drop' | null>(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showPromoModal, setShowPromoModal] = useState(false);
  const [showSafetyModal, setShowSafetyModal] = useState(false);
  const [showCallModal, setShowCallModal] = useState(false);
  const [showMessageModal, setShowMessageModal] = useState(false);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [showHelpModal, setShowHelpModal] = useState(false);
  const [showHistoryDrawer, setShowHistoryDrawer] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const selectedRide = useMemo(
    () => RIDE_OPTIONS.find((r) => r.id === selectedRideId) || RIDE_OPTIONS[0],
    [selectedRideId],
  );

  const routeMetrics = useMemo(() => calculateRouteMetrics(pickup, drop), [pickup, drop]);

  const fare = useMemo(
    () => calculateFare(selectedRide, pickup, drop, promo),
    [selectedRide, pickup, drop, promo],
  );

  const showToast = useCallback((message: string) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(t);
  }, [toast]);

  // Animate search bar when in Matching state and gently auto-assign a captain
  useEffect(() => {
    if (screen !== 'tracking' || trackingPhase !== 'matching') return;
    setSearchProgress(22);
    const interval = window.setInterval(() => {
      setSearchProgress((prev) => {
        if (prev >= 100) {
          return 100;
        }
        return prev + 16;
      });
    }, 520);
    return () => window.clearInterval(interval);
  }, [screen, trackingPhase]);

  // Move captain smoothly along route polyline during live tracking
  useEffect(() => {
    if (screen !== 'tracking' || trackingPhase !== 'assigned') return;
    const interval = window.setInterval(() => {
      setCaptainProgress((prev) => {
        if (prev >= 0.92) return 0.92;
        return Math.min(0.92, prev + 0.015);
      });
    }, 450);
    return () => window.clearInterval(interval);
  }, [screen, trackingPhase]);

  // Auto-transition from booking confirmation banner to matching screen
  const handleBookRide = () => {
    setIsConfirming(true);
    window.setTimeout(() => {
      setIsConfirming(false);
      setTrackingPhase('assigned');
      setCaptainProgress(0);
      setScreen('tracking');
    }, 650);
  };

  const handleFilterChange = (nextFilter: RideFilter) => {
    setFilter(nextFilter);
    const firstMatch = RIDE_OPTIONS.find(
      (r) => nextFilter === 'all' || r.category === nextFilter,
    );
    if (firstMatch && firstMatch.id !== selectedRideId) {
      const currentVisible = RIDE_OPTIONS.some(
        (r) => r.id === selectedRideId && (nextFilter === 'all' || r.category === nextFilter),
      );
      if (!currentVisible) {
        setSelectedRideId(firstMatch.id);
      }
    }
  };

  const handleSwapRoute = () => {
    setPickup(drop);
    setDrop(pickup);
  };

  const handleShareTrip = () => {
    const shareText = `Track my ${selectedRide.name} with ${selectedRide.captain.name} (${selectedRide.captain.plate}) from ${pickup.name} to ${drop.name}. PIN: ${ridePin}`;
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(shareText).catch(() => {});
    }
    showToast('Live trip tracking link copied');
  };

  const handleConfirmCancel = (reason: string) => {
    setShowCancelModal(false);
    setScreen('booking');
    setCaptainProgress(0);
    showToast(`Ride cancelled · ${reason}`);
  };

  const handleSubmitReceipt = (completedTrip: CompletedTrip) => {
    setTrips((prev) => {
      const next = [completedTrip, ...prev];
      saveTrips(next);
      return next;
    });
    showToast('Rating saved to Recent Trips');
  };

  const handleBookAnother = () => {
    setScreen('booking');
    setCaptainProgress(0);
    setIsConfirming(false);
  };

  const handleRebookFromHistory = (pickupName: string, dropName: string) => {
    const foundPickup = PRESET_LOCATIONS.find((l) => l.name === pickupName);
    const foundDrop = PRESET_LOCATIONS.find((l) => l.name === dropName);
    if (foundPickup) setPickup(foundPickup);
    if (foundDrop) setDrop(foundDrop);
    setScreen('booking');
    showToast('Route restored from trip history');
  };

  const etaMin = Math.max(1, Math.round(selectedRide.etaMin * (1 - captainProgress * 0.7)));
  const distanceAwayM = Math.max(60, Math.round(450 * (1 - captainProgress * 0.85)));

  return (
    <div className="min-h-screen flex flex-col bg-light-background text-light-on-surface">
      {/* Desktop Top Navigation Bar (Strict 3-Zone Contract) */}
      <header className="hidden lg:flex items-center justify-between gap-8 px-6 h-16 bg-light-surface-container-lowest border-b border-light-outline-variant shrink-0 z-30">
        {/* Zone 1: Single text wordmark */}
        <button
          type="button"
          onClick={() => setScreen('booking')}
          className="font-display text-[20px] font-extrabold tracking-[-0.4px] text-light-primary whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:underline"
        >
          Rapido Go
        </button>

        {/* Zone 2: Clean single-line text links */}
        <nav className="flex items-center gap-6 text-[14px] font-semibold" aria-label="Primary">
          {(
            [
              { id: 'booking', label: 'Book Ride' },
              { id: 'tracking', label: 'Live Trip' },
              { id: 'completed', label: 'Ride Receipt' },
            ] as const
          ).map((item) => {
            const active = screen === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setScreen(item.id)}
                className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'border-light-primary text-light-on-surface'
                    : 'border-transparent text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => setShowHistoryDrawer(true)}
            className="py-1 border-b-2 border-transparent text-light-on-surface-variant hover:text-light-on-surface transition-colors whitespace-nowrap shrink-0"
          >
            Recent Trips
          </button>
        </nav>

        {/* Zone 3: 1 primary contextual action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => setShowSafetyModal(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container text-[13px] font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <Shield className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Safety</span>
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      {screen === 'completed' ? (
        <main className="flex-1 flex flex-col w-full">
          <ReceiptView
            ride={selectedRide}
            pickup={pickup}
            drop={drop}
            distanceKm={routeMetrics.distanceKm}
            durationMin={routeMetrics.durationMin}
            paymentMethod={paymentMethod}
            baseFare={fare.baseFare}
            discount={fare.discount}
            finalFare={fare.finalFare}
            promo={promo}
            onClose={handleBookAnother}
            onOpenHelp={() => setShowHelpModal(true)}
            onOpenSafety={() => setShowSafetyModal(true)}
            onSubmitReceipt={handleSubmitReceipt}
            onBookAnother={handleBookAnother}
          />
        </main>
      ) : (
        <main className="w-full max-w-[430px] lg:max-w-none mx-auto flex-1 flex flex-col lg:grid lg:grid-cols-[1fr_430px] lg:h-[calc(100vh-64px)] relative bg-light-surface">
          <RouteMap
            screen={screen}
            trackingPhase={trackingPhase}
            pickup={pickup}
            drop={drop}
            distanceKm={routeMetrics.distanceKm}
            durationMin={routeMetrics.durationMin}
            etaMin={etaMin}
            rideCategory={selectedRide.category}
            captainProgress={captainProgress}
            onBack={
              screen === 'tracking'
                ? () => setScreen('booking')
                : () => setShowHistoryDrawer(true)
            }
            onOpenSafety={() => setShowSafetyModal(true)}
          />

          {screen === 'booking' ? (
            <BookingSheet
              pickup={pickup}
              drop={drop}
              filter={filter}
              onFilterChange={handleFilterChange}
              rides={RIDE_OPTIONS}
              selectedRideId={selectedRideId}
              onSelectRide={setSelectedRideId}
              onSwapRoute={handleSwapRoute}
              onEditLocation={(target) => setLocationTarget(target)}
              paymentMethod={paymentMethod}
              onOpenPayment={() => setShowPaymentModal(true)}
              promo={promo}
              onOpenPromo={() => setShowPromoModal(true)}
              isConfirming={isConfirming}
              onBookRide={handleBookRide}
            />
          ) : (
            <TrackingSheet
              ride={selectedRide}
              pickup={pickup}
              drop={drop}
              paymentMethod={paymentMethod}
              finalFare={fare.finalFare}
              ridePin={ridePin}
              phase={trackingPhase}
              searchProgress={searchProgress}
              etaMin={etaMin}
              distanceAwayM={distanceAwayM}
              onPhaseChange={(phase) => {
                setTrackingPhase(phase);
                if (phase === 'assigned') setCaptainProgress(0.08);
              }}
              onCallCaptain={() => setShowCallModal(true)}
              onMessageCaptain={() => setShowMessageModal(true)}
              onCancelClick={() => setShowCancelModal(true)}
              onShareTrip={handleShareTrip}
              onCompleteRide={() => setScreen('completed')}
            />
          )}
        </main>
      )}

      {/* Subtle Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-full bg-light-inverse-surface text-light-inverse-on-surface text-[13px] font-medium shadow-lg whitespace-nowrap"
        >
          {toast}
        </div>
      )}

      {/* In-App Modals & Drawers */}
      {locationTarget && (
        <LocationPickerModal
          target={locationTarget}
          currentId={locationTarget === 'pickup' ? pickup.id : drop.id}
          otherId={locationTarget === 'pickup' ? drop.id : pickup.id}
          onSelect={(loc) => {
            if (locationTarget === 'pickup') setPickup(loc);
            else setDrop(loc);
          }}
          onClose={() => setLocationTarget(null)}
        />
      )}

      {showPaymentModal && (
        <PaymentModal
          selectedId={paymentMethod.id}
          onSelect={(method) => {
            setPaymentMethod(method);
            showToast(`Payment set to ${method.shortLabel}`);
          }}
          onClose={() => setShowPaymentModal(false)}
        />
      )}

      {showPromoModal && (
        <PromoModal
          appliedCode={promo?.code ?? null}
          onApply={(offer) => {
            setPromo(offer);
            showToast(offer ? `Promo ${offer.code} applied` : 'Promo code removed');
          }}
          onClose={() => setShowPromoModal(false)}
        />
      )}

      {showSafetyModal && (
        <SafetyModal
          onShareTrip={handleShareTrip}
          onClose={() => setShowSafetyModal(false)}
        />
      )}

      {showCallModal && (
        <CallCaptainModal
          captain={selectedRide.captain}
          onClose={() => setShowCallModal(false)}
        />
      )}

      {showMessageModal && (
        <MessageCaptainModal
          captain={selectedRide.captain}
          onClose={() => setShowMessageModal(false)}
        />
      )}

      {showCancelModal && (
        <CancelConfirmModal
          onKeepRide={() => setShowCancelModal(false)}
          onConfirmCancel={handleConfirmCancel}
        />
      )}

      {showHelpModal && (
        <HelpModal
          onClose={() => setShowHelpModal(false)}
          onRequestCallback={() => showToast('Support callback requested')}
        />
      )}

      {showHistoryDrawer && (
        <RecentTripsDrawer
          trips={trips}
          onClose={() => setShowHistoryDrawer(false)}
          onRebook={handleRebookFromHistory}
        />
      )}
    </div>
  );
}
