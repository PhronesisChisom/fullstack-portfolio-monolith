import { Link } from 'react-router-dom';
import { Terminal, CalendarCheck, Lock } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-slate-950/90 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold text-white">
          <Terminal className="w-6 h-6 text-emerald-400" />
          <span>Chisom<span className="text-emerald-400">.dev</span></span>
        </Link>

        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
          <a href="/#projects" className="hover:text-emerald-400 transition">Projects</a>
          <a href="/#architecture" className="hover:text-emerald-400 transition">Architecture</a>
          <a href="/#testimonials" className="hover:text-emerald-400 transition">Testimonials</a>
          <a href="/#contact" className="hover:text-emerald-400 transition">Contact</a>
          <Link
            to="/admin"
            className="inline-flex items-center gap-1.5 text-slate-400 hover:text-emerald-400 transition"
          >
            <Lock className="w-3.5 h-3.5" /> Admin
          </Link>
        </div>

        <div className="flex items-center gap-3">
          {/* Mobile Admin Icon */}
          <Link
            to="/admin"
            aria-label="Admin Portal"
            className="md:hidden p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-emerald-400 transition"
          >
            <Lock className="w-4 h-4" />
          </Link>

          <Link
            to="/book"
            className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-semibold px-4 py-2 rounded-lg text-sm transition shadow-lg shadow-emerald-500/20"
          >
            <CalendarCheck className="w-4 h-4" />
            Book Consultation
          </Link>
        </div>
      </div>
    </nav>
  );
}
