import { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import Navbar from '../components/Navbar';
import WaveformBackground from '../components/WaveformBackground';

const features = [
  {
    title: 'Real-Time Monitoring',
    desc: 'Live fetal heart-rate waveform from Doppler & piezo sensors, streamed to your dashboard in real time.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
  },
  {
    title: 'AI Risk Detection',
    desc: 'Automated reports that surface risk indicators and recommendations, powered by pattern analysis.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a10 10 0 1 0 10 10H12V2z" />
        <path d="M12 2a10 10 0 0 1 10 10" />
      </svg>
    ),
  },
  {
    title: 'Patient Management',
    desc: 'Add, edit and track patient profiles with gestational age, notes and complete history.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <line x1="23" y1="11" x2="17" y2="11" /><line x1="20" y1="8" x2="20" y2="14" />
      </svg>
    ),
  },
];

const fade = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export default function Landing() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!heroRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.hero-line', {
        y: 60,
        opacity: 0,
        stagger: 0.15,
        duration: 1,
        ease: 'power3.out',
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <div className="grain min-h-screen relative">
      <WaveformBackground variant="hero" />
      <Navbar />

      {/* Hero */}
      <section ref={heroRef} className="relative z-10 pt-32 pb-20 px-6 max-w-5xl mx-auto text-center">
        <div className="hero-line mb-3">
          <span className="inline-block glass rounded-full px-4 py-1 text-xs font-medium text-ash-600 tracking-wide uppercase">
            Fetal Health Intelligence
          </span>
        </div>
        <h1 className="hero-line brand-title text-5xl sm:text-7xl text-ash-900 leading-[1.05] mb-6">
          Monitor. Detect.
          <br />
          <span className="gradient-text">Protect Life.</span>
        </h1>
        <p className="hero-line text-lg sm:text-xl text-ash-500 max-w-2xl mx-auto mb-10 leading-relaxed">
          Real-time fetal heart-rate monitoring with AI-powered risk analysis.
          Built for clinicians who demand precision.
        </p>
        <div className="hero-line flex items-center justify-center gap-4">
          <Link to="/login" className="btn-primary px-6 py-2.5 rounded-xl text-sm font-semibold no-underline">
            Get Started
          </Link>
          <Link to="/docs" className="btn-glass px-6 py-2.5 rounded-xl text-sm font-semibold text-ash-700 no-underline">
            Documentation &#8250;
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="relative z-10 px-6 pb-24 max-w-5xl mx-auto">
        <div className="grid sm:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              custom={i}
              variants={fade}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-40px' }}
              className="glass rounded-2xl p-6 hover:shadow-lg transition-shadow"
            >
              <div className="w-11 h-11 rounded-xl bg-vanilla-200/50 flex items-center justify-center text-ash-700 mb-4">
                {f.icon}
              </div>
              <h3 className="font-display text-base font-semibold text-ash-800 mb-2">{f.title}</h3>
              <p className="text-sm text-ash-500 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-ash-100 py-8 text-center">
        <p className="text-xs text-ash-400">
          &copy; {new Date().getFullYear()} Fetalynx &mdash; Precision Fetal Monitoring
        </p>
      </footer>
    </div>
  );
}
