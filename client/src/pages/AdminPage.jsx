import { useState } from 'react';
import axios from 'axios';
import {
  Lock,
  Mail,
  CalendarCheck,
  Trash2,
  LogOut,
  RefreshCw,
  CheckCircle2,
  Clock,
  KeyRound,
} from 'lucide-react';

export default function AdminPage() {
  const [password, setPassword] = useState('');
  const [adminSecret, setAdminSecret] = useState('');
  const [leads, setLeads] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [activeTab, setActiveTab] = useState('bookings');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Change password states
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [pwStatus, setPwStatus] = useState({ loading: false, success: '', error: '' });

  const fetchDashboardData = async (secretToUse) => {
    setLoading(true);
    setError('');
    try {
      const res = await axios.get('/api/admin/dashboard', {
        headers: { 'x-admin-secret': secretToUse },
      });
      setLeads(res.data.leads);
      setBookings(res.data.bookings);
      setAdminSecret(secretToUse);
    } catch (err) {
      setError(err.response?.data?.error || 'Authentication failed.');
      setAdminSecret('');
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    fetchDashboardData(password);
  };

  const handleLogout = () => {
    setAdminSecret('');
    setPassword('');
    setLeads([]);
    setBookings([]);
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setPwStatus({ loading: false, success: '', error: '' });

    if (newPassword !== confirmPassword) {
      return setPwStatus({ loading: false, success: '', error: 'Passwords do not match.' });
    }

    setPwStatus({ loading: true, success: '', error: '' });
    try {
      const res = await axios.post(
        '/api/admin/change-password',
        { newPassword },
        { headers: { 'x-admin-secret': adminSecret } }
      );
      setAdminSecret(newPassword);
      setNewPassword('');
      setConfirmPassword('');
      setPwStatus({ loading: false, success: res.data.message, error: '' });
    } catch (err) {
      setPwStatus({
        loading: false,
        success: '',
        error: err.response?.data?.error || 'Failed to update password.',
      });
    }
  };

  const handleDeleteLead = async (id) => {
    if (!window.confirm('Delete this message?')) return;
    await axios.delete(`/api/admin/leads/${id}`, {
      headers: { 'x-admin-secret': adminSecret },
    });
    setLeads((prev) => prev.filter((item) => item._id !== id));
  };

  const handleDeleteBooking = async (id) => {
    if (!window.confirm('Delete this booking record?')) return;
    await axios.delete(`/api/admin/bookings/${id}`, {
      headers: { 'x-admin-secret': adminSecret },
    });
    setBookings((prev) => prev.filter((item) => item._id !== id));
  };
  /* =========================================================
     FADED WORLD MAP BACKGROUND LAYER (REUSED ON LOGIN & DASHBOARD)
     ========================================================= */
    const worldMapBackground = (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 flex items-center justify-center overflow-hidden"
    >
      <img
        src="https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/BlankMap-World.svg/960px-BlankMap-World.svg.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail&_=20261213121733"
        alt=""
        className="w-full h-full object-cover scale-120 opacity-40 invert select-none"
      />
    </div>
  );


  /* =========================================================
     LOGIN SCREEN
     ========================================================= */
  if (!adminSecret) {
    return (
      <div className="relative min-h-screen bg-slate-950 text-white flex items-center justify-center px-4 overflow-hidden">
        {worldMapBackground}

        <form
          onSubmit={handleLogin}
          className="relative z-10 max-w-md w-full bg-slate-900/90 backdrop-blur-md border border-slate-800 rounded-3xl p-8 space-y-6 shadow-2xl"
        >
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center mx-auto">
              <Lock className="w-6 h-6" />
            </div>
            <h1 className="text-2xl font-extrabold">Admin Portal</h1>
            <p className="text-sm text-slate-400">
              Enter your admin password to view messages & paid consultations.
            </p>
          </div>

          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter Admin Password"
            className="w-full px-4 py-3.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-emerald-500"
          />

          {error && (
            <p className="text-sm text-rose-400 bg-rose-500/10 border border-rose-500/30 p-3 rounded-xl text-center">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold py-3.5 rounded-xl transition"
          >
            {loading ? 'Verifying...' : 'Unlock Dashboard'}
          </button>
        </form>
      </div>
    );
  }

  /* =========================================================
     AUTHENTICATED ADMIN DASHBOARD
     ========================================================= */
  const paidBookings = bookings.filter((b) => b.status === 'PAID');
  const totalRevenue = paidBookings.reduce((sum, b) => sum + b.amount, 0);

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100 py-12 px-4 overflow-hidden">
      {worldMapBackground}

      <div className="relative z-10 max-w-6xl mx-auto space-y-8">
        {/* Top Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900/90 backdrop-blur-md p-6 rounded-3xl border border-slate-800">
          <div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-white">
              Portfolio Admin Dashboard
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              Records automatically clear after 14 days via MongoDB TTL.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => fetchDashboardData(adminSecret)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 hover:border-emerald-500 text-sm font-semibold transition"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} /> Refresh
            </button>

            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 hover:bg-rose-500/20 text-sm font-semibold transition"
            >
              <LogOut className="w-4 h-4" /> Logout
            </button>
          </div>
        </div>

        {/* Quick Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-900/90 backdrop-blur-md border border-slate-800 p-6 rounded-2xl">
            <p className="text-xs uppercase font-semibold text-slate-400">Paid Consultation Revenue</p>
            <p className="text-3xl font-extrabold text-emerald-400 mt-1">
              ₦{totalRevenue.toLocaleString()}
            </p>
          </div>

          <div className="bg-slate-900/90 backdrop-blur-md border border-slate-800 p-6 rounded-2xl">
            <p className="text-xs uppercase font-semibold text-slate-400">Total Bookings</p>
            <p className="text-3xl font-extrabold text-white mt-1">
              {bookings.length}{' '}
              <span className="text-sm font-normal text-emerald-400">
                ({paidBookings.length} Paid)
              </span>
            </p>
          </div>

          <div className="bg-slate-900/90 backdrop-blur-md border border-slate-800 p-6 rounded-2xl">
            <p className="text-xs uppercase font-semibold text-slate-400">Direct Messages</p>
            <p className="text-3xl font-extrabold text-indigo-400 mt-1">{leads.length}</p>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => setActiveTab('bookings')}
            className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-sm transition ${
              activeTab === 'bookings'
                ? 'bg-emerald-500 text-slate-950'
                : 'bg-slate-900/90 text-slate-300 border border-slate-800'
            }`}
          >
            <CalendarCheck className="w-4 h-4" /> Consultation Bookings ({bookings.length})
          </button>

          <button
            onClick={() => setActiveTab('leads')}
            className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-sm transition ${
              activeTab === 'leads'
                ? 'bg-emerald-500 text-slate-950'
                : 'bg-slate-900/90 text-slate-300 border border-slate-800'
            }`}
          >
            <Mail className="w-4 h-4" /> Contact Messages ({leads.length})
          </button>

          <button
            onClick={() => setActiveTab('password')}
            className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-sm transition ${
              activeTab === 'password'
                ? 'bg-emerald-500 text-slate-950'
                : 'bg-slate-900/90 text-slate-300 border border-slate-800'
            }`}
          >
            <KeyRound className="w-4 h-4" /> Change Password
          </button>
        </div>
        {/* TAB 1: CONSULTATION BOOKINGS */}
        {activeTab === 'bookings' && (
          <div className="space-y-4">
            {bookings.length === 0 ? (
              <div className="bg-slate-900/90 backdrop-blur-md border border-slate-800 rounded-2xl p-10 text-center text-slate-400">
                No consultation bookings yet.
              </div>
            ) : (
              bookings.map((b) => (
                <div
                  key={b._id}
                  className="bg-slate-900/90 backdrop-blur-md border border-slate-800 rounded-2xl p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-bold text-lg text-white">{b.name}</h3>
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold ${
                          b.status === 'PAID'
                            ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                            : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                        }`}
                      >
                        {b.status === 'PAID' ? (
                          <CheckCircle2 className="w-3 h-3" />
                        ) : (
                          <Clock className="w-3 h-3" />
                        )}
                        {b.status}
                      </span>
                      <span className="text-xs font-semibold text-indigo-400">
                        {b.durationLabel} — ₦{b.amount.toLocaleString()}
                      </span>
                    </div>

                    <p className="text-sm text-slate-300">
                      <strong>Email:</strong> {b.email} &nbsp;|&nbsp; <strong>WhatsApp:</strong> {b.whatsapp}
                    </p>
                    <p className="text-xs text-slate-400">
                      <strong>Preferred Date:</strong> {b.preferredDate} &nbsp;|&nbsp; <strong>Ref:</strong> {b.tx_ref}
                    </p>
                    {b.notes && (
                      <p className="text-sm text-slate-300 bg-slate-950 p-3 rounded-xl border border-slate-800 mt-2">
                        {b.notes}
                      </p>
                    )}
                  </div>

                  <button
                    onClick={() => handleDeleteBooking(b._id)}
                    aria-label="Delete booking"
                    className="self-start lg:self-center p-2.5 rounded-xl bg-slate-950 border border-slate-800 hover:border-rose-500 text-slate-400 hover:text-rose-400 transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        )}

        {/* TAB 2: DIRECT CONTACT MESSAGES */}
        {activeTab === 'leads' && (
          <div className="space-y-4">
            {leads.length === 0 ? (
              <div className="bg-slate-900/90 backdrop-blur-md border border-slate-800 rounded-2xl p-10 text-center text-slate-400">
                No contact messages yet.
              </div>
            ) : (
              leads.map((lead) => (
                <div
                  key={lead._id}
                  className="bg-slate-900/90 backdrop-blur-md border border-slate-800 rounded-2xl p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="font-bold text-lg text-white">{lead.name}</h3>
                      <span className="text-xs text-emerald-400 font-medium">{lead.email}</span>
                      <span className="text-xs text-slate-500">
                        {new Date(lead.createdAt).toLocaleString()}
                      </span>
                    </div>
                    <p className="text-xs font-semibold uppercase text-indigo-400">
                      Subject: {lead.subject}
                    </p>
                    <p className="text-sm text-slate-300 bg-slate-950 p-3.5 rounded-xl border border-slate-800 mt-2">
                      {lead.message}
                    </p>
                  </div>

                  <button
                    onClick={() => handleDeleteLead(lead._id)}
                    aria-label="Delete message"
                    className="self-start lg:self-center p-2.5 rounded-xl bg-slate-950 border border-slate-800 hover:border-rose-500 text-slate-400 hover:text-rose-400 transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        )}

        {/* TAB 3: CHANGE ADMIN PASSWORD */}
        {activeTab === 'password' && (
          <form
            onSubmit={handleChangePassword}
            className="max-w-md bg-slate-900/90 backdrop-blur-md border border-slate-800 rounded-3xl p-8 space-y-5"
          >
            <h2 className="text-xl font-bold text-white">Change Admin Password</h2>
            <p className="text-xs text-slate-400">
              Your new password is encrypted and stored permanently in MongoDB.
            </p>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1.5">
                New Password
              </label>
              <input
                type="password"
                required
                minLength={6}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Enter new password (min 6 chars)"
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1.5">
                Confirm New Password
              </label>
              <input
                type="password"
                required
                minLength={6}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter new password"
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            {pwStatus.error && (
              <p className="text-sm text-rose-400 bg-rose-500/10 border border-rose-500/30 p-3 rounded-xl">
                {pwStatus.error}
              </p>
            )}

            {pwStatus.success && (
              <p className="text-sm text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 p-3 rounded-xl">
                {pwStatus.success}
              </p>
            )}

            <button
              type="submit"
              disabled={pwStatus.loading}
              className="w-full bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold py-3.5 rounded-xl transition"
            >
              {pwStatus.loading ? 'Saving...' : 'Update Admin Password'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
