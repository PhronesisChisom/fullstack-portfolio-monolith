import { useEffect, useRef, useState } from 'react';

export default function StatsCounter() {
  const [count, setCount] = useState(1);
  const [hasAnimated, setHasAnimated] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          let current = 1;
          const target = 79;
          const duration = 1800; // 1.8 seconds
          const stepTime = Math.max(Math.floor(duration / target), 15);

          const timer = setInterval(() => {
            current += 1;
            setCount(current);
            if (current >= target) {
              clearInterval(timer);
            }
          }, stepTime);
        }
      },
      { threshold: 0.4 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, [hasAnimated]);

  return (
    <section ref={sectionRef} className="py-12 bg-slate-900 border-y border-slate-800">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
        <div className="p-6 rounded-2xl bg-slate-950/60 border border-slate-800">
          <div className="text-4xl md:text-5xl font-extrabold text-emerald-400">
            {count}+
          </div>
          <p className="mt-2 text-slate-300 font-medium">Production Jobs & Systems Completed</p>
        </div>

        <div className="p-6 rounded-2xl bg-slate-950/60 border border-slate-800">
          <div className="text-4xl md:text-5xl font-extrabold text-indigo-400">
            99.9%
          </div>
          <p className="mt-2 text-slate-300 font-medium">High-Availability Cloud Uptime</p>
        </div>

        <div className="p-6 rounded-2xl bg-slate-950/60 border border-slate-800">
          <div className="text-4xl md:text-5xl font-extrabold text-emerald-400">
            100%
          </div>
          <p className="mt-2 text-slate-300 font-medium">End-to-End Fullstack Delivery</p>
        </div>
      </div>
    </section>
  );
}
