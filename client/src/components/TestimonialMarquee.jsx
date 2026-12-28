import { Star } from 'lucide-react';

/* =========================================================
   EDITABLE CLIENT TESTIMONIALS (5 REVIEWS)
   ========================================================= */
const TESTIMONIALS = [
  {
    name: 'Dorrell Okafor',
    role: 'Staff, Ebanx',
    avatar: 'https://res.cloudinary.com/acy5cuqd/image/upload/f_auto,q_auto,w_1000/v1798475822/tunde-adeyemi.jpg',
    quote:
      'Chisom architected our Node.js and Redis backend from scratch. Transaction speed improved by 3x and we scaled smoothly to thousands of daily users.',
  },
  {
    name: 'David Goldman',
    role: 'Product Lead, CJ Logistics',
    avatar: 'https://res.cloudinary.com/acy5cuqd/image/upload/f_auto,q_auto,w_1000/v1798475808/david-goldman.jpg',
    quote:
      'One of the sharpest fullstack engineers we have hired. He delivered both our React dashboard and Dockerized AWS deployment ahead of schedule.',
  },
  {
    name: 'Engr. Karl-Heinz Strauss',
    role: 'MD, Porr Construction & Engineering',
    avatar: 'https://res.cloudinary.com/acy5cuqd/image/upload/f_auto,q_auto,w_1000/v1798475808/Harl-Heinz_Strauss.png',
    quote:
      'Our new construction company website and client project portal won us two major commercial contracts within the first month of launch.',
  },
  {
    name: 'Kayle Dellon',
    role: 'Manager, Line Social',
    avatar: 'https://res.cloudinary.com/acy5cuqd/image/upload/f_auto,q_auto,w_1000/v1798475809/kayle-dellon.jpg',
    quote:
      'We started with a 1-hour paid consultation to plan our social media app, and Chisom built the entire real-time mobile and web platform seamlessly.',
  },
  {
    name: 'Justine Nikonov',
    role: 'CTO, Zalando E-Commerce',
    avatar: 'https://res.cloudinary.com/acy5cuqd/image/upload/f_auto,q_auto,w_1000/v1798475808/justine-nikonov.jpg',
    quote:
      'Our architecture consultation saved us months of costly AWS and Kafka refactoring. Worth every time and more.',
  },
];

export default function TestimonialMarquee() {
  // Duplicate array once for seamless infinite horizontal loop
  const loopedTestimonials = [...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <section id="testimonials" className="py-20 overflow-hidden bg-slate-950">
      <div className="max-w-6xl mx-auto px-4 text-center mb-12">
        <span className="text-emerald-400 font-semibold text-sm uppercase tracking-wider">
          Client Results
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">
          Trusted by Founders & Business Leaders
        </h2>
        <p className="text-slate-400 text-sm mt-2">
          Hover over any card to pause and read full client feedback
        </p>
      </div>

      {/* Horizontal Auto-Scrolling Track (Pauses on Hover via .animate-marquee:hover) */}
      <div className="relative w-full overflow-hidden">
        <div className="animate-marquee gap-6 px-4">
          {loopedTestimonials.map((t, idx) => (
            <div
              key={`${t.name}-${idx}`}
              className="w-80 md:w-96 shrink-0 p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-emerald-500/50 transition flex flex-col justify-between space-y-6 shadow-xl"
            >
              <div className="space-y-4">
                <div className="flex text-amber-400 gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <p className="text-slate-300 text-sm leading-relaxed">"{t.quote}"</p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-slate-800">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-11 h-11 rounded-full object-cover border border-emerald-400/50"
                />
                <div>
                  <h4 className="font-bold text-white text-sm">{t.name}</h4>
                  <p className="text-xs text-slate-400">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
