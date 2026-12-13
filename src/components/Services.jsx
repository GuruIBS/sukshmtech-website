import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const ICONS = {
  Code2: '💻',
  Layers: '📐',
  Sparkles: '✨',
  Package: '📦',
  Brain: '🧠',
  ArrowRight: '▶',
  ShieldCheck: '🛡️',
  CheckCircle: '✅',
};

const services = [
  {
    id: 'web',
    icon: 'Code2',
    title: 'Websites That Actually Convert',
    tagline: 'Not just a brochure — a revenue engine.',
    description:
      "Most websites look pretty and do nothing. Ours are built to sell. Mobile-first, SEO-native, lightning-fast, and designed around your customer journey — not your ego.",
    features: ['Conversion-optimized UX', 'SEO-built-in from day one', 'Sub-2 second load times', 'CMS you can actually use'],
    badge: 'Most popular',
  },
  {
    id: 'custom',
    icon: 'Layers',
    title: 'Custom Business Software',
    tagline: 'Software that fits your business — not the other way around.',
    description:
      'Off-the-shelf tools force you to change how you work. We build CRM, billing, inventory, portals, and internal tools shaped around your actual workflow. Your team will wonder how they ever lived without it.',
    features: ['Custom CRM & ERP', 'Billing & invoicing systems', 'Customer portals', 'Internal dashboards & analytics'],
    badge: 'Custom built',
  },
  {
    id: 'ai',
    icon: 'Brain',
    title: 'AI That Works While You Sleep',
    tagline: 'Intelligence that drives real ROI — not hype.',
    description:
      'Chatbots that close deals. Forecasting that prevents stockouts. Document automation that saves 20 hours a week. We embed AI where it makes money, not where it looks good in a demo.',
    features: ['AI chatbots & assistants', 'Demand forecasting', 'Document automation', 'Predictive analytics'],
    badge: 'AI-first',
  },
  {
    id: 'product',
    icon: 'Package',
    title: 'Product Engineering',
    tagline: 'From napkin sketch to paying customers.',
    description:
      "Full-cycle product development: strategy, design, engineering, cloud deployment, and support. We don't hand you code and disappear. We stay until your product is earning.",
    features: ['Product strategy & roadmap', 'UI/UX design', 'Cloud deployment', 'Long-term growth support'],
    badge: 'Full-cycle',
  },
];

const guarantees = [
  {
    icon: 'ShieldCheck',
    title: 'No outsourcing. Ever.',
    text: 'Every line of code is written by our in-house team. No freelancers, no subcontractors, no surprises.',
  },
  {
    icon: 'CheckCircle',
    title: 'Fixed scope, fixed price',
    text: 'We agree on what you&apos;re getting and what it costs before we start. No hidden fees, no scope creep.',
  },
  {
    icon: 'ArrowRight',
    title: 'Ownership from day one',
    text: 'You own everything — code, design, IP. We build it, you keep it. Forever.',
  },
];

export default function Services() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <section id="services" className="section relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute inset-0 [mask-image:radial-gradient(60%_60%_at_50%_40%,_white,_black)] pointer-events-none" />

      <div className="container relative z-10">
        <div className="section-head reveal text-center">
          <span className="kicker">One partner. Everything.</span>
          <h2 className="text-3xl lg:text-5xl font-black text-ink mt-4 mb-6">
            You don&apos;t need five vendors. You need us.
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Most businesses juggle a web agency, a software shop, an AI consultant,
            and a freelancer. We replace all of them. One team, one point of contact,
            one outcome: your business grows.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          {services.map((s) => {
            return (
              <article
                key={s.id}
                className={`reveal p-10 lg:p-12 rounded-3xl border border-slate-100 bg-white transition-all duration-300 hover:shadow-energetic hover:border-brand-200/60 hover:-translate-y-3 group`}
                style={{ transitionDelay: `${services.indexOf(s) * 80}ms` }}
              >
                <div className="flex justify-between items-start mb-8">
                  <div className="w-14 h-14 rounded-2xl bg-brand-50 flex items-center justify-center text-brand-500 group-hover:bg-brand-500 group-hover:text-white transition-colors shadow-glow">
                    <span className="text-3xl">{ICONS[s.icon]}</span>
                  </div>
                  <span className={`text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full ${s.badge === 'Most popular' ? 'bg-brand-100 text-brand-600 border border-brand-200' : 'bg-slate-100 text-slate-500 border border-slate-200'}`}>
                    {s.badge}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-ink mb-4 group-hover:text-brand-600 transition-colors">
                  {s.title}
                </h3>
                <p className="text-slate-600 mb-6 leading-relaxed text-sm">
                  {s.tagline}
                </p>
                <p className="text-slate-700 mb-8 text-sm leading-relaxed">
                  {s.description}
                </p>
                <ul className="space-y-3 mb-8">
                  {s.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-sm text-slate-600">
                      <div className="w-5 h-5 rounded-full bg-brand-500/10 flex items-center justify-center">
                        <span className="text-xs">✅</span>
                      </div>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 text-sm font-bold text-brand-600 hover:text-brand-700 transition-colors"
                >
                  Get this built <span className="text-xl">▶</span>
                </Link>
              </article>
            );
          })}
        </div>

        {/* Guarantees */}
        <div className="mt-24 grid md:grid-cols-3 gap-6">
          {guarantees.map((g, i) => {
            return (
              <div
                key={i}
                className={`reveal p-8 rounded-2xl border border-slate-100 bg-white shadow-soft`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-brand-50 flex items-center justify-center text-brand-500 mb-6">
                  <span className="text-xl">{ICONS[g.icon]}</span>
                </div>
                <h4 className="text-lg font-bold text-ink mb-3">{g.title}</h4>
                <p className="text-sm text-slate-600 leading-relaxed">{g.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
