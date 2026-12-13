import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const ICONS = {
  ArrowRight: '▶',
  Factory: '🏭',
  School: '🏫',
  Building2: '🏢',
  ShoppingCart: '🛒',
  Droplet: '💧',
  Layers: '📐',
};

const industries = [
  {
    icon: 'ShoppingCart',
    color: 'text-brand-600',
    title: 'Retail & E-commerce',
    text: 'POS, inventory, and billing systems that keep stores running — online and offline. Sukshmsoft Retailer included.',
    bg: 'bg-brand-50',
  },
  {
    icon: 'School',
    color: 'text-emerald-600',
    title: 'Education & EdTech',
    text: 'Student portals, learning management systems, and admin dashboards built for institutions.',
    bg: 'bg-emerald-50',
  },
  {
    icon: 'Building2',
    color: 'text-cyan-600',
    title: 'Healthcare',
    text: 'Patient management, appointment scheduling, and secure records — compliance built in.',
    bg: 'bg-cyan-50',
  },
  {
    icon: 'Factory',
    color: 'text-violet-600',
    title: 'Manufacturing',
    text: 'Production tracking, supply chain tools, and shop-floor dashboards built for the factory floor.',
    bg: 'bg-violet-50',
  },
  {
    icon: 'Droplet',
    color: 'text-rose-600',
    title: 'Logistics & Transport',
    text: 'Fleet tracking, delivery management, and route optimization for moving goods efficiently.',
    bg: 'bg-rose-50',
  },
  {
    icon: 'Layers',
    color: 'text-amber-600',
    title: 'Professional Services',
    text: 'CRM, billing portals, and practice management for consultants, agencies, and firms.',
    bg: 'bg-amber-50',
  },
];

export default function Industries() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="section relative overflow-hidden">
      <div className="container relative z-10">
        <div className="section-head reveal text-center">
          <span className="kicker">Every industry, one solution</span>
          <h2 className="text-3xl lg:text-5xl font-black text-ink mt-4 mb-6">
            Your industry. Our expertise.
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
            We don&apos;t do generic. Every solution is shaped around how your
            sector actually works — retail, healthcare, manufacturing, education,
            logistics, or professional services.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mt-16">
          {industries.map((ind, i) => {
            return (
              <article
                key={i}
                className={`reveal p-10 rounded-3xl border border-slate-100 bg-white transition-all duration-300 hover:shadow-energetic hover:border-brand-200/60 hover:-translate-y-3`}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className={`w-14 h-14 rounded-2xl ${ind.bg} ${ind.color} flex items-center justify-center mb-6 shadow-glow`}>
                  <span className="text-2xl">{ICONS[ind.icon]}</span>
                </div>
                <h3 className="text-xl font-bold text-ink mb-4">{ind.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-8">
                  {ind.text}
                </p>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 text-sm font-bold text-brand-600 hover:text-brand-700 transition-colors"
                >
                  Discuss solution <span className="text-xl">▶</span>
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
