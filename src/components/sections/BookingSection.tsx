import { useState } from 'react';
import { CalendarCheck, CheckCircle2, Sparkles } from 'lucide-react';
import { suitesData } from '../../data/hotelData';

type BookingSectionProps = {
  selectedSuite: string;
  onSelectSuite: (suiteName: string) => void;
};

export default function BookingSection({
  selectedSuite,
  onSelectSuite,
}: BookingSectionProps) {
  const [guestName, setGuestName] = useState('');
  const [email, setEmail] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState('2');
  const [notes, setNotes] = useState('');
  const [confirmation, setConfirmation] = useState<{
    refCode: string;
    nights: number;
    estimatedTotal: number;
  } | null>(null);
  const [dateError, setDateError] = useState('');

  const suiteObj =
    suitesData.find((s) => s.name === selectedSuite) ?? suitesData[0];

  const computeNights = () => {
    if (!checkIn || !checkOut) return 2;
    const diff =
      (new Date(checkOut).getTime() - new Date(checkIn).getTime()) /
      (1000 * 60 * 60 * 24);
    return diff > 0 ? Math.round(diff) : 0;
  };

  const nights = computeNights();
  const estimatedTotal = Math.max(nights, 1) * suiteObj.ratePerNight;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setDateError('');
    const form = e.currentTarget;

    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector(':invalid') as HTMLElement | null;
      firstInvalid?.focus();
      form.reportValidity();
      return;
    }

    if (checkIn && checkOut && new Date(checkOut) <= new Date(checkIn)) {
      setDateError('Check-out date must be after your check-in date.');
      return;
    }

    const stayNights = Math.max(computeNights(), 1);
    const refCode = `LUXE-${Math.floor(100000 + Math.random() * 900000)}`;
    setConfirmation({
      refCode,
      nights: stayNights,
      estimatedTotal: stayNights * suiteObj.ratePerNight,
    });
  };

  return (
    <section id="book" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-10 max-w-5xl mx-auto">
      <div className="bg-white rounded-3xl border border-[#1C1917]/12 shadow-xl p-6 sm:p-10 md:p-12">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs uppercase tracking-[0.26em] text-[#7A5C21] font-semibold mb-2">
            Direct Reservation Engine
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl text-[#1C1917]">
            Reserve Your Stay
          </h2>
          <p className="text-sm sm:text-base text-[#1C1917]/70 mt-3">
            Lock in direct best-rate privileges including complimentary artisan breakfast and priority suite upgrades.
          </p>
        </div>

        {confirmation ? (
          <div
            role="status"
            aria-live="polite"
            className="rounded-2xl bg-[#1C1917] text-[#F4F1ED] p-7 sm:p-10 text-center space-y-4"
          >
            <CheckCircle2 className="w-12 h-12 text-[#C9A45C] mx-auto" />
            <p className="text-xs uppercase tracking-[0.24em] text-[#E6C783]">
              Reservation Request Received · {confirmation.refCode}
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl text-white">
              We look forward to welcoming you, {guestName}.
            </h3>
            <p className="text-sm sm:text-base text-white/80 max-w-lg mx-auto">
              Our reservations concierge has recorded your preference for{' '}
              <strong className="text-white">{suiteObj.name}</strong> ({confirmation.nights}{' '}
              {confirmation.nights === 1 ? 'night' : 'nights'}, estimated{' '}
              <strong className="text-[#E6C783]">${confirmation.estimatedTotal.toLocaleString()}</strong>
              ) and will send confirmation details to <strong className="text-white">{email}</strong>.
            </p>
            <button
              type="button"
              onClick={() => setConfirmation(null)}
              className="mt-2 min-h-[44px] px-6 rounded-full bg-[#C9A45C] text-[#1C1917] text-xs font-bold uppercase tracking-[0.18em] hover:bg-[#d9b672] transition-colors cursor-pointer"
            >
              Modify Reservation
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="luxe-guest-name"
                  className="block text-xs uppercase tracking-[0.18em] text-[#1C1917]/75 font-semibold mb-2"
                >
                  Full Name
                </label>
                <input
                  id="luxe-guest-name"
                  type="text"
                  required
                  autoComplete="name"
                  enterKeyHint="next"
                  placeholder="Elena Morales"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  className="luxe-input"
                />
              </div>

              <div>
                <label
                  htmlFor="luxe-guest-email"
                  className="block text-xs uppercase tracking-[0.18em] text-[#1C1917]/75 font-semibold mb-2"
                >
                  Email Address
                </label>
                <input
                  id="luxe-guest-email"
                  type="email"
                  inputMode="email"
                  required
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  enterKeyHint="next"
                  placeholder="elena@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="luxe-input"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div>
                <label
                  htmlFor="luxe-check-in"
                  className="block text-xs uppercase tracking-[0.18em] text-[#1C1917]/75 font-semibold mb-2"
                >
                  Check-In
                </label>
                <input
                  id="luxe-check-in"
                  type="date"
                  required
                  value={checkIn}
                  onChange={(e) => {
                    setCheckIn(e.target.value);
                    setDateError('');
                  }}
                  className="luxe-input"
                />
              </div>

              <div>
                <label
                  htmlFor="luxe-check-out"
                  className="block text-xs uppercase tracking-[0.18em] text-[#1C1917]/75 font-semibold mb-2"
                >
                  Check-Out
                </label>
                <input
                  id="luxe-check-out"
                  type="date"
                  required
                  value={checkOut}
                  onChange={(e) => {
                    setCheckOut(e.target.value);
                    setDateError('');
                  }}
                  className="luxe-input"
                />
              </div>

              <div>
                <label
                  htmlFor="luxe-guests"
                  className="block text-xs uppercase tracking-[0.18em] text-[#1C1917]/75 font-semibold mb-2"
                >
                  Guests
                </label>
                <select
                  id="luxe-guests"
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="luxe-select"
                >
                  <option value="1">1 Guest</option>
                  <option value="2">2 Guests</option>
                  <option value="3">3 Guests</option>
                  <option value="4">4 Guests</option>
                  <option value="6">Up to 6 Guests</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="luxe-suite"
                  className="block text-xs uppercase tracking-[0.18em] text-[#1C1917]/75 font-semibold mb-2"
                >
                  Suite Category
                </label>
                <select
                  id="luxe-suite"
                  value={selectedSuite}
                  onChange={(e) => onSelectSuite(e.target.value)}
                  className="luxe-select"
                >
                  {suitesData.map((s) => (
                    <option key={s.id} value={s.name}>
                      {s.name} (${s.ratePerNight}/nt)
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="luxe-notes"
                className="block text-xs uppercase tracking-[0.18em] text-[#1C1917]/75 font-semibold mb-2"
              >
                Special Requests or Arrival Notes (Optional)
              </label>
              <textarea
                id="luxe-notes"
                placeholder="Airport transfer timing, dietary preferences, or celebration requests..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="luxe-textarea"
              />
            </div>

            {dateError && (
              <p role="alert" className="text-sm text-red-700 font-medium">
                {dateError}
              </p>
            )}

            <div className="rounded-2xl bg-[#F4F1ED] border border-[#1C1917]/10 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Sparkles className="w-5 h-5 text-[#7A5C21] shrink-0" />
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-[#7A5C21] font-semibold">
                    Estimated Direct Stay ({Math.max(nights, 1)}{' '}
                    {Math.max(nights, 1) === 1 ? 'Night' : 'Nights'})
                  </p>
                  <p className="text-sm text-[#1C1917]/80">
                    {suiteObj.name} · Breakfast &amp; Thermal Spa Included
                  </p>
                </div>
              </div>
              <div className="font-serif text-3xl text-[#1C1917] font-semibold">
                ${estimatedTotal.toLocaleString()}
              </div>
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2.5 min-h-[52px] rounded-full bg-[#1C1917] text-[#F4F1ED] text-xs sm:text-sm font-bold uppercase tracking-[0.2em] hover:bg-[#7A5C21] transition-colors cursor-pointer"
            >
              <CalendarCheck className="w-4 h-4 text-[#C9A45C]" />
              <span>Request Direct Reservation</span>
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
