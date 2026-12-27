const ICONS = {
  ShieldCheck: '🛡️',
  Zap: '⚡',
  Users: '👥',
  ArrowRight: '▶',
  Rocket: '🚀',
  Brain: '🧠',
  Clock: '🕐',
};

const values = [
  {
    icon: 'ShieldCheck',
    title: 'Start with the workflow',
    text: 'Understand the people, process and constraints before shaping a solution.',
  },
  {
    icon: 'Zap',
    title: 'Make progress reviewable',
    text: 'Define milestones and acceptance criteria that make progress easier to assess.',
  },
  {
    icon: 'Users',
    title: 'Keep people in control',
    text: 'Set appropriate limits and human review points for AI-enabled workflows.',
  },
  {
    icon: 'Rocket',
    title: 'Plan for handover',
    text: 'Agree on ownership, documentation, data and support terms in writing.',
  },
];

const principles = [
  { label: 'Scope', value: 'Agreed before build' },
  { label: 'Security', value: 'Considered throughout' },
  { label: 'AI actions', value: 'Human review by design' },
  { label: 'Ownership', value: 'Defined in writing' },
];

export default function About() {
  return (
    <section id="about" className="section relative overflow-hidden">
      <div className="container relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-7">
            <div className="section-head left reveal">
              <span className="kicker">About Sukshmsoft Technologies</span>
              <h1 className="text-3xl lg:text-5xl font-black text-ink">
                Technology that works for your business
              </h1>
              <p className="text-lg text-slate-600 leading-relaxed mt-6">
                Sukshmsoft Technologies works on custom software, websites and
                AI-enabled workflows. Each engagement starts by understanding
                the business need and agreeing on a suitable scope.
              </p>
              <div className="mt-12 space-y-6">
                {values.map((v, i) => (
                  <div key={i} className="reveal p-6 rounded-2xl border border-slate-100 bg-white shadow-soft hover:shadow-energetic transition-all" style={{ transitionDelay: `${i * 100}ms` }}>
                    <div className="flex items-start gap-4">
                      <span className="flex-shrink-0 w-8 h-8 rounded-full bg-violet-50 flex items-center justify-center text-violet-700 font-bold text-sm">
                        {ICONS[v.icon]}
                      </span>
                      <div>
                        <h4 className="font-bold text-ink mb-2">{v.title}</h4>
                        <p className="text-sm text-slate-600">{v.text}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="grid grid-cols-2 gap-4 mt-12">
              {principles.map((item) => (
                <div key={item.label} className="reveal rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">{item.label}</p>
                  <div className="mt-3 text-lg font-bold text-ink">{item.value}</div>
                </div>
              ))}
            </div>

            <div className="mt-20 reveal p-12 lg:p-16 rounded-[3rem] bg-gradient-to-r from-brand-600 to-brand-900 text-white relative overflow-hidden">
              <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
                <div className="max-w-2xl">
                  <h3 className="text-2xl font-black mb-4">Ready to grow your business?</h3>
                  <p className="text-brand-100 text-sm mb-6">
                    Let&apos;s build your website, software, or AI agent together.
                  </p>
                </div>
                <a
                  href="/contact"
                  className="btn btn-primary btn-lg flex items-center gap-3 shadow-soft hover:shadow-brand-500/40 transition-all"
                >
                  Start your project <span className="text-xl">▶</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
