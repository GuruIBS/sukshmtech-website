import { useEffect, useState } from 'react';

const categories = [
  {
    title: 'Frontend',
    items: ['React 18', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Vite', 'Framer Motion'],
    icon: '💻',
    why: 'Fast, accessible, and built to convert.',
  },
  {
    title: 'Backend',
    items: ['Node.js', 'Python (FastAPI / Django)', 'Laravel (PHP)', 'Go', 'PostgreSQL', 'MongoDB', 'Redis'],
    icon: '⚙️',
    why: 'Rock-solid APIs that scale with you.',
  },
  {
    title: 'AI & Data',
    items: ['LLM integration', 'RAG pipelines', 'Scikit-learn', 'Pandas', 'Prompt engineering', 'Vector DBs'],
    icon: '🧠',
    why: 'Intelligence that drives real ROI — not hype.',
  },
  {
    title: 'DevOps & Cloud',
    items: ['AWS', 'Vercel', 'Netlify', 'Docker', 'GitHub Actions', 'CI/CD', 'Linux'],
    icon: '☁️',
    why: 'Deploy once. Scale forever.',
  },
  {
    title: 'Mobile',
    items: ['React Native', 'Flutter', 'Swift (iOS)', 'Kotlin (Android)', 'Progressive Web Apps'],
    icon: '📱',
    why: 'Your business in every pocket.',
  },
];

export default function Technologies() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="section relative overflow-hidden">
      <div className="container relative z-10">
        <div className="section-head reveal text-center">
          <span className="kicker">Modern stack, proven in production</span>
          <h2 className="text-3xl lg:text-5xl font-black text-ink mt-4 mb-6">
            We pick tools that ship. Not tools that trend.
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
            No experimental frameworks. No vendor lock-in. Just production-proven
            technology that your team can actually maintain.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mt-16">
          {categories.map((cat, i) => {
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
