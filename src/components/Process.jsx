import { useEffect, useState } from 'react';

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
    text: 'We listen. We ask the hard questions. We understand your goals, users, and constraints before writing a single line.',
  },
  {
    num: '02',
    icon: 'Edit3',
    title: 'Design',
    text: 'We map the experience and craft a clear interface — then get your sign-off before we build.',
  },
  {
    num: '03',
    icon: 'Code',
    title: 'Build',
    text: 'We develop in tight iterations. You see working software early — not a slide deck months later.',
  },
  {
    num: '04',
    icon: 'Rocket',
    title: 'Launch & Support',
    text: 'We deploy, monitor, and keep improving. You own the code. We keep it earning.',
  },
];

export default function Process() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <section id="process" className="section relative overflow-hidden">
      <div className="container relative z-10">
        <div className="section-head reveal text-center">
          <span className="kicker">No surprises. Just shipping.</span>
          <h2 className="text-3xl lg:text-5xl font-black text-ink mt-4 mb-6">
            A process built around you — not us.
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
            From first conversation to long-term support, you always know what&apos;s
            happening and what comes next. No black boxes. No missed deadlines.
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
                  <div className="w-12 h-12 rounded-2xl bg-brand-50 flex items-center justify-center text-brand-500 group-hover:bg-brand-500 group-hover:text-white transition-colors shadow-glow">
                    <span className="text-2xl">{ICONS[step.icon]}</span>
                  </div>
                  <span className="text-xl">{ICONS[step.icon]}</span>
                </div>
                <h4 className="text-lg font-bold text-ink mb-4">{step.title}</h4>
                <p className="text-sm text-slate-600 leading-relaxed">{step.text}</p>
                <div className="mt-6 flex items-center gap-2 text-xs font-bold text-brand-500">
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
