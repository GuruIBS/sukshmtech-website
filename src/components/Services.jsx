import WhatsAppLink from './WhatsAppLink';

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
    title: 'Websites and Digital Products',
    tagline: 'Clear customer journeys and useful digital experiences.',
    description:
      'We design and build responsive websites around your audience, content and business goals.',
    features: ['Responsive interface', 'Search-friendly structure', 'Performance goals agreed per project', 'Content management when in scope'],
    badge: 'Web',
  },
  {
    id: 'custom',
    icon: 'Layers',
    title: 'Custom Business Software',
    tagline: 'Software planned around your business requirements.',
    description:
      'Plan and build CRM, billing, inventory, portals and internal tools around the workflows you identify.',
    features: ['Custom CRM & ERP', 'Billing & invoicing systems', 'Customer portals', 'Internal dashboards & analytics'],
    badge: 'Custom built',
  },
  {
    id: 'ai',
    icon: 'Brain',
    title: 'AI Workflow Automation',
    tagline: 'Automate suitable repetitive work with clear review points.',
    description:
      'Explore where AI may help with document handling, forecasting or support. Define human review, limits and success measures before relying on results.',
    features: ['AI chatbots & assistants', 'Demand forecasting', 'Document automation', 'Predictive analytics'],
    badge: 'AI-first',
  },
  {
    id: 'product',
    icon: 'Package',
    title: 'Product Engineering',
    tagline: 'From an early idea to a working product.',
    description:
      'Scope discovery, design, engineering, deployment and ongoing support to fit the product and team.',
    features: ['Product strategy & roadmap', 'UI/UX design', 'Cloud deployment', 'Long-term growth support'],
    badge: 'Full-cycle',
  },
];

const workingPrinciples = [
  {
    icon: 'ShieldCheck',
    title: 'Scope before build',
    text: 'Review the proposed scope, assumptions, milestones and acceptance criteria before work starts.',
  },
  {
    icon: 'CheckCircle',
    title: 'Ownership in writing',
    text: 'Document code, design, data and third-party license terms in the project agreement.',
  },
  {
    icon: 'ArrowRight',
    title: 'Human review points',
    text: 'Identify decisions and actions that should remain under your team’s control.',
  },
];

export default function Services() {
  return (
    <section id="services" className="section relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute inset-0 [mask-image:radial-gradient(60%_60%_at_50%_40%,_white,_black)] pointer-events-none" />

      <div className="container relative z-10">
        <div className="section-head reveal text-center">
          <span className="kicker">Services</span>
          <h1 className="text-3xl lg:text-5xl font-black text-ink mt-4 mb-6">
            Start with the problem you want to solve.
          </h1>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Bring software, web and AI requirements into one conversation. We’ll help
            define the right scope before recommending a build.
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
                  <div className="w-14 h-14 rounded-2xl bg-violet-50 flex items-center justify-center text-violet-700 group-hover:bg-violet-600 group-hover:text-white transition-colors">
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
                <WhatsAppLink
                  context={`service: ${s.title}`}
                  message={`Hi, I would like to discuss ${s.title.toLowerCase()} with Sukshmsoft Technologies.`}
                  className="text-sm font-bold text-brand-600 transition-colors hover:text-brand-700"
                >
                  Discuss this service
                </WhatsAppLink>
              </article>
            );
          })}
        </div>

        {/* Guarantees */}
        <div className="mt-24 grid md:grid-cols-3 gap-6">
          {workingPrinciples.map((g, i) => {
            return (
              <div
                key={i}
                className={`reveal p-8 rounded-2xl border border-slate-100 bg-white shadow-soft`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-violet-50 flex items-center justify-center text-violet-700 mb-6">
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
