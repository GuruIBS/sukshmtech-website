import { Link } from 'react-router-dom';
import { getPhoneHref, useContactConfig } from '../context/ContactConfigContext';

export default function Privacy() {
  const { config } = useContactConfig();
  return (
    <section className="section max-w-3xl mx-auto">
      <div className="reveal p-8 lg:p-12 rounded-[2rem] border border-slate-200 bg-white shadow-soft">
        <div className="mb-10">
          <span className="kicker">Legal</span>
          <h1 className="mt-4 mb-6 text-3xl lg:text-5xl font-bold text-ink">Privacy Policy</h1>
          <p className="text-slate-600 text-sm">
            Last updated: {new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>

        <h2 className="text-xl font-bold text-ink mt-12 mb-4">1. Introduction</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          Sukshmsoft Technologies ('we', 'us', 'our') operates the website{' '}
          <span className="font-medium text-ink">sukshmsoft.com</span>. This notice explains
          how we use and protect information when you visit our site or contact us.
        </p>

        <h2 className="text-xl font-bold text-ink mt-10 mb-4">2. Information We Collect</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          If you submit the contact form, we receive your name, email address, selected
          project type, timeline and message. The form includes a hidden anti-spam field.
          Our hosting provider may also process technical request information in its
          security logs. Do not include passwords, payment details or other sensitive
          information in your message.
        </p>

        <h2 className="text-xl font-bold text-ink mt-10 mb-4">3. How We Use Your Information</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          We use enquiry details to respond to you, discuss possible work and provide
          services when agreed. If the site is hosted on Netlify, Netlify processes
          and stores submissions through Netlify Forms; submissions are accessible to
          the site owner in the Netlify dashboard. The browser also loads typefaces
          from Google Fonts, which means it requests font resources from Google.
          We do not currently use analytics or advertising trackers on this site.
          We do not sell enquiry information. We keep it only as long as reasonably
          needed to respond, manage resulting work and meet applicable recordkeeping
          obligations, then delete it when no longer needed.
        </p>

        <h2 className="text-xl font-bold text-ink mt-10 mb-4">4. Your Requests and Contact</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          If you have questions about this Privacy Policy or wish to access, correct,
          or delete your personal data, please contact us at{' '}
          <a href={`mailto:${config.email}`} className="text-brand-600 hover:underline">
            {config.email}
          </a>
          {' '}or call <a href={getPhoneHref(config.phone)} className="text-brand-600 hover:underline">{config.phone}</a>.
        </p>

        <nav className="mt-12 pt-8 border-t border-slate-100 flex flex-col sm:flex-row justify-between gap-4">
          <Link to="/" className="text-sm text-slate-500 hover:text-brand-600 transition-colors">
            ← Back to home
          </Link>
          <Link to="/terms" className="text-sm text-slate-500 hover:text-brand-600 transition-colors">
            Terms of Service →
          </Link>
        </nav>
      </div>
    </section>
  );
}
