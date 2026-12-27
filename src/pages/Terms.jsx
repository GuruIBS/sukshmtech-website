import { Link } from 'react-router-dom';
import { getPhoneHref, useContactConfig } from '../context/ContactConfigContext';

export default function Terms() {
  const { config } = useContactConfig();
  return (
    <section className="section max-w-3xl mx-auto">
      <div className="reveal p-8 lg:p-12 rounded-[2rem] border border-slate-200 bg-white shadow-soft">
        <div className="mb-10">
          <span className="kicker">Legal</span>
          <h1 className="mt-4 mb-6 text-3xl lg:text-5xl font-bold text-ink">Terms of Service</h1>
          <p className="text-slate-600 text-sm">
            Last updated: {new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>

        <h2 className="text-xl font-bold text-ink mt-12 mb-4">1. Acceptance of Terms</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          These terms apply to your use of the Sukshmsoft Technologies website.
          Separate written agreements govern any project services we agree to provide.
        </p>

        <h2 className="text-xl font-bold text-ink mt-10 mb-4">2. Services</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          Website descriptions are general information, not an offer to perform a
          particular project. Any services, scope, fees, milestones, delivery,
          support and acceptance criteria must be agreed in a separate written
          project agreement before work begins. If that agreement conflicts with
          these website terms, the project agreement applies to that engagement.
        </p>

        <h2 className="text-xl font-bold text-ink mt-10 mb-4">3. Intellectual Property</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          Ownership and licensing for custom project work are defined in the
          signed project agreement. Please review those terms before work begins.
        </p>

        <h2 className="text-xl font-bold text-ink mt-10 mb-4">4. Limitation of Liability</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          To the fullest extent permitted by law, Sukshmsoft Technologies is not liable
          for indirect, incidental, or consequential damages arising from the use or
          inability to use our services.
        </p>

        <h2 className="text-xl font-bold text-ink mt-10 mb-4">5. Contact Us</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          For questions about these Terms, contact us at{' '}
          <a href={`mailto:${config.email}`} className="text-brand-600 hover:underline">
            {config.email}
          </a>
          {' '}or call <a href={getPhoneHref(config.phone)} className="text-brand-600 hover:underline">{config.phone}</a>.
        </p>

        <nav className="mt-12 pt-8 border-t border-slate-100 flex flex-col sm:flex-row justify-between gap-4">
          <Link to="/" className="text-sm text-slate-500 hover:text-brand-600 transition-colors">
            ← Back to home
          </Link>
          <Link to="/privacy" className="text-sm text-slate-500 hover:text-brand-600 transition-colors">
            Privacy Policy →
          </Link>
        </nav>
      </div>
    </section>
  );
}
