import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const ICONS = {
  ArrowRight: '▶',
};

const testimonials = [
  {
    name: 'Rahul Khanna',
    role: 'Owner, Kiran Stores',
    initials: 'RK',
    colors: ['#F97316', '#06B6D4'],
    text: 'Sukshm Technologies rebuilt our store billing and cut checkout time in half. The team actually understands retail — not just code.',
    result: '50% faster checkout',
  },
  {
    name: 'Meera Shah',
    role: 'Ops Lead, Nova Traders',
    initials: 'MS',
    colors: ['#10B981', '#F43F5E'],
    text: 'They delivered our custom portal on time and it slotted into our workflow perfectly. No finger-pointing, no excuses.',
    result: '60% faster order processing',
  },
  {
    name: 'Arjun Verma',
    role: 'Founder, UrbanCart',
    initials: 'AV',
    colors: ['#0EA5E9', '#22C55E'],
    text: 'The AI forecasting surfaced patterns we missed for years. It paid for itself within a quarter.',
    result: '22% lower inventory cost',
  },
];

export default function Testimonials() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="section relative overflow-hidden">
      <div className="container relative z-10">
        <div className="section-head reveal text-center">
          <span className="kicker">What our clients say</span>
          <h2 className="text-3xl lg:text-5xl font-black text-ink mt-4 mb-6">
            They didn&apos;t just build software. They built our business.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mt-16">
          {testimonials.map((t, i) => {
            return (
              <figure
                key={i}
                className={`reveal p-10 rounded-3xl border border-slate-100 bg-white shadow-glow`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-glow animate-float" style={{ background: `linear-gradient(135deg, ${t.colors[0]}, ${t.colors[1]})` }}>
                    {t.initials}
                  </div>
                  <div>
                    <div className="flex gap-1 text-yellow-400 text-xs" aria-label="5 out of 5 stars">
                      ★★★★★
                    </div>
                    <span className="text-sm font-bold text-ink block">{t.name}</span>
                    <span className="text-xs text-slate-500">{t.role}</span>
                  </div>
                </div>
                <blockquote className="text-lg text-slate-600 leading-relaxed mb-8 italic font-medium">
                  "{t.text}"
                </blockquote>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-brand-500" />
                  <span className="text-sm font-bold text-brand-600">{t.result}</span>
                </div>
                <Link
                  to="/contact"
                  className="mt-8 inline-flex items-center gap-2 text-xs font-bold text-brand-600 hover:text-brand-700 transition-colors"
                >
                  Get similar results <span className="text-xl">▶</span>
                </Link>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
