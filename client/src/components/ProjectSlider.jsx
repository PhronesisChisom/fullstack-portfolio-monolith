import { useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';

/* =========================================================
   EDITABLE PROJECTS LIST (5 FEATURED WEBSITES & APPS)
   ========================================================= */
const PROJECTS = [
  {
    title: 'FinTech Payment & Wallet Platform',
    category: 'Web & Mobile App',
    description:
      'High-throughput payment gateway processing real-time Money transfers, virtual wallets, and instant webhook settlements using Node.js, Redis, and Kafka.',
    tech: ['Node.js', 'React', 'Redis', 'Kafka', 'AWS'],
    image: 'https://res.cloudinary.com/acy5cuqd/image/upload/f_auto,q_auto,w_1000/v1798475807/fintech-payment.jpg',
    liveUrl: 'https://www.ebanx.com/en/insights/',
  },
  {
    title: 'Porr Construction & Engineering Portal',
    category: 'Construction Company Website & Project Tracker',
    description:
      'Corporate showcase and client project portal for a civil engineering & construction firm featuring interactive architectural galleries, automated quote requests, and milestone tracking.',
    tech: ['React', 'Node.js', 'MongoDB', 'AWS S3', 'Tailwind CSS'],
    image: 'https://res.cloudinary.com/acy5cuqd/image/upload/f_auto,q_auto,w_1000/v1798475807/construction-project.png',
    liveUrl: 'https://www.porr-group.com/en/',
  },
  {
    title: 'Line Social Media & Creator App',
    category: 'Mobile & Web Social Platform',
    description:
      'Real-time social networking app supporting live feeds, instant messaging, media uploads, and sub-second user discovery powered by Redis Pub/Sub, Kafka, and Elasticsearch.',
    tech: ['React Native', 'Node.js', 'Kafka', 'Redis', 'Elasticsearch'],
    image: 'https://res.cloudinary.com/acy5cuqd/image/upload/f_auto,q_auto,w_1000/v1798475814/line.png',
    liveUrl: 'https://www.line.me/en/',
  },
  {
    title: 'CJ Logistics & Fleet Tracker',
    category: 'Fullstack Web Platform',
    description:
      'Live dispatch dashboard and driver app handling thousands of concurrent GPS updates with Elasticsearch geo-queries and Docker microservices.',
    tech: ['JavaScript', 'Node.js', 'Elasticsearch', 'Docker', 'MongoDB'],
    image: 'https://res.cloudinary.com/acy5cuqd/image/upload/f_auto,q_auto,w_1000/v1798475807/cj-logistics.png',
    liveUrl: 'https://www.cjlogistics.com/en/main',
  },
  {
    title: 'Zalando E-Commerce Marketplace',
    category: 'Scalable SaaS Storefront',
    description:
      'Conversion-optimized storefront with sub-second product search, automated inventory caching, and multi-currency checkout.',
    tech: ['React', 'Node.js', 'AWS ECS', 'Redis', 'Tailwind'],
    image: 'https://res.cloudinary.com/acy5cuqd/image/upload/f_auto,q_auto,w_1000/v1798475824/zalando.png',
    liveUrl: 'https://en.zalando.de/men-home/',
  },
];

export default function ProjectSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? PROJECTS.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === PROJECTS.length - 1 ? 0 : prev + 1));
  };

  const project = PROJECTS[currentIndex];

  return (
    <section id="projects" className="py-20 max-w-6xl mx-auto px-4">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
        <div>
          <span className="text-emerald-400 font-semibold text-sm uppercase tracking-wider">
            Proven Track Record
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-1">
            Featured Websites & Apps Built
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={prevSlide}
            aria-label="Previous project"
            className="p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-emerald-500 text-white transition"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={nextSlide}
            aria-label="Next project"
            className="p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-emerald-500 text-white transition"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-slate-900/90 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-2xl">
        {/* Image Frame: object-contain displays the full screenshot without stretching or cropping */}
        <div className="lg:col-span-7 overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 flex items-center justify-center p-2">
          <img
            src={project.image}
            alt={project.title}
            className="w-full max-h-96 object-contain rounded-xl transition duration-500"
          />
        </div>

        <div className="lg:col-span-5 space-y-5">
          <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
            {project.category} ({currentIndex + 1} / {PROJECTS.length})
          </span>

          <h3 className="text-2xl md:text-3xl font-bold text-white">
            {project.title}
          </h3>

          <p className="text-slate-300 leading-relaxed">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-2">
            {project.tech.map((item) => (
              <span
                key={item}
                className="px-3 py-1 text-xs font-medium bg-slate-950 text-emerald-400 border border-slate-800 rounded-lg"
              >
                {item}
              </span>
            ))}
          </div>

          <div className="pt-2 flex items-center gap-4">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-semibold px-5 py-2.5 rounded-xl transition"
            >
              View Live Project <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
