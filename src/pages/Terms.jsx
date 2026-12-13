import { Link } from 'react-router-dom';

export default function Terms() {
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
          By accessing or using the Sukshm Technologies website and services, you
          agree to be bound by these Terms of Service. If you do not agree, please
          do not use our services.
        </p>

        <h2 className="text-xl font-bold text-ink mt-10 mb-4">2. Services</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          We provide website development, custom business software, AI-driven
          solutions, and product engineering. Project scope, timelines, and pricing
          are agreed upon in writing before work begins.
        </p>

        <h2 className="text-xl font-bold text-ink mt-10 mb-4">3. Intellectual Property</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          All content on this website — including the logo, text, design, and code —
          is the property of Sukshm Technologies and is protected by copyright and
          trademark laws. Custom work delivered to clients transfers upon full
          payment per the signed agreement.
        </p>

        <h2 className="text-xl font-bold text-ink mt-10 mb-4">4. Limitation of Liability</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          To the fullest extent permitted by law, Sukshm Technologies is not liable
          for indirect, incidental, or consequential damages arising from the use or
          inability to use our services.
        </p>

        <h2 className="text-xl font-bold text-ink mt-10 mb-4">5. Contact Us</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          For questions about these Terms, contact us at{' '}
          <a href="mailto:sukshmsoft@outlook.com" className="text-brand-600 hover:underline">
            sukshmsoft@outlook.com
          </a>
          or call <a href="tel:8624954249" className="text-brand-600 hover:underline">8624954249</a>.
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
