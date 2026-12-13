import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const ICONS = {
  ArrowRight: '▶',
  Code2: '💻',
  Layers: '📐',
  Brain: '🧠',
  CheckCircle: '✅',
};

const caseStudies = [
  {
    title: 'Kiran Stores — Retail Billing & Inventory',
    icon: 'Code2',
    color: 'text-brand-600',
    problem: 'A neighborhood supermarket chain struggled with manual billing, stock mismatches, and zero sales insights.',
    solution: 'We built Sukshmsoft Retailer — a GST-ready billing and inventory system with real-time low-stock alerts and daily sales reports.',
    result: 'Checkout time cut by 50%. Inventory discrepancies dropped to near zero within 3 months.',
    tech: ['React', 'Node.js', 'PostgreSQL', 'Tailwind'],
    metric: '+50%',
    metricLabel: 'Faster checkout',
  },
  {
    title: 'Nova Traders — Custom B2B Portal',
    icon: 'Layers',
    color: 'text-emerald-600',
    problem: 'A wholesale distributor needed a customer portal for order placement, invoice history, and credit tracking.',
    solution: 'A custom web portal with role-based access, automated invoicing, and integration with their existing accounting software.',
    result: 'Order processing time reduced by 60%. 98% customer satisfaction on the new portal.',
    tech: ['React', 'Laravel', 'MySQL', 'Docker'],
    metric: '-60%',
    metricLabel: 'Order processing time',
  },
  {
    title: 'UrbanCart — AI Demand Forecasting',
    icon: 'Brain',
    color: 'text-violet-600',
    problem: 'A fast-growing e-commerce brand overstocked slow-moving items and ran out of bestsellers.',
    solution: 'An AI-driven forecasting engine that analyzes sales history and recommends reorder quantities per SKU.',
    result: 'Inventory carrying costs down 22%. Stockouts reduced by 40% in the first quarter.',
    tech: ['Python', 'React', 'PostgreSQL', 'Scikit-learn'],
    metric: '-22%',
    metricLabel: 'Inventory carrying cost',
  },
];

export default function CaseStudies() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="section bg-slate/50 relative overflow-hidden">
      <div className="container relative z-10">
        <div className="section-head reveal text-center">
          <span className="kicker light">Proof it works</span>
          <h2 className="text-3xl lg:text-5xl font-black text-ink mt-4 mb-6">
            Real problems. Real solutions. Real results.
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
            We don&apos;t show pretty screenshots. We show what happened after
            we shipped — faster checkout, lower costs, higher revenue.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mt-16">
          {caseStudies.map((cs, i) => {
            return (
              <article
                key={i}
                className={`reveal p-10 rounded-3xl border border-slate-100 bg-white transition-all duration-300 hover:shadow-energetic hover:border-brand-200/60`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-brand-50 flex items-center justify-center text-brand-500 mb-6 shadow-glow">
                  <span className="text-xl">{ICONS[cs.icon]}</span>
                </div>
                <h3 className="text-xl font-bold text-ink mb-4">{cs.title}</h3>
                <div className="space-y-5 mb-8">
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">The problem</p>
                    <p className="text-sm text-slate-600 leading-relaxed">{cs.problem}</p>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">What we built</p>
                    <p className="text-sm text-slate-600 leading-relaxed">{cs.solution}</p>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">The result</p>
                    <p className="text-sm text-slate-600 leading-relaxed font-medium">{cs.result}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <div className={`w-8 h-8 rounded-full ${cs.color}/10 flex items-center justify-center ${cs.color}`}>
                      <span className="text-xl">✅</span>
                    </div>
                    <div>
                      <div className="text-lg font-black text-ink">{cs.metric}</div>
                      <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">{cs.metricLabel}</div>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {cs.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wider text-slate-500 bg-slate-100"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 text-sm font-bold text-brand-600 hover:text-brand-700 transition-colors"
                >
                  Get similar results <span className="text-xl">▶</span>
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
