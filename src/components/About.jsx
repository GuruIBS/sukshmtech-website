import { useEffect, useState } from 'react';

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
    title: 'Built in-house',
    text: 'Every line of code is crafted by our dedicated team — reliable, consistent, and accountable.',
  },
  {
    icon: 'Zap',
    title: 'Fast delivery',
    text: 'We ship working software in focused iterations, so you see results early.',
  },
  {
    icon: 'Users',
    title: 'Your team, extended',
    text: 'We become your technology partner — websites, software, and AI — all under one roof.',
  },
  {
    icon: 'Rocket',
    title: 'Built to scale',
    text: 'Solutions that grow with your business — from first customer to thousandth order.',
  },
  {
    icon: 'Brain',
    title: 'AI agents',
    text: 'WhatsApp agent for customer queries, calling agent for appointments, and business automation tools that handle repetitive tasks while you focus on growth.',
  },
  {
    icon: 'Clock',
    title: 'Always available',
    text: 'Support and monitoring around the clock, so your business never misses a beat.',
  },
];

const stats = [
  { label: 'Projects delivered', value: '500+', suffix: '' },
  { label: 'Client retention', value: '97%', suffix: '' },
  { label: 'Avg. project ROI', value: '340%', suffix: '' },
  { label: 'Support response', value: '< 2 hrs', suffix: '' },
];

const benefits = [
  {
    title: 'One partner, everything',
    text: 'Websites, custom software, AI agents, and retail billing — all built by the same team that understands your business.',
  },
  {
    title: 'You own the code',
    text: 'Full ownership from day one. Code, design, and intellectual property are yours — forever, no lock-in.',
  },
  {
    title: 'Transparent pricing',
    text: 'Clear scope and fixed pricing agreed before we start. No hidden fees, no surprises.',
  },
  {
    title: 'Launch in weeks, not months',
    text: 'Focused iterations mean you go live fast and start earning sooner.',
  },
  {
    title: 'AI that works for you',
    text: 'Smart agents automate customer support, inventory forecasting, and document processing — while you focus on growth.',
  },
  {
    title: 'Support that cares',
    text: 'Dedicated team ready to help, monitor, and improve your product long after launch.',
  },
];

export default function About() {
  const [visible, setVisible] = useState(false);
  const [counts, setCounts] = useState(stats.map(() => 0));

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!visible) return;
    const intervals = stats.map((_, i) => {
      const target = parseInt(stats[i].value.replace(/\D/g, ''), 10) || 0;
      let current = 0;
      const step = Math.ceil(target / 60);
      const id = setInterval(() => {
        current = Math.min(current + step, target);
        setCounts((prev) => {
          const next = [...prev];
          next[i] = current;
          return next;
        });
        if (current >= target) clearInterval(id);
      }, 16);
      return id;
    });
    return () => intervals.forEach(clearInterval);
  }, [visible]);

  return (
    <section id="about" className="section relative overflow-hidden">
      <div className="container relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-7">
            <div className="section-head left reveal">
              <span className="kicker">About Sukshm Technologies</span>
              <h2 className="text-3xl lg:text-5xl font-black text-ink">
                Technology that works for your business
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed mt-6">
                We build websites, custom software, and AI agents that help your
                business grow faster. One partner, one team, one outcome — your
                success.
              </p>
              <div className="mt-12 space-y-6">
                {values.map((v, i) => (
                  <div key={i} className="reveal p-6 rounded-2xl border border-slate-100 bg-white shadow-soft hover:shadow-energetic transition-all" style={{ transitionDelay: `${i * 100}ms` }}>
                    <div className="flex items-start gap-4">
                      <span className="flex-shrink-0 w-8 h-8 rounded-full bg-brand-50 flex items-center justify-center text-brand-500 font-bold text-sm">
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
            <div className="grid grid-cols-2 gap-6 mt-12">
              {stats.map((s, i) => (
                <div key={i} className="reveal p-8 rounded-3xl border border-slate-100 bg-white shadow-glow">
                  <div className="text-4xl font-black text-ink">{counts[i]}{s.suffix}</div>
                  <p className="text-sm font-bold text-slate-500 uppercase tracking-wider mt-3">{s.label}</p>
                </div>
              ))}
            </div>

            <div className="grid md:grid-cols-1 gap-6 mt-16">
              {benefits.map((b, i) => {
                return (
                  <div key={i} className="reveal p-8 rounded-2xl border border-slate-100 bg-white shadow-soft hover:shadow-energetic transition-all" style={{ transitionDelay: `${i * 100}ms` }}>
                    <h4 className="text-lg font-bold text-ink mb-3">{b.title}</h4>
                    <p className="text-sm text-slate-600 leading-relaxed">{b.text}</p>
                  </div>
                );
              })}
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
