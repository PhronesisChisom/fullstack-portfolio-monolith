import { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import {
  MessageCircle,
  Phone,
  Server,
  Cloud,
  Database,
  Layers,
  Send,
  CheckCircle2,
  ArrowRight,
  MapPin,
  Globe,
  Smartphone,
  Rocket,
} from 'lucide-react';
import StatsCounter from '../components/StatsCounter';
import ProjectSlider from '../components/ProjectSlider';
import TestimonialMarquee from '../components/TestimonialMarquee';

/* =========================================================
   EDITABLE PERSONAL DETAILS, IMAGES & SOCIAL LINKS
   ========================================================= */
const WHATSAPP_NUMBER = '2347049233324'; // Replace with your WhatsApp number (no + sign)
const PHONE_DISPLAY = '+234 704 923 3324'; // Replace with your display phone number
const PROFILE_IMAGE = 
  'https://res.cloudinary.com/acy5cuqd/image/upload/c_fill,g_face,f_auto,q_auto,w_800,h_800/v1798475198/profile-picture.jpg';
const SOCIAL_LINKS = {
  linkedin: 'https://www.linkedin.com/in/phronesis-chisom-w-ekeh-23386b16b/',
  facebook: 'https://www.facebook.com/PhronesisChisom',
  instagram: 'https://www.instagram.com/firstclass_elite1/',
};

/* =========================================================
   CORE SERVICES (WEBSITE, MOBILE APP & DIGITAL SERVICES)
   ========================================================= */
const CORE_SERVICES = [
  {
    title: 'Custom Website Development',
    icon: Globe,
    image: 'https://res.cloudinary.com/acy5cuqd/image/upload/f_auto,q_auto,w_1000/v1798475822/website-development.jpg',
    description:
      'High-converting corporate websites, e-commerce stores, construction portals, and enterprise SaaS dashboards built with React, Node.js, and modern cloud infrastructure.',
  },
  {
    title: 'Mobile App Development',
    icon: Smartphone,
    image: 'https://res.cloudinary.com/acy5cuqd/image/upload/f_auto,q_auto,w_1000/v1798475822/mobile-app-development.jpg',
    description:
      'Fast, reliable iOS and Android mobile applications—from social media platforms to fintech wallets and real-time logistics trackers.',
  },
  {
    title: 'Digital Services & Cloud Scaling',
    icon: Rocket,
    image: 'https://res.cloudinary.com/acy5cuqd/image/upload/f_auto,q_auto,w_1000/v1798475807/digital-services.jpg',
    description:
      'End-to-end payment gateway integrations (Flutterwave/Paystack), AWS cloud deployment, API automation, and performance optimization to grow your business online.',
  },
];

/* =========================================================
   EDITABLE ARCHITECTURE & TECH STACK DATA
   ========================================================= */
const ARCHITECTURE_STACK = [
  {
    category: 'Backend & Runtime',
    icon: Server,
    items: ['Node.js', 'JavaScript (ES6+)', 'TypeScript', 'REST & GraphQL APIs', 'Microservices & Monoliths'],
  },
  {
    category: 'Cloud & DevOps',
    icon: Cloud,
    items: ['AWS Architecture (EC2, S3, Lambda, ECS, RDS)', 'Docker & Containerization', 'CI/CD Pipelines', 'Nginx Reverse Proxy'],
  },
  {
    category: 'Messaging, Caching & Search',
    icon: Layers,
    items: ['Apache Kafka (Event Streaming)', 'Redis (Caching & Pub/Sub)', 'Elasticsearch (Full-Text Search)', 'RabbitMQ'],
  },
  {
    category: 'Frontend & Databases',
    icon: Database,
    items: ['React & Vite', 'Tailwind CSS', 'MongoDB & Mongoose', 'PostgreSQL'],
  },
];

export default function Home() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState({ loading: false, success: '', error: '' });

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, success: '', error: '' });
    try {
      const res = await axios.post('/api/contact', formData);
      setStatus({ loading: false, success: res.data.message, error: '' });
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setStatus({
        loading: false,
        success: '',
        error: err.response?.data?.error || 'Failed to send message.',
      });
    }
  };

  return (
       <div className="bg-slate-950 text-slate-100">
      {/* =========================================================
          SECTION 1: HERO & PROFILE PICTURE
          ========================================================= */}
      <section id="hero" className="max-w-6xl mx-auto px-4 pt-12 pb-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Available for Website, Mobile App & Digital Projects
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight">
            I Build High-Revenue{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-indigo-400">
              Websites, Mobile Apps
            </span>{' '}
            & Digital Systems.
          </h1>

          <p className="text-lg text-slate-300 leading-relaxed max-w-2xl">
            From idea to launch, I deliver complete <strong className="text-white">Website Development, Mobile App Development,</strong> and <strong className="text-white">Digital Services</strong> powered by <strong className="text-white">Node.js, AWS, Kafka, Redis, Elasticsearch,</strong> and <strong className="text-white">Docker</strong>.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              to="/book"
              className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold px-6 py-3.5 rounded-xl transition shadow-lg shadow-emerald-500/25"
            >
              Book Project Consultation <ArrowRight className="w-5 h-5" />
            </Link>

            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hi%20Chisom,%20I%20want%20to%20build%20a%20website/app%20and%20would%20like%20to%20discuss%20my%20project.`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white border border-slate-700 font-semibold px-6 py-3.5 rounded-xl transition"
            >
              <MessageCircle className="w-5 h-5 text-emerald-400" />
              WhatsApp Me
            </a>
          </div>

          <div className="pt-2 flex items-center gap-6 text-sm text-slate-400">
            <a href={`tel:${PHONE_DISPLAY}`} className="inline-flex items-center gap-2 hover:text-emerald-400 transition">
              <Phone className="w-4 h-4 text-emerald-400" /> {PHONE_DISPLAY}
            </a>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-indigo-400" /> Lagos, Nigeria
            </span>
          </div>
        </div>

        {/* Profile Picture with Orbiting Light Beam */}
        <div className="lg:col-span-5 flex justify-center lg:mt-2">
          <div
            style={{
              position: 'relative',
              isolation: 'isolate',
              WebkitMaskImage: '-webkit-radial-gradient(white, black)',
            }}
            className="w-72 h-72 md:w-80 md:h-80 rounded-3xl overflow-hidden bg-slate-900 shadow-2xl"
          >
            {/* Rotating Light Beam Ring */}
            <div aria-hidden="true" className="profile-beam-ring" />

            {/* Profile Picture Centered Inside the 3px Border */}
            <img
              src={PROFILE_IMAGE}
              alt="Fullstack Software Engineer Profile"
              style={{
                position: 'absolute',
                top: '3px',
                left: '3px',
                width: 'calc(100% - 6px)',
                height: 'calc(100% - 6px)',
                objectFit: 'cover',
                objectPosition: 'center',
                zIndex: 10,
              }}
              className="rounded-[21px] bg-slate-950 block"
            />
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 2: ANIMATED 1 TO 79+ JOBS COUNTER
          ========================================================= */}
      <StatsCounter />

      {/* =========================================================
          SECTION 3: SERVICES (WEBSITES, MOBILE APPS & DIGITAL SERVICES)
          ========================================================= */}
      <section id="services" className="py-20 max-w-6xl mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-emerald-400 font-semibold text-sm uppercase tracking-wider">
            End-to-End Digital Execution
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">
            What I Can Build For Your Business
          </h2>
          <p className="text-slate-400 mt-3">
            Whether you need a brand-new website, a cross-platform mobile app, or custom digital infrastructure, I handle the entire build from start to finish.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {CORE_SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="rounded-2xl bg-slate-900 border border-slate-800 hover:border-emerald-500/50 transition overflow-hidden flex flex-col justify-between group"
              >
                <div>
                  <div className="h-48 overflow-hidden relative">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
                  </div>

                  <div className="p-6 space-y-3">
                    <div className="inline-flex p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-white">{service.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6">
                  <Link
                    to="/book"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-400 hover:text-emerald-300 transition"
                  >
                    Discuss Your Project <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* =========================================================
          SECTION 4: FEATURED WEBSITES & APPS SLIDER (5 PROJECTS)
          ========================================================= */}
      <ProjectSlider />

      {/* =========================================================
          SECTION 5: FULLSTACK & DISTRIBUTED ARCHITECTURE
          ========================================================= */}
      <section id="architecture" className="py-20 bg-slate-900/50 border-y border-slate-800">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-emerald-400 font-semibold text-sm uppercase tracking-wider">
              Enterprise-Grade Engineering
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">
              My Fullstack & Cloud Architecture
            </h2>
            <p className="text-slate-400 mt-3">
              Engineered for speed, fault-tolerance, and seamless user experiences from database to browser.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ARCHITECTURE_STACK.map((group) => {
              const Icon = group.icon;
              return (
                <div
                  key={group.category}
                  className="p-6 rounded-2xl bg-slate-950 border border-slate-800 hover:border-indigo-500/50 transition"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-white">{group.category}</h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {group.items.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1.5 text-sm bg-slate-900 text-slate-200 border border-slate-800 rounded-lg"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 6: PROJECT CONSULTATION CALL-TO-ACTION BANNER
          ========================================================= */}
      <section id="consultation-banner" className="py-16 max-w-6xl mx-auto px-4">
        <div className="rounded-3xl bg-gradient-to-r from-emerald-950 via-slate-900 to-indigo-950 border border-emerald-500/30 p-8 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-4 overflow-hidden rounded-2xl border border-slate-700/60 h-56">
            <img
              src="https://res.cloudinary.com/acy5cuqd/image/upload/f_auto,q_auto,w_1000/v1798475821/rd-smith.jpg"
              alt="Client Strategy Consultation Session"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-8 space-y-4">
            <span className="inline-block px-3 py-1 text-xs font-bold uppercase rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              Start Your Project Today
            </span>
            <h2 className="text-2xl md:text-4xl font-bold text-white">
              Ready to Build Your Website, Mobile App, or Digital Platform?
            </h2>
            <p className="text-slate-300 text-base leading-relaxed">
              Book a dedicated 1-on-1 discovery & consultation session so we can map out your project features, timeline, and budget before I start building:{' '}
              <span className="text-emerald-400 font-bold">₦10,000 (30+ mins)</span>,{' '}
              <span className="text-emerald-400 font-bold">₦20,000 (1 hour+)</span>, or{' '}
              <span className="text-emerald-400 font-bold">₦25,000 (1 hr 30 mins+)</span>.
            </p>

            <div className="pt-2">
              <Link
                to="/book"
                className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-extrabold px-8 py-4 rounded-2xl text-base transition shadow-xl shadow-emerald-500/20"
              >
                Book Project Consultation & Pay <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 7: AUTO-SCROLLING CLIENT TESTIMONIALS (5 REVIEWS)
          ========================================================= */}
      <TestimonialMarquee />

      {/* =========================================================
          SECTION 8: CONTACT FORM, SOCIALS, WHATSAPP & LAGOS MAP
          ========================================================= */}
      <section id="contact" className="py-20 bg-slate-900/70 border-t border-slate-800">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Backend Contact Form */}
          <div className="lg:col-span-6 bg-slate-950 p-8 rounded-3xl border border-slate-800">
            <h2 className="text-2xl md:text-3xl font-bold text-white">Send Me a Direct Message</h2>
            <p className="text-slate-400 text-sm mt-1 mb-6">
              Have a website, mobile app, or digital project in mind? Send a message directly to my inbox.
            </p>

            <form onSubmit={handleContactSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase mb-1.5">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="John Doe"
                  className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="john@company.com"
                  className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase mb-1.5">
                  Project Type / Subject
                </label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="Website Development / Mobile App / Digital Service"
                  className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase mb-1.5">
                  Message
                </label>
                <textarea
                  rows="4"
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell me about the website, app, or digital product you want me to build..."
                  className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              {status.error && (
                <p className="text-sm text-rose-400 bg-rose-500/10 border border-rose-500/30 p-3 rounded-xl">
                  {status.error}
                </p>
              )}

              {status.success && (
                <p className="text-sm text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 p-3 rounded-xl flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" /> {status.success}
                </p>
              )}

                <button
                type="submit"
                disabled={status.loading}
                className="w-full inline-flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 disabled:opacity-70 text-slate-950 font-bold py-3.5 rounded-xl transition"
              >
                {status.loading ? (
                  <>
                    Sending Message
                    <span className="loading-dots" aria-hidden="true">
                      <span />
                      <span />
                      <span />
                    </span>
                  </>
                ) : (
                  <>
                    Send Message <Send className="w-4 h-4" />
                  </>
                )}
              </button>

            </form>
          </div>

          {/* Right Column: WhatsApp, Phone, Social Icons & Lagos Map */}
          <div className="w-full lg:col-span-6 flex flex-col space-y-8">
            <div className="bg-slate-950 p-8 rounded-3xl border border-slate-800 space-y-6">
              <h3 className="text-2xl font-bold text-white">Direct Contact & Socials</h3>

              <div className="flex flex-wrap gap-3">
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold px-5 py-3 rounded-xl transition"
                >
                  <MessageCircle className="w-5 h-5" /> Chat on WhatsApp
                </a>

                <a
                  href={`tel:${PHONE_DISPLAY}`}
                  className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white border border-slate-700 font-semibold px-5 py-3 rounded-xl transition"
                >
                  <Phone className="w-4 h-4 text-emerald-400" /> {PHONE_DISPLAY}
                </a>
              </div>

              {/* LinkedIn, Facebook & Instagram Icons */}
              <div className="flex items-center gap-4 pt-2">
                <a
                  href={SOCIAL_LINKS.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-indigo-500 text-slate-300 hover:text-white transition"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
                  </svg>
                </a>

                <a
                  href={SOCIAL_LINKS.facebook}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  className="p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-indigo-500 text-slate-300 hover:text-white transition"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.04C6.5 2.04 2 6.53 2 12.06C2 17.06 5.66 21.21 10.44 21.96V14.96H7.9V12.06H10.44V9.85C10.44 7.34 11.93 5.96 14.22 5.96C15.31 5.96 16.45 6.15 16.45 6.15V8.62H15.19C13.95 8.62 13.56 9.39 13.56 10.18V12.06H16.34L15.89 14.96H13.56V21.96A10 10 0 0 0 22 12.06C22 6.53 17.5 2.04 12 2.04Z" />
                  </svg>
                </a>

                <a
                  href={SOCIAL_LINKS.instagram}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-indigo-500 text-slate-300 hover:text-white transition"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M7.8 2H16.2C19.4 2 22 4.6 22 7.8V16.2A5.8 5.8 0 0 1 16.2 22H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2M7.6 4A3.6 3.6 0 0 0 4 7.6V16.4C4 18.39 5.61 20 7.6 20H16.4A3.6 3.6 0 0 0 20 16.4V7.6C20 5.61 18.39 4 16.4 4H7.6M17.25 5.5A1.25 1.25 0 0 1 18.5 6.75A1.25 1.25 0 0 1 17.25 8A1.25 1.25 0 0 1 16 6.75A1.25 1.25 0 0 1 17.25 5.5M12 7A5 5 0 0 1 17 12A5 5 0 0 1 12 17A5 5 0 0 1 7 12A5 5 0 0 1 12 7M12 9A3 3 0 0 0 9 12A3 3 0 0 0 12 15A3 3 0 0 0 15 12A3 3 0 0 0 12 9Z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Responsive Embedded Google Map Pointing to Ikoyi, Lagos */}
            <div
              style={{ position: 'relative', width: '100%', height: '320px' }}
              className="rounded-3xl overflow-hidden border border-slate-800 shadow-xl bg-slate-900"
            >
              <iframe
                title="Ikoyi Lagos Nigeria Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31716.510681574902!2d3.412733315470348!3d6.4499994366383415!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103bf4c4c84b52bb%3A0x5faec50ebdf1a1ea!2sIkoyi!5e0!3m2!1sen!2sng!4v1798463219794!5m2!1sen!2sng"
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  border: 0,
                }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
