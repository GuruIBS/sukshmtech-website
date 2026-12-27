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
    title: 'Demonstration: Retail Billing & Inventory',
    icon: 'Code2',
    color: 'text-brand-600',
    problem: 'Illustrative scenario: a retailer wants to connect billing and stock updates.',
    solution: 'A sample flow shows how a billing event could update inventory and surface a low-stock notice.',
    result: 'Illustrative workflow only. No client engagement or measured result is represented.',
    capabilities: ['Billing flow', 'Inventory updates', 'Low-stock review'],
    metric: 'Demo',
    metricLabel: 'Not a client result',
  },
  {
    title: 'Demonstration: Custom B2B Portal',
    icon: 'Layers',
    color: 'text-emerald-600',
    problem: 'Illustrative scenario: a distributor wants customers to review order and invoice status.',
    solution: 'A sample portal flow presents order history and routes account actions through defined access rules.',
    result: 'Illustrative workflow only. No client engagement or measured result is represented.',
    capabilities: ['Customer portal', 'Access rules', 'Order history'],
    metric: 'Demo',
    metricLabel: 'Not a client result',
  },
  {
    title: 'Demonstration: AI Demand Forecasting',
    icon: 'Brain',
    color: 'text-violet-600',
    problem: 'Illustrative scenario: a retailer wants to review historical sales before restocking.',
    solution: 'A sample analysis highlights suggested stock levels for a person to review.',
    result: 'Illustrative workflow only. No client engagement or measured result is represented.',
    capabilities: ['Sales history', 'Stock suggestions', 'Human review'],
    metric: 'Demo',
    metricLabel: 'Not a client result',
  },
];

export default function CaseStudies() {
  return (
    <section className="section bg-slate/50 relative overflow-hidden">
      <div className="container relative z-10">
        <div className="section-head reveal text-center">
          <span className="kicker light">Illustrative scenarios</span>
          <h1 className="text-3xl lg:text-5xl font-black text-ink mt-4 mb-6">
            Examples to discuss—not client case studies.
          </h1>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
            These sample workflows explain possible approaches. They do not represent
            completed client work or measured business outcomes.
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
                <div className="w-12 h-12 rounded-xl bg-violet-50 flex items-center justify-center text-violet-700 mb-6">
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
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Demo scope</p>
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
                    {cs.capabilities.map((t) => (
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
                  Discuss a similar workflow <span className="text-xl">▶</span>
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
