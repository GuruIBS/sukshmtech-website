import { useEffect, useState } from 'react';

const ICONS = {
  ShoppingCart: '🛒',
  Receipt: '🧾',
  BarChart3: '📊',
  Bot: '🤖',
};

const features = [
  {
    icon: 'ShoppingCart',
    color: 'text-brand-600',
    title: 'Smart Inventory',
    text: 'Illustrates stock tracking and configurable low-stock notifications.',
  },
  {
    icon: 'Receipt',
    color: 'text-emerald-600',
    title: 'Invoice and tax fields',
    text: 'Invoice fields and tax handling need to be confirmed against project requirements.',
  },
  {
    icon: 'BarChart3',
    color: 'text-cyan-600',
    title: 'Reports & Analytics',
    text: 'Illustrates sales summaries; reporting and export needs are scoped per project.',
  },
  {
    icon: 'Bot',
    color: 'text-violet-600',
    title: 'AI Demand Forecasting',
    text: 'Illustrates stock suggestions based on historical sales, subject to data quality and human review.',
  },
];

export default function Product() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <section id="product" className="section bg-slate/50 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-100/60 rounded-full blur-[120px] pointer-events-none -mt-20 -mr-20" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-cyan-100/40 rounded-full blur-[100px] pointer-events-none -mb-20 -ml-20" />

      <div className="container relative z-10">
        <div className="grid md:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="md:col-span-5 lg:col-span-6 order-2 lg:order-1">
            <div className="reveal">
              <span className="kicker light">Product concept preview</span>
              <h1 className="mt-4 mb-6 text-3xl lg:text-5xl font-black text-ink">
                Sukshmsoft <span className="grad-text">Retailer</span>
              </h1>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed font-medium">
                An illustrative retail workflow concept. This sample interface
                shows possible inventory, billing and reporting features; the
                figures below are sample data, not live business activity.
              </p>
              <p className="mb-4 text-xs font-bold uppercase tracking-wider text-slate-500">Illustrative capabilities</p>
              <ul className="space-y-5 mb-10">
                {features.map((f, i) => {
                  return (
                    <li key={i} className="flex items-start gap-4">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${f.color} bg-[${f.color.replace('text-','bg-')}]/10`}>
                        <span className="text-xl">{ICONS[f.icon]}</span>
                      </div>
                      <div>
                        <h4 className="font-bold text-ink">{f.title}</h4>
                        <p className="text-sm text-slate-600">{f.text}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
              <div className="flex flex-wrap gap-4">
                <a href="/contact" className="btn btn-primary btn-lg">
                  Request a demo
                </a>
                <a href="/contact" className="btn btn-outline-dark btn-lg">
                  Talk to our team
                </a>
              </div>
            </div>
          </div>

          <div className="md:col-span-7 lg:col-span-6 order-1 lg:order-2 relative">
            <div
              className={`relative rounded-2xl border border-slate-200 bg-white shadow-soft overflow-hidden ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              } transition-all duration-800`}
            >
              {/* App header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate/50">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-brand-500 flex items-center justify-center text-ink font-bold text-sm">
                    S
                  </div>
                  <span className="text-sm font-semibold text-ink tracking-tight">Sukshmsoft Retailer</span>
                </div>
                <div className="flex gap-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className={`w-3 h-3 rounded-full ${i === 1 ? 'bg-brand-500' : 'bg-slate-300'}`} />
                  ))}
                </div>
              </div>

              <div className="p-6">
                <p className="mb-4 rounded-lg border border-violet-100 bg-violet-50 px-3 py-2 text-xs font-semibold text-violet-700">
                  Sample data — not live retailer activity
                </p>
                {/* Stats row */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="p-4 rounded-xl border border-slate-100 bg-white">
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Revenue (sample)</p>
                    <p className="text-2xl font-bold text-ink">₹ 62,450</p>
                    <div className="w-full h-1.5 mt-2 bg-slate/100 rounded-full overflow-hidden">
                      <div className="h-full bg-brand-500 rounded-full" style={{ width: '78%' }} />
                    </div>
                  </div>
                  <div className="p-4 rounded-xl border border-slate-100 bg-white">
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Bills (sample)</p>
                    <p className="text-2xl font-bold text-ink">128</p>
                    <div className="w-full h-1.5 mt-2 bg-slate/100 rounded-full overflow-hidden">
                      <div className="h-full bg-cyan-500 rounded-full" style={{ width: '56%' }} />
                    </div>
                  </div>
                </div>

                {/* Invoice list */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center mb-2">
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Recent activity</p>
                    <span className="text-xs text-slate-400">Illustrative data</span>
                  </div>
                  <div className="space-y-2">
                    {[
                      { name: 'Invoice #1042', amt: '₹ 1,840', status: 'Paid', color: 'bg-emerald-500/10 text-emerald-600 border-emerald-100' },
                      { name: 'Invoice #1041', amt: '₹ 4,210', status: 'Paid', color: 'bg-brand-500/10 text-brand-600 border-brand-100' },
                      { name: 'Low Stock Alert', amt: '12 items', status: 'Attention', color: 'bg-amber-500/10 text-amber-600 border-amber-100' },
                      { name: 'Invoice #1040', amt: '₹ 960', status: 'Paid', color: 'bg-violet-500/10 text-violet-600 border-violet-100' },
                    ].map((item, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between p-3 rounded-xl border border-slate-100 bg-white/50"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                          <span className="text-sm font-medium text-ink">{item.name}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span
                            className={`text-xs font-bold px-2 py-0.5 rounded border ${item.color}`}
                          >
                            {item.status}
                          </span>
                          <span className="text-sm font-semibold text-ink">{item.amt}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
