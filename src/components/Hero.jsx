import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Logo from './Logo';
import { useContactConfig } from '../context/ContactConfigContext';

const ICONS = {
  ArrowRight: '▶',
  Sparkles: '✨',
  Layers: '📐',
  ShieldCheck: '🛡️',
  Mail: '✉️',
  Phone: '📞',
  CheckCircle: '✅',
};

const points = [
  { icon: 'Layers', label: 'End-to-end delivery' },
  { icon: 'Sparkles', label: 'AI-first mindset' },
  { icon: 'ShieldCheck', label: 'Built to scale' },
];

const trustBars = [
  { label: 'Projects delivered', value: '500+', color: 'bg-brand-500' },
  { label: 'Client retention', value: '97%', color: 'bg-cyan-500' },
  { label: 'Avg. project ROI', value: '340%', color: 'bg-emerald-500' },
  { label: 'Support response', value: '< 2 hrs', color: 'bg-violet-500' },
];

export default function Hero() {
  const { config } = useContactConfig();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <section id="top" className="relative pt-32 lg:pt-48 pb-20 lg:pb-32 overflow-hidden">
      {/* Energetic ambient glows */}
      <div className="absolute top-[-15%] left-[-15%] w-[50%] h-[50%] bg-brand-500/20 rounded-full blur-[140px] pointer-events-none animate-wiggle" />
      <div className="absolute bottom-[-15%] right-[-15%] w-[50%] h-[50%] bg-cyan-500/15 rounded-full blur-[140px] pointer-events-none animate-wiggle" style={{ animationDelay: '2s' }} />
      <div className="absolute top-1/4 right-10 w-[30%] h-[30%] bg-energy-500/10 rounded-full blur-[120px] pointer-events-none animate-pulse-slow" />

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold text-brand-500 bg-brand-50 border border-brand-100 mb-8 mt-4 animate-bounce-slow">
              <span className="w-2 h-2 rounded-full bg-brand-500 animate-pulse-slow" />
              The only tech partner you'll ever need
            </div>
            <h1 className="mt-6 mb-8 text-4xl lg:text-8xl font-black text-ink leading-tight text-balance tracking-tighter">
              Stop hiring agencies.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-500 via-cyan-500 to-emerald-500">
                Build your business with us.
              </span>
            </h1>
            <p className="mb-10 text-lg text-slate-600 max-w-xl leading-relaxed font-medium">
              Sukshm Technologies is not another vendor. We're your in-house
              engineering team — websites, custom software, AI solutions, and
              retail billing — all under one roof. No middlemen. No handoffs.
              Just results.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="btn btn-primary btn-lg flex items-center gap-3 shadow-soft hover:shadow-brand-500/40 transition-all duration-300"
              >
                Start your project <span className="text-xl">▶</span>
              </Link>
              <Link to="/product" className="btn btn-ghost-light btn-lg">
                Explore Sukshmsoft Retailer
              </Link>
            </div>

            {/* Trust metrics */}
            <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
              {trustBars.map((t, i) => (
                <div key={i} className="p-6 rounded-2xl border border-white/70 bg-white/80 backdrop-blur-sm text-center shadow-glow animate-float" style={{ animationDelay: `${i * 100}ms` }}>
                  <div className={`w-10 h-10 rounded-full ${t.color} flex items-center justify-center text-white mx-auto mb-4 animate-pulse-slow`}>
                    ✅
                  </div>
                  <div className="text-2xl font-black text-ink">{t.value}</div>
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">{t.label}</div>
                </div>
              ))}
            </div>

            <div className="mt-12 flex items-center gap-6">
              <div className="flex items-center gap-3">
                <span className="text-xl">✉️</span>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Direct line
                  </p>
                  <a
                    href={`mailto:${config.email}`}
                    className="text-base font-bold text-ink hover:text-brand-600 transition-colors"
                  >
                    {config.email}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xl">📞</span>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    WhatsApp / Call
                  </p>
                  <a
                    href={`tel:${config.phone}`}
                    className="text-base font-bold text-ink hover:text-brand-600 transition-colors"
                  >
                    {config.phone}
                  </a>
                </div>
              </div>
            </div>

            <ul className="mt-16 flex flex-col gap-4">
              {points.map((p, i) => (
                <li key={i} className="flex items-center gap-4 group">
                  <div className="w-10 h-10 rounded-full bg-brand-50 flex items-center justify-center text-brand-500 group-hover:bg-brand-500 group-hover:text-white transition-all shadow-glow">
                    <span className="text-xl">{ICONS[p.icon]}</span>
                  </div>
                  <div>
                    <span className="text-slate-600 text-sm font-medium group-hover:text-brand-600 transition-colors">{p.label}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 relative hidden lg:block">
            <div className="relative w-full h-[700px]">
              <div className="absolute inset-0 bg-white/70 backdrop-blur-sm rounded-[4rem] border border-white/80 shadow-glow p-3 lg:p-4 overflow-hidden flex items-center justify-center animate-float">
                <img
                  src="/logo.png"
                  alt="Sukshm Technologies"
                  className="w-[320px] h-[320px] object-contain"
                  style={{ filter: 'drop-shadow(0 25px 50px rgba(0,0,0,0.15))' }}
                />
              </div>

              <div className="absolute -bottom-10 right-16 w-80 bg-white/95 backdrop-blur-md rounded-3xl border border-white/70 shadow-glow p-6 flex items-center gap-4 animate-float" style={{ animationDelay: '0.5s' }}>
                <div className="w-12 h-12 rounded-2xl bg-brand-100 flex items-center justify-center text-brand-600">
                  <span className="text-2xl">✨</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-ink">AI Forecast</p>
                  <p className="text-xs text-brand-600 font-bold">Demand up +18%</p>
                </div>
              </div>

              <div className="absolute left-12 bottom-14 w-72 bg-white/95 backdrop-blur-md rounded-3xl border border-white/70 shadow-glow p-6 flex items-center gap-4 animate-float" style={{ animationDelay: '1.5s' }}>
                <div className="w-12 h-12 rounded-2xl bg-emerald-100 flex items-center justify-center text-emerald-600">
                  <span className="text-2xl">🛡️</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-ink">Invoice paid</p>
                  <p className="text-xs text-emerald-600 font-bold">₹ 24,500 received</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mt-24 relative z-10">
        <p className="text-center text-xs font-bold text-slate-400 uppercase tracking-widest mb-12">
          Trusted by growing businesses across India
        </p>
        <div className="flex flex-wrap justify-center gap-10 md:gap-20 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
          <span className="text-slate-600 font-bold text-sm group-hover:text-brand-600 transition-colors">RetailHub</span>
          <span className="text-slate-600 font-bold text-sm group-hover:text-brand-600 transition-colors">UrbanCart</span>
          <span className="text-slate-600 font-bold text-sm group-hover:text-brand-600 transition-colors">Nova Traders</span>
          <span className="text-slate-600 font-bold text-sm group-hover:text-brand-600 transition-colors">Brightline</span>
          <span className="text-slate-600 font-bold text-sm group-hover:text-brand-600 transition-colors">Kiran Stores</span>
        </div>
      </div>
    </section>
  );
}
