import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bot,
  Check,
  Code2,
  MessageCircle,
  ShieldCheck,
  Workflow,
} from 'lucide-react';
import SEO from './SEO';

const services = [
  {
    title: 'Custom business software',
    text: 'Bring orders, billing, inventory or approvals into one system shaped around your team.',
    icon: Code2,
  },
  {
    title: 'AI workflow automation',
    text: 'Remove repeated data entry and follow-up while keeping a person in control.',
    icon: Workflow,
  },
  {
    title: 'AI agents',
    text: 'Give focused tasks to an AI system with clear limits, source material and audit trails.',
    icon: Bot,
  },
  {
    title: 'Chat and WhatsApp agents',
    text: 'Answer routine questions and guide customers through simple processes.',
    icon: MessageCircle,
  },
];

export default function Hero() {
  return (
    <>
      <SEO path="/" />
      <a href="#content" className="skip-link">Skip to content</a>

      <section className="relative overflow-hidden bg-ink text-white pt-32 pb-20 lg:min-h-[720px] lg:flex lg:items-center">
        <div className="dot-grid absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="absolute -left-28 top-32 h-72 w-72 rounded-full bg-brand-500/15 blur-3xl" />
        <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-violet-600/15 blur-3xl" />

        <div id="content" className="container relative z-10 grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm font-semibold text-cyan-300">
              <span className="h-2 w-2 rounded-full bg-cyan-500" />
              Software for the work that repeats
            </div>
            <h1 className="max-w-3xl text-balance text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-7xl">
              Let software do your repetitive work.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300 lg:text-xl">
              Sukshmsoft Technologies builds custom websites, software, AI agents and WhatsApp
              automation around the way your business runs.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/contact" className="btn btn-primary min-h-12 px-5">
                Book a free consultation <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="https://wa.me/918624954249"
                className="btn min-h-12 border border-white/20 bg-white/5 px-5 text-white hover:bg-white/10"
                aria-label="Chat on WhatsApp"
              >
                <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
              </a>
            </div>
          </div>

          <div className="lg:col-span-5" aria-label="Automated invoice workflow illustration">
            <div className="relative mx-auto max-w-md rounded-2xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur-md">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Workflow</p>
                  <p className="mt-1 font-semibold">Invoice processing</p>
                </div>
                <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs text-cyan-300">Running</span>
              </div>
              <div className="space-y-3">
                {[
                  ['1', 'Receive invoice', 'Complete'],
                  ['2', 'Check the details', 'Complete'],
                  ['3', 'Prepare accounting entry', 'Needs approval'],
                  ['4', 'Send to accounting', 'Waiting'],
                ].map(([num, label, status], index) => (
                  <div key={label} className="flex items-center gap-3 rounded-xl border border-white/10 bg-ink/60 p-3">
                    <span className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ${index === 2 ? 'bg-violet-600 text-white' : 'bg-cyan-500 text-ink'}`}>{num}</span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold">{label}</p>
                      <p className={`mt-0.5 text-xs ${index === 2 ? 'text-violet-300' : 'text-slate-400'}`}>{status}</p>
                    </div>
                    {index < 2 && <Check className="h-4 w-4 text-cyan-300" />}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-white py-5">
        <div className="container grid gap-4 text-center sm:grid-cols-2 lg:grid-cols-4">
          {[
            'Ownership terms in writing',
            'Scope agreed before build',
            'Human approval controls',
            'Security considered in scope',
          ].map((item) => (
            <div key={item} className="flex items-center justify-center gap-2 text-sm font-semibold text-slate-700">
              <ShieldCheck className="h-4 w-4 text-violet-600" /> {item}
            </div>
          ))}
        </div>
      </section>

      <section className="section bg-paper">
        <div className="container">
          <div className="section-head left">
            <span className="kicker">Before and after</span>
            <h2>Move the routine work out of the way.</h2>
          </div>
          <div className="grid overflow-hidden rounded-2xl border border-slate-200 bg-white md:grid-cols-2">
            <div className="border-b border-slate-200 p-7 md:border-b-0 md:border-r">
              <p className="text-sm font-bold uppercase tracking-widest text-slate-400">Before</p>
              <h3 className="mt-3 text-2xl font-bold">A task passes through many hands.</h3>
              <p className="mt-3 leading-relaxed text-slate-600">Work is entered again and again. Status changes require manual follow-up.</p>
            </div>
            <div className="p-7">
              <p className="text-sm font-bold uppercase tracking-widest text-violet-600">After</p>
              <h3 className="mt-3 text-2xl font-bold">A workflow applies the rules.</h3>
              <p className="mt-3 leading-relaxed text-slate-600">The task is recorded, checked and sent for approval at the right step.</p>
              <span className="mt-5 inline-flex rounded-full border border-violet-200 bg-violet-50 px-3 py-1 text-xs font-bold text-violet-700">Needs approval</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container">
          <div className="section-head left">
            <span className="kicker">What we build</span>
            <h2>One team for the system, the interface and the intelligence.</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <article key={service.title} className="group rounded-2xl border border-slate-200 p-7 transition hover:-translate-y-1 hover:border-brand-200 hover:shadow-soft">
                  <Icon className="h-6 w-6 text-violet-600" />
                  <h3 className="mt-5 text-xl font-bold">{service.title}</h3>
                  <p className="mt-3 leading-relaxed text-slate-600">{service.text}</p>
                  <Link to="/services" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-ink">
                    Explore service <ArrowRight className="h-4 w-4" />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section bg-ink text-white">
        <div className="container grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-cyan-300">A clear next step</p>
            <h2 className="mt-3 text-3xl font-bold lg:text-5xl">Tell us what you want to simplify.</h2>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <Link to="/contact" className="btn btn-primary min-h-12 px-6">
              Book a free consultation <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
