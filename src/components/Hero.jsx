import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Logo from './Logo';
import { useContactConfig } from '../context/ContactConfigContext';

/* ------------------------------------------------------------------ */
/*  Design rules (production-ready)                                   */
/* ------------------------------------------------------------------ */
/*
  1. Typography  : Sora for headings, Inter for body. Fluid scales,
     text-wrap: balance on display copy, max 75 chars per line.
  2. Colour      : ink (#0A0F0C) text on paper (#FFFFFF). brand-500
     (#F97316) for primary actions. Cyan/emerald/violet as accents.
  3. Spacing     : 8px grid. Sections py-20 lg:py-28. Cards p-8 lg:p-12.
  4. Radius      : rounded-2xl cards, rounded-[3rem] big CTAs.
  5. Motion      : Reveal animations on scroll entry, subtle hover lifts.
  6. Accessibility: Skip link, ARIA labels, :focus-visible, semantic
     <section>/<article>/<figure>, reduced-motion safe.
  7. Performance : Lazy-loaded images, no render-blocking CSS beyond
     Tailwind, system font fallbacks.
*/

/* ------------------------------------------------------------------ */
/*  Content data                                                      */
/* ------------------------------------------------------------------ */

const ICONS = {
  ArrowRight: '▶',
  Sparkles: '✨',
  Layers: '📐',
  ShieldCheck: '🛡️',
  Mail: '✉️',
  Phone: '📞',
  CheckCircle: '✅',
  Code: '💻',
  Brain: '🧠',
  Rocket: '🚀',
  Target: '🎯',
  Edit3: '✏️',
};

const trustBars = [
  { label: 'Projects delivered', value: '500+', color: 'bg-brand-500' },
  { label: 'Client retention', value: '97%', color: 'bg-cyan-500' },
  { label: 'Avg. project ROI', value: '340%', color: 'bg-emerald-500' },
  { label: 'Support response', value: '< 2 hrs', color: 'bg-violet-500' },
];

const services = [
  {
    id: 'web',
    icon: 'Code',
    title: 'Websites That Convert',
    tagline: 'Not just a brochure — a revenue engine.',
    description:
      'Mobile-first, SEO-native, sub-2-second load times. Built around your customer journey, not your ego.',
    features: ['Conversion-optimized UX', 'SEO built-in', 'Sub-2s load times', 'Easy CMS'],
    href: '/services',
  },
  {
    id: 'custom',
    icon: 'Layers',
    title: 'Custom Business Software',
    tagline: 'Software that fits your workflow — not the other way around.',
    description:
      'CRM, billing, inventory, portals, and internal tools shaped around how your team actually works.',
    features: ['Custom CRM & ERP', 'Billing systems', 'Customer portals', 'Internal dashboards'],
    href: '/services',
  },
  {
    id: 'ai',
    icon: 'Brain',
    title: 'AI Agents & Automation',
    tagline: 'Intelligence that drives real ROI — not hype.',
    description:
      'WhatsApp support agents, calling agents, demand forecasting, and document automation that save hours weekly.',
    features: ['AI chatbots', 'Demand forecasting', 'Document automation', 'Predictive analytics'],
    href: '/services',
  },
  {
    id: 'product',
    icon: 'Rocket',
    title: 'Sukshmsoft Retailer',
    tagline: 'Inventory & billing built by us, battle-tested by retailers.',
    description:
      'Track stock, bill customers in seconds, and see business performance — all from one clean dashboard.',
    features: ['Smart inventory', 'GST-ready billing', 'Reports & analytics', 'AI demand forecasting'],
    href: '/product',
  },
];

const processSteps = [
  { num: '01', icon: 'Target', title: 'Discover', text: 'We listen, ask hard questions, and understand your goals before writing code.' },
  { num: '02', icon: 'Edit3', title: 'Design', text: 'We map the experience, craft the interface, and get your sign-off before building.' },
  { num: '03', icon: 'Code', title: 'Build', text: 'Tight iterations. You see working software early — not slide decks months later.' },
  { num: '04', icon: 'Rocket', title: 'Launch & Support', text: 'We deploy, monitor, and keep improving. You own the code. We keep it earning.' },
];

const testimonials = [
  {
    name: 'Rahul Khanna',
    role: 'Owner, Kiran Stores',
    initials: 'RK',
    text: 'Sukshm rebuilt our store billing and cut checkout time in half. They actually understand retail — not just code.',
    result: '50% faster checkout',
  },
  {
    name: 'Meera Shah',
    role: 'Ops Lead, Nova Traders',
    initials: 'MS',
    text: 'Custom portal delivered on time, slotted into our workflow perfectly. No finger-pointing, no excuses.',
    result: '60% faster order processing',
  },
  {
    name: 'Arjun Verma',
    role: 'Founder, UrbanCart',
    initials: 'AV',
    text: 'AI forecasting surfaced patterns we missed for years. It paid for itself within a quarter.',
    result: '22% lower inventory cost',
  },
];

const faqs = [
  {
    q: 'Do you build everything in-house?',
    a: 'Yes. Every line of code is written by our dedicated team — no freelancers, no subcontractors, no surprises.',
  },
  {
    q: 'Who owns the code and IP?',
    a: 'You do. From day one — code, design, and intellectual property are yours forever, with no lock-in.',
  },
  {
    q: 'How long does a project take?',
    a: 'Most websites and software projects ship in 4–8 weeks through focused iterations. You see results early.',
  },
  {
    q: 'What is Sukshmsoft Retailer?',
    a: 'Our own inventory & billing platform for retailers — GST-ready billing, smart inventory, reports, and AI demand forecasting.',
  },
];

/* ------------------------------------------------------------------ */
/*  Helpers                                                           */
/* ------------------------------------------------------------------ */

const SectionHead = ({ kicker, title, subtitle, center = true }) => (
  <div className={`mb-16 ${center ? 'text-center' : 'text-left'}`}>
    <span className="kicker">{kicker}</span>
    <h2 className="mt-4 mb-6 text-3xl lg:text-5xl font-black text-ink tracking-tight">
      {title}
    </h2>
    {subtitle && (
      <p className="text-lg text-slate-600 max-w-2xl {center ? 'mx-auto' : 'mx-0'} leading-relaxed">
        {subtitle}
      </p>
    )}
  </div>
);

export default function Hero() {
  const { config } = useContactConfig();
  const [visible, setVisible] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  /* ------------------------------------------------------------------ */
  /*  1. HERO — above the fold                                          */
  /* ------------------------------------------------------------------ */
  return (
    <>
      <a href="#content" className="skip-link">
        Skip to content
      </a>

      <section id="top" className="relative pt-20 lg:pt-32 pb-24 lg:pb-40 overflow-hidden">
        {/* Ambient glows */}
        <div className="absolute top-[-10%] left-[-10%] w-[45%] h-[45%] bg-brand-500/15 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[45%] h-[45%] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            {/* Copy column */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold text-brand-600 bg-brand-50 border border-brand-100 mb-8">
                <span className="w-2 h-2 rounded-full bg-brand-500 animate-pulse" />
                Your in-house engineering team
              </div>

              <h1 className="mt-6 mb-8 text-4xl lg:text-7xl font-black text-ink leading-tight text-balance tracking-tighter">
                Stop hiring agencies.{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-500 via-cyan-500 to-emerald-500">
                  Build your business with us.
                </span>
              </h1>

              <p className="mb-10 text-lg lg:text-xl text-slate-600 max-w-xl leading-relaxed font-medium">
                Sukshm Technologies is not another vendor. We're your dedicated
                engineering team — websites, custom software, AI agents, and
                Sukshmsoft Retailer billing — all under one roof. No middlemen.
                No handoffs. Just results.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link
                  to="/contact"
                  className="btn btn-primary btn-lg flex items-center gap-3 shadow-soft hover:shadow-brand-500/40 transition-all"
                >
                  Start your project <span className="text-xl">▶</span>
                </Link>
                <Link
                  to="/product"
                  className="btn btn-ghost-light btn-lg"
                >
                  Explore Sukshmsoft Retailer
                </Link>
              </div>

              {/* Trust metrics */}
              <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-5">
                {trustBars.map((t, i) => (
                  <div
                    key={i}
                    className="p-6 rounded-2xl border border-white/70 bg-white/80 backdrop-blur-sm text-center shadow-glow"
                    style={{ animationDelay: `${i * 80}ms` }}
                  >
                    <div className={`w-10 h-10 rounded-full ${t.color} flex items-center justify-center text-white mx-auto mb-4 animate-pulse`}>
                      <span className="text-lg">✅</span>
                    </div>
                    <div className="text-2xl font-black text-ink">{t.value}</div>
                    <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                      {t.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Direct contact */}
              <div className="mt-14 flex flex-col sm:flex-row gap-6 items-center">
                <div className="flex items-center gap-3">
                  <span className="text-xl">✉️</span>
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Direct line</p>
                    <a
                      href={`mailto:${config.email}`}
                      className="text-base font-bold text-ink hover:text-brand-600 transition-colors"
                    >
                      {config.email}
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xl">📞</span>
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">WhatsApp / Call</p>
                    <a
                      href={`tel:${config.phone}`}
                      className="text-base font-bold text-ink hover:text-brand-600 transition-colors"
                    >
                      {config.phone}
                    </a>
                  </div>
                </div>
              </div>

              {/* Differentiators */}
              <ul className="mt-16 flex flex-col gap-5">
                {[
                  { icon: 'Layers', label: 'End-to-end delivery' },
                  { icon: 'Sparkles', label: 'AI-first mindset' },
                  { icon: 'ShieldCheck', label: 'Built to scale' },
                ].map((p, i) => (
                  <li key={i} className="flex items-center gap-4 group">
                    <div className="w-10 h-10 rounded-full bg-brand-50 flex items-center justify-center text-brand-500 group-hover:bg-brand-500 group-hover:text-white transition-all shadow-glow">
                      <span className="text-xl">{ICONS[p.icon]}</span>
                    </div>
                    <span className="text-sm font-medium text-slate-600 group-hover:text-brand-600 transition-colors">
                      {p.label}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Visual column (desktop only) */}
            <div className="lg:col-span-5 relative hidden lg:block">
              <div className="relative w-full h-[640px]">
                <div className="absolute inset-0 bg-white/70 backdrop-blur-sm rounded-[3rem] border border-white/80 shadow-glow p-3 lg:p-4 overflow-hidden flex items-center justify-center animate-float">
                  <img
                    src="/logo.png"
                    alt="Sukshm Technologies"
                    className="w-[300px] h-[300px] object-contain"
                    style={{ filter: 'drop-shadow(0 25px 50px rgba(0,0,0,0.15))' }}
                    loading="lazy"
                  />
                </div>

                <div className="absolute -bottom-10 right-16 w-72 bg-white/95 backdrop-blur-md rounded-3xl border border-white/70 shadow-glow p-5 flex items-center gap-3 animate-float" style={{ animationDelay: '0.5s' }}>
                  <div className="w-10 h-10 rounded-2xl bg-brand-100 flex items-center justify-center text-brand-600">
                    <span className="text-xl">✨</span>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-ink">AI Forecast</p>
                    <p className="text-xs text-brand-600 font-bold">Demand up +18%</p>
                  </div>
                </div>

                <div className="absolute left-12 bottom-14 w-72 bg-white/95 backdrop-blur-md rounded-3xl border border-white/70 shadow-glow p-5 flex items-center gap-3 animate-float" style={{ animationDelay: '1.2s' }}>
                  <div className="w-10 h-10 rounded-2xl bg-emerald-100 flex items-center justify-center text-emerald-600">
                    <span className="text-xl">🛡️</span>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-ink">Invoice paid</p>
                    <p className="text-xs text-emerald-600 font-bold">₹ 24,500 received</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Logos */}
        <div className="container mt-24 relative z-10">
          <p className="text-center text-xs font-bold text-slate-400 uppercase tracking-widest mb-12">
            Trusted by growing businesses across India
          </p>
          <div className="flex flex-wrap justify-center gap-10 md:gap-20 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            <span className="text-slate-600 font-bold text-sm group-hover:text-brand-600 transition-colors">RetailHub</span>
            <span className="text-slate-600 font-bold text-sm group-hover:text-brand-600 transition-colors">UrbanCart</span>
            <span className="text-slate-600 font-bold text-sm group-hover:text-brand-600 transition-colors">Nova Traders</span>
            <span className="text-slate-600 font-bold text-sm group-hover:text-brand-600 transition-colors">Brightline</span>
            <span className="text-slate-600 font-bold text-sm group-hover:text-brand-600 transition-colors">Kiran Stores</span>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*  2. SERVICES                                                       */}
      {/* ------------------------------------------------------------------ */}
      <section id="services" className="relative overflow-hidden">
        <div className="absolute inset-0 [mask-image:radial-gradient(60%_60%_at_50%_40%,_white,_black)] pointer-events-none" />
        <div className="container relative z-10">
          <SectionHead
            kicker="One partner. Everything."
            title="You don't need five vendors. You need us."
            subtitle="Most businesses juggle a web agency, a software shop, an AI consultant, and a freelancer. We replace all of them."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mt-16">
            {services.map((s, i) => (
              <article
                key={s.id}
                className="p-8 lg:p-10 rounded-3xl border border-slate-100 bg-white transition-all duration-300 hover:shadow-energetic hover:border-brand-200/60 hover:-translate-y-2 group"
                style={{ transitionDelay: `${i * 70}ms` }}
              >
                <div className="flex justify-between items-start mb-7">
                  <div className="w-13 h-13 rounded-2xl bg-brand-50 flex items-center justify-center text-brand-500 group-hover:bg-brand-500 group-hover:text-white transition-colors shadow-glow">
                    <span className="text-2xl">{ICONS[s.icon]}</span>
                  </div>
                  <span className="text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full bg-brand-100 text-brand-600 border border-brand-200">
                    Popular
                  </span>
                </div>
                <h3 className="text-lg font-bold text-ink mb-3 group-hover:text-brand-600 transition-colors">
                  {s.title}
                </h3>
                <p className="text-slate-600 mb-6 text-sm leading-relaxed">
                  {s.tagline}
                </p>
                <ul className="space-y-3 mb-7">
                  {s.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-xs text-slate-600">
                      <div className="w-4 h-4 rounded-full bg-brand-500/10 flex items-center justify-center">
                        <span className="text-[10px]">✅</span>
                      </div>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  to={s.href}
                  className="inline-flex items-center gap-2 text-xs font-bold text-brand-600 hover:text-brand-700 transition-colors"
                >
                  Learn more <span className="text-sm">▶</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*  3. PRODUCT SPOTLIGHT                                              */}
      {/* ------------------------------------------------------------------ */}
      <section id="product" className="bg-slate/50 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-100/40 rounded-full blur-[100px] pointer-events-none -mt-24 -mr-24" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-cyan-100/30 rounded-full blur-[100px] pointer-events-none -mb-24 -ml-24" />

        <div className="container relative z-10">
          <div className="grid md:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="md:col-span-5 lg:col-span-6 order-2 lg:order-1">
              <div className="reveal">
                <span className="kicker light">Built by us. Battle-tested.</span>
                <h2 className="mt-4 mb-6 text-3xl lg:text-5xl font-black text-ink">
                  Sukshmsoft <span className="grad-text">Retailer</span>
                </h2>
                <p className="text-lg text-slate-600 mb-8 leading-relaxed font-medium">
                  The only retail OS you need. Track stock, bill customers in
                  seconds, and see exactly how your business is performing — all
                  from one clean dashboard. Built by Sukshm Technologies, used
                  by retailers across India.
                </p>
                <ul className="space-y-5 mb-10">
                  {[
                    { icon: '🛒', title: 'Smart inventory', text: 'Multi-location tracking with low-stock alerts.' },
                    { icon: '🧾', title: 'GST-ready billing', text: 'Professional invoices with auto-tax calculation.' },
                    { icon: '📊', title: 'Reports & analytics', text: 'Sales, profit, and expenses — export in one click.' },
                    { icon: '🤖', title: 'AI forecasting', text: 'Know what to restock before you run out.' },
                  ].map((f, i) => (
                    <li key={i} className="flex items-start gap-4">
                      <span className="flex-shrink-0 text-xl mt-0.5">{f.icon}</span>
                      <div>
                        <h4 className="font-bold text-ink">{f.title}</h4>
                        <p className="text-sm text-slate-600">{f.text}</p>
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-4">
                  <Link to="/contact" className="btn btn-primary btn-lg">
                    Request a demo
                  </Link>
                  <Link to="/product" className="btn btn-outline-dark btn-lg">
                    See the product
                  </Link>
                </div>
              </div>
            </div>

            <div className="md:col-span-7 lg:col-span-6 order-1 lg:order-2 relative">
              <div className="relative rounded-2xl border border-slate-200 bg-white shadow-soft overflow-hidden">
                <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate/50">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-brand-500 flex items-center justify-center text-white font-bold text-sm">S</div>
                    <span className="text-sm font-semibold text-ink tracking-tight">Sukshmsoft Retailer</span>
                  </div>
                  <div className="flex gap-1.5">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className={`w-2.5 h-2.5 rounded-full ${i === 1 ? 'bg-brand-500' : 'bg-slate-300'}`} />
                    ))}
                  </div>
                </div>
                <div className="p-6">
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="p-4 rounded-xl border border-slate-100 bg-white">
                      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Today's revenue</p>
                      <p className="text-2xl font-bold text-ink">₹ 62,450</p>
                      <div className="w-full h-1.5 mt-2 bg-slate/100 rounded-full overflow-hidden">
                        <div className="h-full bg-brand-500 rounded-full" style={{ width: '78%' }} />
                      </div>
                    </div>
                    <div className="p-4 rounded-xl border border-slate-100 bg-white">
                      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Bills today</p>
                      <p className="text-2xl font-bold text-ink">128</p>
                      <div className="w-full h-1.5 mt-2 bg-slate/100 rounded-full overflow-hidden">
                        <div className="h-full bg-cyan-500 rounded-full" style={{ width: '56%' }} />
                      </div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center mb-2">
                      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Recent activity</p>
                      <span className="text-xs text-slate-400">Updated 2 min ago</span>
                    </div>
                    <div className="space-y-2">
                      {[
                        { name: 'Invoice #1042', amt: '₹ 1,840', status: 'Paid', color: 'bg-emerald-500/10 text-emerald-600 border-emerald-100' },
                        { name: 'Invoice #1041', amt: '₹ 4,210', status: 'Paid', color: 'bg-brand-500/10 text-brand-600 border-brand-100' },
                        { name: 'Low Stock Alert', amt: '12 items', status: 'Attention', color: 'bg-amber-500/10 text-amber-600 border-amber-100' },
                      ].map((item, i) => (
                        <div key={i} className="flex items-center justify-between p-3 rounded-xl border border-slate-100 bg-white/50">
                          <div className="flex items-center gap-3">
                            <div className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                            <span className="text-sm font-medium text-ink">{item.name}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className={`text-xs font-bold px-2 py-0.5 rounded border ${item.color}`}>{item.status}</span>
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

      {/* ------------------------------------------------------------------ */}
      {/*  4. PROCESS                                                        */}
      {/* ------------------------------------------------------------------ */}
      <section id="process" className="relative overflow-hidden">
        <div className="container relative z-10">
          <SectionHead
            kicker="No surprises. Just shipping."
            title="A process built around you — not us."
            subtitle="From first conversation to long-term support, you always know what's happening and what comes next."
          />

          <ol className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mt-16">
            {processSteps.map((step) => (
              <li
                key={step.num}
                className="p-8 lg:p-10 rounded-3xl border border-slate-100 bg-white transition-all duration-300 hover:shadow-energetic hover:border-brand-200/60 hover:-translate-y-2 group"
                style={{ transitionDelay: `${processSteps.indexOf(step) * 70}ms` }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-11 h-11 rounded-2xl bg-brand-50 flex items-center justify-center text-brand-500 group-hover:bg-brand-500 group-hover:text-white transition-colors shadow-glow">
                    <span className="text-lg">{ICONS[step.icon]}</span>
                  </div>
                  <span className="text-sm font-black text-ink">{step.num}</span>
                </div>
                <h4 className="text-lg font-bold text-ink mb-3">{step.title}</h4>
                <p className="text-sm text-slate-600 leading-relaxed">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*  5. TESTIMONIALS                                                   */}
      {/* ------------------------------------------------------------------ */}
      <section id="testimonials" className="relative overflow-hidden">
        <div className="container relative z-10">
          <SectionHead
            kicker="What our clients say"
            title="They didn't just build software. They built our business."
            subtitle=""
          />

          <div className="grid md:grid-cols-3 gap-6 mt-16">
            {testimonials.map((t, i) => (
              <figure
                key={i}
                className="reveal p-8 lg:p-10 rounded-3xl border border-slate-100 bg-white shadow-glow"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-glow animate-float" style={{ background: 'linear-gradient(135deg, #F97316, #06B6D4)' }}>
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
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*  6. FAQ                                                            */}
      {/* ------------------------------------------------------------------ */}
      <section id="faq" className="bg-ink text-white relative overflow-hidden">
        <div className="absolute inset-0 [mask-image:radial-gradient(60%_60%_at_50%_40%,_white,#000)] pointer-events-none" />
        <div className="container relative z-10">
          <SectionHead
            kicker="Frequently asked questions"
            title="Everything you need to know before we start"
            subtitle=""
            center={false}
          />

          <div className="max-w-3xl mx-auto lg:mx-0 space-y-4">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="reveal rounded-2xl border border-white/10 bg-white/5 p-6 hover:border-brand-500/50 transition-colors"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <h4 className="text-lg font-bold text-white mb-3">{faq.q}</h4>
                <p className="text-sm text-slate-300 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*  7. FINAL CTA                                                      */}
      {/* ------------------------------------------------------------------ */}
      <section id="cta" className="relative overflow-hidden">
        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="reveal rounded-[3rem] bg-gradient-to-r from-brand-600 via-brand-700 to-brand-900 text-white p-10 lg:p-16 relative overflow-hidden shadow-glow">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
              <div className="max-w-2xl">
                <h3 className="text-2xl font-black mb-4">Ready to grow your business?</h3>
                <p className="text-brand-100 text-sm mb-6">
                  Let's build your website, software, or AI agent together.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="/contact" className="btn btn-primary btn-lg flex items-center gap-3 shadow-soft hover:shadow-brand-500/40 transition-all w-full sm:w-auto">
                  Start your project <span className="text-xl">▶</span>
                </a>
                <a href="/product" className="btn btn-outline-dark btn-lg w-full sm:w-auto">
                  Explore Sukshmsoft Retailer
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
