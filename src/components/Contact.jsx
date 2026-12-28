import { useState } from 'react';
import SEO from './SEO';
import { getPhoneHref, useContactConfig } from '../context/ContactConfigContext';
import WhatsAppLink from './WhatsAppLink';

export default function Contact() {
  const { config } = useContactConfig();
  const [status, setStatus] = useState(null); // 'success' | 'error'

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    const form = e.currentTarget;

    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(new FormData(form)).toString(),
      });

      if (!response.ok) {
        throw new Error(`Contact form submission returned ${response.status}`);
      }

      setStatus('success');
      form.reset();
    } catch (error) {
      console.error('Contact form submission failed', error);
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="section relative overflow-hidden bg-ink pt-32 text-white">
      <SEO path="/contact" />
      <div className="dot-grid absolute inset-0 opacity-30" aria-hidden="true" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-violet-600/10 rounded-full blur-[120px] pointer-events-none -mt-20" />
      <div className="absolute bottom-0 right-1/2 translate-x-1/2 w-[600px] h-[300px] bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none -mb-20" />

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="md:col-span-5 lg:col-span-6 reveal">
            <span className="kicker light">One conversation away</span>
            <h1 className="mt-4 mb-6 text-3xl lg:text-5xl font-black text-white text-balance">
              Tell us what you want to simplify.
            </h1>
            <p className="text-lg text-slate-300 mb-12 leading-relaxed">
              Share the process, the people involved and what good looks like.
              We will confirm the next step clearly.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/10 border border-white/20">
                <span className="text-xl">🛡️</span>
                <div>
                  <p className="text-xs font-bold text-white uppercase tracking-wider mb-1">
                    Project team
                  </p>
                  <p className="text-sm text-slate-200">Delivery roles are discussed during project scoping.</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/10 border border-white/20">
                <span className="text-xl">🕐</span>
                <div>
                  <p className="text-xs font-bold text-white uppercase tracking-wider mb-1">
                    Support terms
                  </p>
                  <p className="text-sm text-slate-200">Support scope and response targets are agreed for each engagement.</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/10 border border-white/20">
                <span className="text-xl">👥</span>
                <div>
                  <p className="text-xs font-bold text-white uppercase tracking-wider mb-1">
                    Ownership terms
                  </p>
                  <p className="text-sm text-slate-200">Code, design and IP terms are documented in the agreement.</p>
                </div>
              </div>
            </div>

            <ul className="space-y-6 mt-12">
              <li className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-white">
                  <span className="text-xl">✉️</span>
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Email
                  </p>
                  <a
                    href={`mailto:${config.email}`}
                    className="text-base text-white hover:text-cyan-300 transition-colors font-bold"
                  >
                    {config.email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-white">
                  <span className="text-xl">📞</span>
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Phone
                  </p>
                  <a
                    href={getPhoneHref(config.phone)}
                    className="text-base text-white hover:text-cyan-300 transition-colors font-bold"
                  >
                    {config.phone}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-white">
                  <span className="text-xl">📍</span>
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Location
                  </p>
                  <span className="text-base text-slate-200">India</span>
                </div>
              </li>
            </ul>
            <WhatsAppLink
              context="contact page"
              message="Hi, I would like to discuss a project with Sukshmsoft Technologies."
              className="mt-8 rounded-xl bg-[#25D366] px-5 py-3 font-bold text-white transition hover:bg-[#1fb95a]"
            >
              Chat with us on WhatsApp
            </WhatsAppLink>
          </div>

          <div className="md:col-span-7 lg:col-span-6 reveal" style={{ transitionDelay: '100ms' }}>
            <form onSubmit={handleSubmit} className="space-y-4" method="POST" name="contact" data-netlify="true" netlify-honeypot="bot-field">
              <input type="hidden" name="form-name" value="contact" />
              <div hidden>
                <label htmlFor="contact-bot-field">Don&apos;t fill this out if you&apos;re human:</label>
                <input id="contact-bot-field" name="bot-field" tabIndex={-1} autoComplete="off" />
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="field">
                  <label htmlFor="contact-name">Name</label>
                  <input
                    type="text"
                    id="contact-name"
                    name="name"
                    placeholder="Your full name"
                    required
                    className="field-input"
                  />
                </div>
                <div className="field">
                  <label htmlFor="contact-email">Email</label>
                  <input
                    type="email"
                    id="contact-email"
                    name="email"
                    placeholder="you@company.com"
                    required
                    className="field-input"
                  />
                </div>
              </div>
              <div className="field">
                <label htmlFor="contact-interest">What do you need built?</label>
                <select
                  id="contact-interest"
                  name="interest"
                  required
                  className="field-input"
                >
                  <option value="website">Website or web app</option>
                  <option value="custom">Custom business software</option>
                  <option value="ai">AI solution</option>
                  <option value="retailer">Sukshmsoft Retailer demo</option>
                  <option value="other">Something else</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="contact-timeline">What&apos;s your timeline?</label>
                <select
                  id="contact-timeline"
                  name="timeline"
                  className="field-input"
                >
                  <option value="asap">ASAP</option>
                  <option value="1month">Within 1 month</option>
                  <option value="3months">Within 3 months</option>
                  <option value="planning">Just planning</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="contact-message">Tell us about your project</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  placeholder="What are you building? What problem are you solving?"
                  required
                  className="field-input textarea-resize"
                />
              </div>
              <button
                type="submit"
                disabled={status === 'sending'}
                className="btn btn-primary btn-lg btn-block w-full shadow-soft hover:shadow-brand-500/40 transition-all"
              >
                {status === 'sending' ? 'Sending...' : 'Send project enquiry'} <span className="text-xl">▶</span>
              </button>
              {status === 'success' ? (
                <p role="status" className="text-sm text-emerald-400 text-center font-bold">
                  Thanks — your enquiry was submitted.
                </p>
              ) : null}
              {status === 'error' ? (
                <p role="alert" className="text-sm text-red-300 text-center font-bold">
                  We couldn&apos;t submit your enquiry. Please try again or email{' '}
                  <a href={`mailto:${config.email}`} className="underline">{config.email}</a>.
                </p>
              ) : null}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
