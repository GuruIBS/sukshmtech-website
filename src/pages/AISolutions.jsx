import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bot, Check, Mail, MessageCircle, ShieldCheck, Workflow } from 'lucide-react';
import SEO from '../components/SEO';

export default function AISolutions() {
  const [tasks, setTasks] = useState(100);
  const [minutes, setMinutes] = useState(12);
  const [hourlyCost, setHourlyCost] = useState(500);
  const estimatedHours = useMemo(() => tasks * minutes / 60, [tasks, minutes]);
  const estimatedCost = useMemo(() => estimatedHours * hourlyCost, [estimatedHours, hourlyCost]);
  const [active, setActive] = useState('WhatsApp');

  return (
    <>
      <SEO path="/ai" title="AI Solutions — Sukshmsoft Technologies" description="Responsible workflow automation, AI agents and chat automation with human approval." />
      <section className="bg-ink pt-32 text-white">
        <div className="container grid items-center gap-10 pb-20 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-cyan-300">AI solutions</p>
            <h1 className="mt-4 text-balance text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">AI that follows a process, not just a prompt.</h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
              Use automation, chat and agents for focused work with clear sources, limits and human approval.
            </p>
            <Link to="/contact" className="btn btn-primary mt-8 min-h-12 px-5">
              Discuss an AI use case <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="lg:col-span-5">
            <div className="grid grid-cols-2 gap-3">
              {[['Lead capture', Mail], ['WhatsApp', MessageCircle], ['Workflow', Workflow], ['Human review', ShieldCheck]].map(([label, Icon]) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => setActive(label)}
                  className={`min-h-28 rounded-2xl border p-4 text-left transition ${active === label ? 'border-cyan-400 bg-cyan-400/10' : 'border-white/10 bg-white/5 hover:bg-white/10'}`}
                >
                  <Icon className={`h-5 w-5 ${active === label ? 'text-cyan-300' : 'text-slate-400'}`} />
                  <span className="mt-3 block font-bold">{label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container">
          <div className="grid gap-4 md:grid-cols-3">
            {[
              ['Workflow automation', 'Runs defined steps across connected tools; controls depend on the workflow.', Workflow],
              ['Chat assistant', 'Answers a bounded set of questions and hands off when unsure.', MessageCircle],
              ['AI agent', 'Plans and performs a focused task with approved tools and limits.', Bot],
            ].map(([title, text, Icon]) => (
              <article key={title} className="rounded-2xl border border-slate-200 p-7">
                <Icon className="h-6 w-6 text-violet-600" />
                <h2 className="mt-5 text-xl">{title}</h2>
                <p className="mt-3 text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-paper">
        <div className="container grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="kicker">Savings estimate</span>
            <h2 className="mt-4">Estimate repetitive-work cost.</h2>
            <p className="mt-4 text-slate-600">
              This estimates current task effort, not expected savings. Actual time saved depends on the workflow, data quality and adoption.
            </p>
            <div className="mt-8 grid gap-5 sm:grid-cols-3">
              {[['Tasks per month', tasks, setTasks], ['Minutes per task', minutes, setMinutes], ['Hourly cost (₹)', hourlyCost, setHourlyCost]].map(([label, value, setter]) => (
                <label key={label} className="field">
                  <span>{label}</span>
                  <input type="number" min="0" value={value} onChange={(event) => setter(Number(event.target.value) || 0)} />
                </label>
              ))}
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-ink p-7 text-white">
              <p className="text-sm text-slate-300">Estimated current task effort</p>
              <p className="mt-2 text-3xl font-bold">{estimatedHours.toLocaleString('en-IN', { maximumFractionDigits: 1 })} hours / month</p>
              <p className="mt-4 text-sm text-slate-300">Equivalent labour cost: ₹{Math.round(estimatedCost).toLocaleString('en-IN')}</p>
              <p className="mt-2 text-xs text-slate-400">Tasks × minutes per task; cost uses the hourly rate you entered.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container">
          <div className="section-head left">
            <span className="kicker light">Responsible AI</span>
            <h2>Useful should also be bounded and reviewable.</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['Human approval', 'Consequential actions wait for a person.'],
              ['Audit trails', 'Record sources, actions and decisions.'],
              ['Data isolation', 'Limit access to the approved information.'],
              ['Clear limits', 'Say when the system does not know or should hand off.'],
            ].map(([title, text]) => (
              <div key={title} className="rounded-2xl border border-slate-200 p-6">
                <Check className="h-5 w-5 text-violet-600" />
                <h3 className="mt-4 text-lg">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
