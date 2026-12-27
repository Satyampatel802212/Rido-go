import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Banknote,
  Check,
  Copy,
  Headphones,
  MapPin,
  Mic,
  MicOff,
  PhoneOff,
  Search,
  Send,
  Shield,
  Smartphone,
  Tag,
  Volume2,
  Wallet,
  X,
} from 'lucide-react';
import {
  CaptainInfo,
  LocationOption,
  PAYMENT_METHODS,
  PRESET_LOCATIONS,
  PROMO_OFFERS,
  PaymentMethodOption,
  PromoOffer,
  QUICK_CHAT_REPLIES,
} from '../data/rides';
import { CaptainAvatar } from './TrackingSheet';

interface ModalShellProps {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}

const ModalShell: React.FC<ModalShellProps> = ({ title, onClose, children }) => (
  <div
    className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 backdrop-blur-[2px] p-0 sm:p-4"
    role="dialog"
    aria-modal="true"
    aria-label={title}
    onClick={(e) => {
      if (e.target === e.currentTarget) onClose();
    }}
  >
    <div className="animate-sheet-enter w-full sm:max-w-[420px] rounded-t-xl sm:rounded-xl bg-light-surface border border-light-outline-variant shadow-xl max-h-[85vh] flex flex-col overflow-hidden">
      <div className="flex items-center justify-between gap-3 px-4 py-3.5 border-b border-light-outline-variant/60">
        <h2 className="font-title text-[16px] font-bold text-light-on-surface truncate">{title}</h2>
        <button
          type="button"
          onClick={onClose}
          aria-label={`Close ${title}`}
          className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container transition-colors shrink-0"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
      <div className="p-4 overflow-y-auto flex flex-col gap-3">{children}</div>
    </div>
  </div>
);

export const LocationPickerModal: React.FC<{
  target: 'pickup' | 'drop';
  currentId: string;
  otherId: string;
  onSelect: (loc: LocationOption) => void;
  onClose: () => void;
}> = ({ target, currentId, otherId, onSelect, onClose }) => {
  const [query, setQuery] = useState('');
  const filtered = PRESET_LOCATIONS.filter(
    (loc) =>
      loc.id !== otherId &&
      (`${loc.name} ${loc.area}`.toLowerCase().includes(query.trim().toLowerCase())),
  );

  return (
    <ModalShell
      title={target === 'pickup' ? 'Select Pickup Location' : 'Select Drop Location'}
      onClose={onClose}
    >
      <div className="relative">
        <Search className="w-4 h-4 text-light-outline absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search Bengaluru stops..."
          autoFocus
          className="w-full pl-9 pr-3 py-2.5 rounded-DEFAULT bg-light-surface-container-lowest border border-light-outline-variant text-[14px] text-light-on-surface placeholder:text-light-outline focus:outline-none focus:ring-2 focus:ring-light-primary"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        {filtered.map((loc) => {
          const isActive = loc.id === currentId;
          return (
            <button
              key={loc.id}
              type="button"
              onClick={() => {
                onSelect(loc);
                onClose();
              }}
              className={`w-full text-left px-3 py-2.5 rounded-md flex items-center gap-3 transition-colors ${
                isActive
                  ? 'bg-light-surface-variant border border-light-primary'
                  : 'bg-light-surface-container-lowest border border-light-outline-variant hover:bg-light-surface-container-low'
              }`}
            >
              <span
                className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
                  target === 'pickup'
                    ? 'bg-light-primary/10 text-light-primary'
                    : 'bg-accent/15 text-light-secondary'
                }`}
              >
                <MapPin className="w-4 h-4" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-title text-[14px] font-semibold text-light-on-surface truncate">
                  {loc.name}
                </p>
                <p className="text-[12px] text-light-on-surface-variant truncate">{loc.area}</p>
              </div>
              {isActive && <Check className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />}
            </button>
          );
        })}
        {filtered.length === 0 && (
          <p className="text-center text-[13px] text-light-on-surface-variant py-6">
            No matching locations found.
          </p>
        )}
      </div>
    </ModalShell>
  );
};

export const PaymentModal: React.FC<{
  selectedId: PaymentMethodOption['id'];
  onSelect: (method: PaymentMethodOption) => void;
  onClose: () => void;
}> = ({ selectedId, onSelect, onClose }) => {
  const getIcon = (id: PaymentMethodOption['id']) => {
    if (id === 'cash') return <Banknote className="w-5 h-5" aria-hidden="true" />;
    if (id === 'wallet') return <Wallet className="w-5 h-5" aria-hidden="true" />;
    return <Smartphone className="w-5 h-5" aria-hidden="true" />;
  };

  return (
    <ModalShell title="Payment Method" onClose={onClose}>
      <div className="flex flex-col gap-2">
        {PAYMENT_METHODS.map((method) => {
          const active = method.id === selectedId;
          return (
            <button
              key={method.id}
              type="button"
              onClick={() => {
                onSelect(method);
                onClose();
              }}
              className={`w-full text-left p-3.5 rounded-md flex items-center gap-3 transition-colors ${
                active
                  ? 'bg-light-surface-variant border-2 border-light-primary'
                  : 'bg-light-surface-container-lowest border border-light-outline-variant hover:bg-light-surface-container-low'
              }`}
            >
              <span className="w-10 h-10 rounded-full bg-light-surface-container-low text-light-primary flex items-center justify-center shrink-0">
                {getIcon(method.id)}
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-title text-[15px] font-semibold text-light-on-surface">
                  {method.label}
                </p>
                <p className="text-[12px] text-light-on-surface-variant">{method.subtitle}</p>
              </div>
              {active && <Check className="w-5 h-5 text-light-primary shrink-0" aria-hidden="true" />}
            </button>
          );
        })}
      </div>
    </ModalShell>
  );
};

export const PromoModal: React.FC<{
  appliedCode: string | null;
  onApply: (offer: PromoOffer | null) => void;
  onClose: () => void;
}> = ({ appliedCode, onApply, onClose }) => {
  const [manual, setManual] = useState('');
  const [error, setError] = useState('');

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const match = PROMO_OFFERS.find((p) => p.code === manual.trim().toUpperCase());
    if (!match) {
      setError('Try RAPIDO20, FIRST50, or GOFAST.');
      return;
    }
    onApply(match);
    onClose();
  };

  return (
    <ModalShell title="Offers & Promo Codes" onClose={onClose}>
      <form onSubmit={handleManualSubmit} className="flex gap-2">
        <input
          type="text"
          value={manual}
          onChange={(e) => {
            setManual(e.target.value.toUpperCase());
            setError('');
          }}
          placeholder="Enter code (e.g. FIRST50)"
          className="flex-1 px-3 py-2.5 rounded-DEFAULT bg-light-surface-container-lowest border border-light-outline-variant font-mono text-[13px] font-semibold text-light-on-surface placeholder:font-body placeholder:font-normal placeholder:text-light-outline focus:outline-none focus:ring-2 focus:ring-light-primary"
        />
        <button
          type="submit"
          className="px-4 py-2.5 rounded-DEFAULT bg-light-primary text-light-on-primary font-label text-[13px] font-semibold hover:bg-light-primary-container transition-colors whitespace-nowrap"
        >
          Apply
        </button>
      </form>
      {error && <p className="text-[12px] text-light-error">{error}</p>}

      <div className="flex flex-col gap-2 pt-1">
        {PROMO_OFFERS.map((offer) => {
          const active = offer.code === appliedCode;
          return (
            <div
              key={offer.code}
              className={`rounded-md p-3.5 border flex items-center justify-between gap-3 ${
                active
                  ? 'bg-light-surface-variant border-light-primary'
                  : 'bg-light-surface-container-lowest border-light-outline-variant'
              }`}
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <Tag className="w-3.5 h-3.5 text-light-primary shrink-0" aria-hidden="true" />
                  <span className="font-mono text-[13px] font-bold text-light-on-surface">
                    {offer.code}
                  </span>
                </div>
                <p className="font-title text-[13px] font-semibold text-light-on-surface mt-1">
                  {offer.title}
                </p>
                <p className="text-[12px] text-light-on-surface-variant">{offer.description}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onApply(active ? null : offer);
                  onClose();
                }}
                className={`px-3.5 py-1.5 rounded-full font-label text-[12px] font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container'
                    : 'bg-light-primary text-light-on-primary hover:bg-light-primary-container'
                }`}
              >
                {active ? 'Remove' : 'Apply'}
              </button>
            </div>
          );
        })}
      </div>
    </ModalShell>
  );
};

export const SafetyModal: React.FC<{
  onShareTrip: () => void;
  onClose: () => void;
}> = ({ onShareTrip, onClose }) => (
  <ModalShell title="Safety Toolkit" onClose={onClose}>
    <div className="rounded-md bg-light-surface-variant p-3.5 flex items-start gap-3">
      <Shield className="w-5 h-5 text-light-primary shrink-0 mt-0.5" aria-hidden="true" />
      <div>
        <p className="font-title text-[14px] font-semibold text-light-on-surface">
          24/7 ride monitoring is active
        </p>
        <p className="text-[12px] text-light-on-surface-variant mt-0.5">
          All captains are verified and trips are GPS-tracked end to end.
        </p>
      </div>
    </div>

    <button
      type="button"
      onClick={() => {
        onShareTrip();
        onClose();
      }}
      className="w-full p-3.5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant hover:bg-light-surface-container-low flex items-center justify-between gap-3 transition-colors"
    >
      <div className="text-left">
        <p className="font-title text-[14px] font-semibold text-light-on-surface">
          Share Live Trip Link
        </p>
        <p className="text-[12px] text-light-on-surface-variant">
          Copy tracking URL for family or friends
        </p>
      </div>
      <Copy className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />
    </button>

    <div className="p-3.5 rounded-md bg-light-error-container/55 border border-light-error/30 flex items-start gap-3">
      <AlertTriangle className="w-5 h-5 text-light-error shrink-0 mt-0.5" aria-hidden="true" />
      <div>
        <p className="font-title text-[14px] font-semibold text-light-on-error-container">
          Emergency Assistance (112)
        </p>
        <p className="text-[12px] text-light-on-error-container/85 mt-0.5">
          If you ever feel unsafe, dial 112 immediately from your phone for local emergency services.
        </p>
      </div>
    </div>
  </ModalShell>
);

export const CallCaptainModal: React.FC<{
  captain: CaptainInfo;
  onClose: () => void;
}> = ({ captain, onClose }) => {
  const [seconds, setSeconds] = useState(0);
  const [muted, setMuted] = useState(false);
  const [speaker, setSpeaker] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, []);

  const mm = String(Math.floor(seconds / 60)).padStart(2, '0');
  const ss = String(seconds % 60).padStart(2, '0');

  return (
    <ModalShell title="Masked Voice Call" onClose={onClose}>
      <div className="flex flex-col items-center gap-3 py-4">
        <CaptainAvatar name={captain.name} photo={captain.photo} sizeClass="w-20 h-20" />
        <div className="text-center">
          <p className="font-headline text-[18px] font-bold text-light-on-surface">
            {captain.name}
          </p>
          <p className="text-[13px] text-light-on-surface-variant tabular-nums mt-0.5">
            {seconds < 2 ? 'Connecting securely...' : `Connected • ${mm}:${ss}`}
          </p>
          <p className="font-mono text-[12px] text-light-outline mt-1">{captain.phoneMasked}</p>
        </div>

        <div className="flex items-center gap-4 pt-4">
          <button
            type="button"
            aria-label={muted ? 'Unmute microphone' : 'Mute microphone'}
            onClick={() => setMuted((m) => !m)}
            className={`w-12 h-12 rounded-full flex items-center justify-center border transition-colors ${
              muted
                ? 'bg-light-on-surface text-light-surface border-light-on-surface'
                : 'bg-light-surface-container-low text-light-on-surface border-light-outline-variant'
            }`}
          >
            {muted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
          </button>

          <button
            type="button"
            aria-label="End call"
            onClick={onClose}
            className="w-14 h-14 rounded-full bg-light-error text-light-on-error flex items-center justify-center shadow-sm hover:opacity-90 transition-opacity"
          >
            <PhoneOff className="w-6 h-6" />
          </button>

          <button
            type="button"
            aria-label={speaker ? 'Turn off speaker' : 'Turn on speaker'}
            onClick={() => setSpeaker((s) => !s)}
            className={`w-12 h-12 rounded-full flex items-center justify-center border transition-colors ${
              speaker
                ? 'bg-light-primary text-light-on-primary border-light-primary'
                : 'bg-light-surface-container-low text-light-on-surface border-light-outline-variant'
            }`}
          >
            <Volume2 className="w-5 h-5" />
          </button>
        </div>
      </div>
    </ModalShell>
  );
};

export const MessageCaptainModal: React.FC<{
  captain: CaptainInfo;
  onClose: () => void;
}> = ({ captain, onClose }) => {
  const [messages, setMessages] = useState<Array<{ from: 'user' | 'captain'; text: string }>>([
    {
      from: 'captain',
      text: `Hi! I'm on my way in a ${captain.color.toLowerCase()} ${captain.vehicle}.`,
    },
  ]);
  const [draft, setDraft] = useState('');

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setMessages((prev) => [...prev, { from: 'user', text: trimmed }]);
    setDraft('');
    window.setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          from: 'captain',
          text: 'Got it, see you at the pickup point shortly!',
        },
      ]);
    }, 850);
  };

  return (
    <ModalShell title={`Chat with ${captain.name.split(' ')[0]}`} onClose={onClose}>
      <div className="flex flex-col gap-2 max-h-[240px] overflow-y-auto pr-1">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`max-w-[82%] px-3.5 py-2 rounded-lg text-[13px] leading-[18px] ${
              msg.from === 'user'
                ? 'self-end bg-light-primary text-light-on-primary'
                : 'self-start bg-light-surface-container text-light-on-surface'
            }`}
          >
            {msg.text}
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-1.5 pt-1">
        {QUICK_CHAT_REPLIES.map((reply) => (
          <button
            key={reply}
            type="button"
            onClick={() => sendMessage(reply)}
            className="px-2.5 py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant text-[12px] font-medium text-light-on-surface hover:bg-light-surface-variant transition-colors"
          >
            {reply}
          </button>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage(draft);
        }}
        className="flex gap-2 pt-1"
      >
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Type a message..."
          className="flex-1 px-3 py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-[13px] text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary"
        />
        <button
          type="submit"
          aria-label="Send message"
          className="w-10 h-10 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center shrink-0 hover:bg-light-primary-container transition-colors"
        >
          <Send className="w-4 h-4" aria-hidden="true" />
        </button>
      </form>
    </ModalShell>
  );
};

export const CancelConfirmModal: React.FC<{
  onKeepRide: () => void;
  onConfirmCancel: (reason: string) => void;
}> = ({ onKeepRide, onConfirmCancel }) => {
  const [reason, setReason] = useState('Changed my plans');
  const reasons = [
    'Changed my plans',
    'Captain is taking too long',
    'Booked by mistake',
    'Pickup location issue',
  ];

  return (
    <ModalShell title="Cancel this ride?" onClose={onKeepRide}>
      <p className="text-[13px] text-light-on-surface-variant">
        No cancellation fee applies while your captain is still heading to the pickup point.
      </p>
      <div className="flex flex-col gap-2">
        {reasons.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setReason(item)}
            className={`w-full text-left px-3.5 py-2.5 rounded-md border text-[13px] font-medium transition-colors ${
              reason === item
                ? 'bg-light-surface-variant border-light-primary text-light-on-surface'
                : 'bg-light-surface-container-lowest border-light-outline-variant text-light-on-surface-variant'
            }`}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-2 pt-2">
        <button
          type="button"
          onClick={onKeepRide}
          className="min-h-[44px] rounded-full bg-light-primary text-light-on-primary font-label text-[14px] font-semibold hover:bg-light-primary-container transition-colors"
        >
          Keep Ride
        </button>
        <button
          type="button"
          onClick={() => onConfirmCancel(reason)}
          className="min-h-[44px] rounded-full bg-light-error-container text-light-on-error-container font-label text-[14px] font-semibold hover:opacity-90 transition-opacity"
        >
          Cancel Ride
        </button>
      </div>
    </ModalShell>
  );
};

export const HelpModal: React.FC<{ onClose: () => void; onRequestCallback: () => void }> = ({
  onClose,
  onRequestCallback,
}) => (
  <ModalShell title="Trip Support & Help" onClose={onClose}>
    <div className="flex items-start gap-3 p-3.5 rounded-md bg-light-surface-variant">
      <Headphones className="w-5 h-5 text-light-primary shrink-0 mt-0.5" aria-hidden="true" />
      <div>
        <p className="font-title text-[14px] font-semibold text-light-on-surface">
          Need help with this receipt?
        </p>
        <p className="text-[12px] text-light-on-surface-variant mt-0.5">
          Select an issue below or request a quick callback from support.
        </p>
      </div>
    </div>

    {[
      'I left an item in the vehicle',
      'Review fare or promo discount',
      'Report a payment issue',
    ].map((topic) => (
      <button
        key={topic}
        type="button"
        onClick={() => {
          onRequestCallback();
          onClose();
        }}
        className="w-full text-left px-3.5 py-3 rounded-md bg-light-surface-container-lowest border border-light-outline-variant hover:bg-light-surface-container-low text-[13px] font-medium text-light-on-surface transition-colors"
      >
        {topic}
      </button>
    ))}
  </ModalShell>
);
