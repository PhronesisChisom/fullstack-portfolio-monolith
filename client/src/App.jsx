import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import BookingPage from './pages/BookingPage';
import AdminPage from './pages/AdminPage';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-950 flex flex-col justify-between">
        {/* Global Sticky Navigation Bar */}
        <Navbar />

        {/* Main Route Switcher */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/book" element={<BookingPage />} />
            <Route path="/admin" element={<AdminPage />} />
          </Routes>
        </main>

        {/* Global Footer */}
        <footer className="bg-slate-950 border-t border-slate-900 py-6 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} Chisom Wisdom Ekeh. Built with Node.js, React & Tailwind CSS.
        </footer>
      </div>
    </BrowserRouter>
  );
}
