import { Link } from 'react-router-dom';
import { Check, Mail } from 'lucide-react';
import SEO from '../components/SEO';

const stages = [
  ['Requirements', 'Define the problem, data and acceptance criteria.'],
  ['Threat modelling', 'Identify misuse, abuse and trust boundaries.'],
  ['Secure design', 'Apply least privilege and secure data handling.'],
  ['Build', 'Use reviews, dependency checks and secure coding practices.'],
  ['Verify', 'Run SAST, DAST, secret and dependency checks.'],
  ['Release', 'Record changes and verify deployment controls.'],
  ['Monitor', 'Track errors, access and incident indicators.'],
];

export default function Security() {
  return (
    <>
      <SEO path="/security" title="Security and Trust — Sukshmsoft Technologies" description="How we align secure software and AI work with reviewable controls." />
      <section className="bg-ink pt-32 text-white">
        <div className="container pb-20">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-cyan-300">Security and trust</p>
          <h1 className="mt-4 max-w-4xl text-balance text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">Security decisions start with the first requirement.</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
            Project scope can include review of access, data, dependencies, testing and monitoring. Controls and evidence should be agreed for each engagement.
          </p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container">
          <div className="section-head left">
            <span className="kicker">Secure lifecycle</span>
            <h2>Reviewable from requirements to monitoring.</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {stages.map(([title, text], index) => (
              <article key={title} className="rounded-2xl border border-slate-200 p-6">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-violet-50 text-sm font-bold text-violet-700">{index + 1}</div>
                <h3 className="mt-4 text-lg">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-paper">
        <div className="container grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="kicker light">Framework alignment</span>
            <h2 className="mt-4">Standards guide the work; certification claims require evidence.</h2>
            <p className="mt-5 leading-relaxed text-slate-600">
              Applicable projects can be planned with OWASP Top 10:2025, ASVS 5.0, OWASP guidance for LLM applications, NIST SSDF and NIST AI RMF in mind. This is not a certification claim.
            </p>
          </div>
          <div className="lg:col-span-5 space-y-3">
            {[
              ['NDA', 'Available for a project when required.'],
              ['Code ownership', 'Agreed clearly in the project contract.'],
              ['Data handling', 'Data location, retention and subprocessors defined by the engagement.'],
              ['Incident contact', 'A direct security contact is included before launch.'],
            ].map(([title, text]) => (
              <div key={title} className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-5">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-violet-600" />
                <div><h3 className="font-bold">{title}</h3><p className="mt-1 text-sm text-slate-600">{text}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container flex flex-col items-start justify-between gap-6 rounded-2xl border border-slate-200 p-8 md:flex-row md:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-violet-600">Security planning</p>
            <h2 className="mt-3">Discuss security requirements for your project.</h2>
          </div>
          <Link to="/contact" className="btn btn-primary min-h-12 px-5"><Mail className="h-4 w-4" /> Request details</Link>
        </div>
      </section>
    </>
  );
}
