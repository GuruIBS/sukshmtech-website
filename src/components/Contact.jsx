import { useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from './SEO';
import { useContactConfig } from '../context/ContactConfigContext';

const ICONS = {
  Mail: '✉️',
  Phone: '📞',
  MapPin: '📍',
  ArrowRight: '▶',
  ShieldCheck: '🛡️',
  Clock: '🕐',
  Users: '👥',
};

export default function Contact() {
  const { config } = useContactConfig();
  const [status, setStatus] = useState(null); // 'success' | 'error'

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus(null);
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());

    setTimeout(() => {
      console.log('Submitted to', config.email, data);
      setStatus('success');
      e.target.reset();
    }, 800);
  };

  return (
    <section id="contact" className="section relative overflow-hidden">
      <SEO path="/contact" />
      <div className="absolute inset-0 bg-gradient-to-b from-brand-600 to-brand-900" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-white/10 rounded-full blur-[120px] pointer-events-none -mt-20" />
      <div className="absolute bottom-0 right-1/2 translate-x-1/2 w-[600px] h-[300px] bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none -mb-20" />

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="md:col-span-5 lg:col-span-6 reveal">
            <span className="kicker light">One conversation away</span>
            <h2 className="mt-4 mb-6 text-3xl lg:text-5xl font-black text-white text-balance">
              Don&apos;t hire an agency. Partner with us.
            </h2>
            <p className="text-lg text-slate-300 mb-12 leading-relaxed">
              We&apos;ll build your website, software, or AI solution — and stay
              until it&apos;s earning you money. Book a discovery call and get a
              free project roadmap within 48 hours.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/10 border border-white/20">
                <span className="text-xl">🛡️</span>
                <div>
                  <p className="text-xs font-bold text-white uppercase tracking-wider mb-1">
                    No outsourcing
                  </p>
                  <p className="text-sm text-slate-200">In-house team. No freelancers.</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/10 border border-white/20">
                <span className="text-xl">🕐</span>
                <div>
                  <p className="text-xs font-bold text-white uppercase tracking-wider mb-1">
                    Under 2 hours
                  </p>
                  <p className="text-sm text-slate-200">Average support response time</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/10 border border-white/20">
                <span className="text-xl">👥</span>
                <div>
                  <p className="text-xs font-bold text-white uppercase tracking-wider mb-1">
                    You own it all
                  </p>
                  <p className="text-sm text-slate-200">Code, design, IP — forever</p>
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
                    Phone / WhatsApp
                  </p>
                  <a
                    href={`tel:${config.phone}`}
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
          </div>

          <div className="md:col-span-7 lg:col-span-6 reveal" style={{ transitionDelay: '100ms' }}>
            <form onSubmit={handleSubmit} className="space-y-4" name="contact" netlify="true" netlify-honeypot="bot-field">
              <div style={{ display: 'none' }}>
                <label>Don&apos;t fill this out if you&apos;re human: </label>
                <input name="bot-field" />
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="field">
                  <span>Name</span>
                  <input
                    type="text"
                    name="name"
                    placeholder="Your full name"
                    required
                    className="field-input"
                  />
                </div>
                <div className="field">
                  <span>Email</span>
                  <input
                    type="email"
                    name="email"
                    placeholder="you@company.com"
                    required
                    className="field-input"
                  />
                </div>
              </div>
              <div className="field">
                <span>What do you need built?</span>
                <select
                  name="interest"
                  required
                  className="field-input"
                >
                  <option value="website">Website that converts</option>
                  <option value="custom">Custom business software</option>
                  <option value="ai">AI solution</option>
                  <option value="retailer">Sukshmsoft Retailer demo</option>
                  <option value="other">Something else</option>
                </select>
              </div>
              <div className="field">
                <span>What&apos;s your timeline?</span>
                <select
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
                <span>Tell us about your project</span>
                <textarea
                  name="message"
                  rows="5"
                  placeholder="What are you building? What problem are you solving?"
                  required
                  className="field-input textarea-resize"
                />
              </div>
              <button
                type="submit"
                className="btn btn-primary btn-lg btn-block w-full shadow-soft hover:shadow-brand-500/40 transition-all"
              >
                Get my free roadmap <span className="text-xl">▶</span>
              </button>
              {status === 'success' ? (
                <p className="text-sm text-emerald-400 text-center font-bold">
                  Thanks! We&apos;ll send your roadmap to {config.email} within 48 hours.
                </p>
              ) : null}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
