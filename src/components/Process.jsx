const ICONS = {
  Target: '🎯',
  Edit3: '✏️',
  Code: '💻',
  Rocket: '🚀',
  CheckCircle: '✅',
};

const steps = [
  {
    num: '01',
    icon: 'Target',
    title: 'Discover',
    text: 'Align on the problem, users, goals and constraints before agreeing on a scope.',
  },
  {
    num: '02',
    icon: 'Edit3',
    title: 'Design',
    text: 'Map the experience and agree on the design and approval points before implementation.',
  },
  {
    num: '03',
    icon: 'Code',
    title: 'Build',
    text: 'Agree on milestones and reviewable increments that fit the project.',
  },
  {
    num: '04',
    icon: 'Rocket',
    title: 'Launch & Support',
    text: 'Define launch, handover, ownership and ongoing support terms in the project agreement.',
  },
];

export default function Process() {
  return (
    <section id="process" className="section relative overflow-hidden">
      <div className="container relative z-10">
        <div className="section-head reveal text-center">
          <span className="kicker">A clear sequence</span>
          <h1 className="text-3xl lg:text-5xl font-black text-ink mt-4 mb-6">
            A process built around you — not us.
          </h1>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Review points, deliverables and next steps are agreed as part of the
            project plan, so both sides can track progress.
          </p>
        </div>

        <ol className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          {steps.map((step) => {
            return (
              <li
                key={step.num}
                className={`reveal p-10 rounded-3xl border border-slate-100 bg-white transition-all duration-300 hover:shadow-energetic hover:border-brand-200/60 hover:-translate-y-3 group`}
                style={{ transitionDelay: `${steps.indexOf(step) * 100}ms` }}
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-violet-50 flex items-center justify-center text-violet-700 group-hover:bg-violet-600 group-hover:text-white transition-colors">
                    <span className="text-2xl">{ICONS[step.icon]}</span>
                  </div>
                  <span className="text-xl">{ICONS[step.icon]}</span>
                </div>
                <h4 className="text-lg font-bold text-ink mb-4">{step.title}</h4>
                <p className="text-sm text-slate-600 leading-relaxed">{step.text}</p>
                <div className="mt-6 flex items-center gap-2 text-xs font-bold text-violet-700">
                  <span className="text-xl">✅</span>
                  <span>Done right</span>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
