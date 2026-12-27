import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

const steps = [
  ['Discover', 'Agree on the problem, users and constraints.', 'Document the problem and success measures.', 'Set in project scope'],
  ['Design', 'Review the workflow and interface.', 'Agree on the design deliverables and approval point.', 'Set in project scope'],
  ['Build', 'Review working increments.', 'Agree on milestones, releases and update cadence.', 'Set in project scope'],
  ['Secure', 'Review access, dependencies and threat cases.', 'Define applicable security checks and evidence.', 'During delivery'],
  ['Launch', 'Complete acceptance, training and handover.', 'Agree on launch criteria and handover materials.', 'Set in project scope'],
  ['Support', 'Plan support after launch.', 'Document support channels, hours and response targets.', 'Agreed in writing'],
];

export default function HowWeWork() {
  return (
    <>
      <SEO path="/how-we-work" title="How We Work — Sukshmsoft Technologies" description="A clear process for discovery, design, build, security, launch and support." />
      <section className="bg-ink pt-32 text-white">
        <div className="container pb-20">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-cyan-300">How we work</p>
          <h1 className="mt-4 max-w-4xl text-balance text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">A visible process, with approval at the right moments.</h1>
        </div>
      </section>
      <section className="section bg-white">
        <div className="container">
          <div className="space-y-4">
            {steps.map(([title, youDo, receive, timing], index) => (
              <article key={title} className="grid gap-5 rounded-2xl border border-slate-200 p-6 md:grid-cols-12 md:items-start">
                <div className="md:col-span-2">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-500 text-sm font-bold text-ink">{index + 1}</span>
                </div>
                <div className="md:col-span-3"><h2 className="text-xl">{title}</h2><p className="mt-2 text-sm text-slate-500">{timing}</p></div>
                <div className="md:col-span-7">
                  <p className="text-slate-600">{youDo}</p>
                  <p className="mt-3 rounded-xl bg-paper p-4 text-sm"><strong>Output:</strong> {receive}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            {['Fixed scope', 'Time and materials', 'Dedicated team', 'Retainer'].map((model) => (
              <span key={model} className="rounded-full border border-slate-200 bg-paper px-4 py-2 text-sm font-semibold">{model}</span>
            ))}
          </div>
          <Link to="/contact" className="btn btn-primary mt-10 min-h-12 px-5">Discuss a project</Link>
        </div>
      </section>
    </>
  );
}
