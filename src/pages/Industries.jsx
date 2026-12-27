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
    text: 'Illustrative scope: inventory and billing workflows, based on the store’s requirements.',
    bg: 'bg-brand-50',
  },
  {
    icon: 'School',
    color: 'text-emerald-600',
    title: 'Education & EdTech',
    text: 'Illustrative scope: student portals, learning workflows and administration tools.',
    bg: 'bg-emerald-50',
  },
  {
    icon: 'Building2',
    color: 'text-cyan-600',
    title: 'Healthcare',
    text: 'Illustrative scope: appointment and record workflows. Privacy and regulatory requirements need project-specific review.',
    bg: 'bg-cyan-50',
  },
  {
    icon: 'Factory',
    color: 'text-violet-600',
    title: 'Manufacturing',
    text: 'Illustrative scope: production tracking, supply chain workflows and operational dashboards.',
    bg: 'bg-violet-50',
  },
  {
    icon: 'Droplet',
    color: 'text-rose-600',
    title: 'Logistics & Transport',
    text: 'Illustrative scope: fleet, delivery and route-planning workflows.',
    bg: 'bg-rose-50',
  },
  {
    icon: 'Layers',
    color: 'text-amber-600',
    title: 'Professional Services',
    text: 'Illustrative scope: client records, billing workflows and practice-management tools.',
    bg: 'bg-amber-50',
  },
];

export default function Industries() {
  return (
    <section className="section relative overflow-hidden">
      <div className="container relative z-10">
        <div className="section-head reveal text-center">
          <span className="kicker">Illustrative use cases</span>
          <h1 className="text-3xl lg:text-5xl font-black text-ink mt-4 mb-6">
            Possible workflows for different sectors.
          </h1>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
            These examples are starting points for discussion, not claims of
            completed projects or sector-specific certifications.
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
