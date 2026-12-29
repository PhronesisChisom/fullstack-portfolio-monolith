import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import axios from 'axios';
import { Clock, CheckCircle2, ShieldCheck, ArrowLeft, Loader2, CreditCard } from 'lucide-react';

/* =========================================================
   CONSULTATION PACKAGES (MATCHES BACKEND PRICING TIERS)
   ========================================================= */
const PACKAGES = [
  {
    id: '30mins',
    title: '30 Mins+ Strategy Call',
    price: 10000,
    priceText: '₦10,000',
    description: 'Fast bug triage, tech stack validation, or quick code review.',
  },
  {
    id: '1hour',
    title: '1 Hour+ Architecture Deep-Dive',
    price: 20000,
    priceText: '₦20,000',
    popular: true,
    description: 'System design, AWS/Docker setup, database modeling, or MVP roadmap.',
  },
  {
    id: '1hour30mins',
    title: '1 Hour 30 Mins+ VIP Audit',
    price: 25000,
    priceText: '₦25,000',
    description: 'Complete codebase & scaling audit (Kafka, Redis, Elasticsearch bottlenecks).',
  },
];

export default function BookingPage() {
  const [searchParams] = useSearchParams();
  const [selectedTier, setSelectedTier] = useState('1hour');
  const [form, setForm] = useState({
    name: '',
    email: '',
    whatsapp: '',
    preferredDate: '',
    notes: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [verifying, setVerifying] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState(null);


  /* =========================================================
     VERIFY PAYMENT AUTOMATICALLY WHEN FLUTTERWAVE REDIRECTS BACK
     ========================================================= */
  useEffect(() => {
    const status = searchParams.get('status');
    const tx_ref = searchParams.get('tx_ref');
    const transaction_id = searchParams.get('transaction_id');

    if (status !== 'verify' || !tx_ref || !transaction_id) return;

    const verifyPayment = async () => {
      setVerifying(true);
      try {
        const res = await axios.get(
          `/api/flutterwave/verify/${tx_ref}?transaction_id=${transaction_id}`
        );
        if (res.data.success) {
          setConfirmedBooking(res.data.booking);
        } else {
          setError('Payment could not be verified.');
        }
      } catch (err) {
        setError(err.response?.data?.error || 'Verification failed.');
      } finally {
        setVerifying(false);
      }
    };

    verifyPayment();
  }, [searchParams]);

  /* =========================================================
     INITIALIZE FLUTTERWAVE CHECKOUT
     ========================================================= */
  const handleCheckout = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await axios.post('/api/flutterwave/initialize', {
        ...form,
        tier: selectedTier,
      });

      if (res.data.paymentLink) {
        window.location.href = res.data.paymentLink;
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to start payment.');
      setLoading(false);
    }
  };

  /* =========================================================
     LOADING SPINNER DURING PAYMENT VERIFICATION
     ========================================================= */
  if (verifying) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center px-4">
        <Loader2 className="w-12 h-12 text-emerald-400 animate-spin mb-4" />
        <h2 className="text-2xl font-bold">Confirming Your Flutterwave Payment...</h2>
        <p className="text-slate-400 mt-1">Please wait a moment while we generate your receipt.</p>
      </div>
    );
  }

  /* =========================================================
     SUCCESS RECEIPT SCREEN AFTER PAYMENT
     ========================================================= */
  if (confirmedBooking) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-4 py-16">
        <div className="max-w-lg w-full bg-slate-900 border border-emerald-500/40 rounded-3xl p-8 text-center space-y-5 shadow-2xl">
          <CheckCircle2 className="w-16 h-16 text-emerald-400 mx-auto" />
          <h2 className="text-3xl font-extrabold">Consultation Confirmed!</h2>
          <p className="text-slate-300">
            Thank you, <strong className="text-white">{confirmedBooking.name}</strong>. Your payment of{' '}
            <strong className="text-emerald-400">₦{confirmedBooking.amount.toLocaleString()}</strong> has been received.
          </p>
          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-left text-sm space-y-2">
            <p><span className="text-slate-400">Package:</span> {confirmedBooking.durationLabel}</p>
            <p><span className="text-slate-400">Preferred Time:</span> {confirmedBooking.preferredDate}</p>
            <p><span className="text-slate-400">Reference:</span> {confirmedBooking.tx_ref}</p>
          </div>
          <p className="text-xs text-slate-400">
            A confirmation receipt has been sent to {confirmedBooking.email}. I will reach out on WhatsApp shortly.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold px-6 py-3 rounded-xl transition"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Portfolio
          </Link>
        </div>
      </div>
    );
  }
      const activePlan = PACKAGES.find((p) => p.id === selectedTier) || PACKAGES[1];

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100 py-14 px-4 overflow-hidden">
      {/* Zoomed-In Faded World Map Background */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-0 flex items-center justify-center overflow-hidden"
      >
        <img
          src="https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/BlankMap-World.svg/960px-BlankMap-World.svg.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail&_=20261213121733"
          alt=""
          className="w-full h-full object-cover scale-160 opacity-40 invert select-none"
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-emerald-400 mb-6">
          <ArrowLeft className="w-4 h-4" /> Back to Portfolio
        </Link>

        <div className="mb-10">
          <h1 className="text-3xl md:text-5xl font-extrabold text-white">
            Book a 1-on-1 Developer Consultation
          </h1>
          <p className="text-slate-400 mt-2">
            Choose your session length below and complete secure Naira payment via Flutterwave.
          </p>
        </div>

        {/* =========================================================
            STEP 1: PACKAGE SELECTION CARDS
            ========================================================= */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {PACKAGES.map((pkg) => {
            const isSelected = selectedTier === pkg.id;
            return (
              <button
                key={pkg.id}
                type="button"
                onClick={() => setSelectedTier(pkg.id)}
                className={`text-left p-6 rounded-2xl border transition relative backdrop-blur-sm ${
                  isSelected
                    ? 'bg-emerald-950/50 border-emerald-400 shadow-lg shadow-emerald-500/10'
                    : 'bg-slate-900/85 border-slate-800 hover:border-slate-700'
                }`}
              >
                {pkg.popular && (
                  <span className="absolute -top-3 right-4 bg-emerald-500 text-slate-950 text-xs font-extrabold px-3 py-0.5 rounded-full">
                    MOST POPULAR
                  </span>
                )}
                <div className="flex items-center gap-2 text-emerald-400 text-sm font-semibold mb-2">
                  <Clock className="w-4 h-4" /> {pkg.title}
                </div>
                <div className="text-3xl font-extrabold text-white mb-2">{pkg.priceText}</div>
                <p className="text-xs text-slate-400 leading-relaxed">{pkg.description}</p>
              </button>
            );
          })}
        </div>

        {/* =========================================================
            STEP 2: CLIENT DETAILS & FLUTTERWAVE CHECKOUT FORM
            ========================================================= */}
        <form
          onSubmit={handleCheckout}
          className="bg-slate-900/90 backdrop-blur-md border border-slate-800 rounded-3xl p-8 max-w-2xl mx-auto space-y-5 shadow-2xl"
        >
          <h2 className="text-xl font-bold text-white">Your Booking Details</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1.5">Full Name</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Jane Doe"
                className="w-full px-4 py-3 rounded-xl bg-slate-950/90 border border-slate-800 text-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1.5">Email Address</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="jane@example.com"
                className="w-full px-4 py-3 rounded-xl bg-slate-950/90 border border-slate-800 text-white focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1.5">
                WhatsApp Number
              </label>
              <input
                type="tel"
                required
                value={form.whatsapp}
                onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                placeholder="+234 801 234 5678"
                className="w-full px-4 py-3 rounded-xl bg-slate-950/90 border border-slate-800 text-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1.5">
                Preferred Date & Time (WAT)
              </label>
              <input
                type="datetime-local"
                required
                value={form.preferredDate}
                onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-slate-950/90 border border-slate-800 text-white focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase mb-1.5">
              What would you like to discuss? (Optional)
            </label>
            <textarea
              rows="3"
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              placeholder="Briefly describe your app, architecture challenge, or goals..."
              className="w-full px-4 py-3 rounded-xl bg-slate-950/90 border border-slate-800 text-white focus:outline-none focus:border-emerald-500"
            />
          </div>

          {error && (
            <p className="text-sm text-rose-400 bg-rose-500/10 border border-rose-500/30 p-3 rounded-xl">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full block bg-emerald-500 hover:bg-emerald-600 disabled:opacity-70 text-slate-950 font-extrabold px-4 py-3.5 sm:py-4 rounded-xl text-base sm:text-lg text-center leading-snug transition shadow-lg shadow-emerald-500/25"
          >
            {loading ? (
              <span className="inline-flex items-center justify-center">
                Processing Payment
                <span className="loading-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </span>
              </span>
            ) : (
              <span>
                <CreditCard className="w-5 h-5 inline-block align-middle mr-2 -mt-0.5" />
                Pay {activePlan.priceText} Now via Flutterwave
              </span>
            )}
          </button>

          <p className="text-xs text-slate-400 flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-400" /> Secured by Flutterwave (Cards, Bank Transfer & USSD)
          </p>
        </form>
      </div>
    </div>
  );
}
