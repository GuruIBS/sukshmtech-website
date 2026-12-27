const capabilities = [
  {
    title: 'Business fit',
    items: ['Your user workflows', 'Existing tools and data', 'Accessibility needs', 'Operating constraints'],
    icon: '◇',
    why: 'Start with the requirements, not a predetermined stack.',
  },
  {
    title: 'Integration planning',
    items: ['CRM and ERP systems', 'Email and messaging', 'Spreadsheets and databases', 'APIs where available'],
    icon: '↔',
    why: 'Confirm access, compatibility and data ownership during discovery.',
  },
  {
    title: 'Security and maintainability',
    items: ['Defined access and roles', 'Reviewable changes', 'Testing based on risk', 'Documentation and handover'],
    icon: '⌑',
    why: 'Agree on the controls and evidence that fit the project.',
  },
];

export default function Technologies() {
  return (
    <section className="section relative overflow-hidden">
      <div className="container relative z-10">
        <div className="section-head reveal text-center">
          <span className="kicker">Engineering approach</span>
          <h1 className="text-3xl lg:text-5xl font-black text-ink mt-4 mb-6">
            Technology should fit the problem.
          </h1>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
            We recommend implementation choices after reviewing your users,
            integrations, security needs, budget and future maintenance.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mt-16">
          {capabilities.map((cat, i) => {
            return (
              <div
                key={i}
                className={`reveal p-10 rounded-3xl border border-slate-100 bg-white shadow-glow transition-all hover:border-brand-200/60`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="text-4xl mb-6">{cat.icon}</div>
                <h3 className="text-xl font-bold text-ink mb-4">{cat.title}</h3>
                <p className="text-sm text-slate-500 mb-6">{cat.why}</p>
                <ul className="space-y-2">
                  {cat.items.map((item, j) => (
                    <li key={j} className="flex items-center gap-3 text-sm text-slate-600">
                      <div className="w-2 h-2 rounded-full bg-brand-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
