import { Link } from 'react-router-dom';

export default function Privacy() {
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
          Sukshm Technologies ('we', 'us', 'our') operates the website
          <span className="font-medium text-ink">sukshmsoft.com</span>. This Privacy Policy explains how we collect,
          use, disclose, and protect your information when you visit our site or contact us.
        </p>

        <h2 className="text-xl font-bold text-ink mt-10 mb-4">2. Information We Collect</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          We may collect personal information such as your name, email address, phone
          number, and message content when you submit our contact form. We may also
          collect non-personal usage data (browser type, pages visited) for analytics.
        </p>

        <h2 className="text-xl font-bold text-ink mt-10 mb-4">3. How We Use Your Information</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          We use your information to respond to your inquiries, provide quotes,
          deliver services, and improve our website. We do not sell your personal
          data to third parties.
        </p>

        <h2 className="text-xl font-bold text-ink mt-10 mb-4">4. Contact Us</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          If you have questions about this Privacy Policy or wish to access, correct,
          or delete your personal data, please contact us at{' '}
          <a href="mailto:sukshmsoft@outlook.com" className="text-brand-600 hover:underline">
            sukshmsoft@outlook.com
          </a>
          or call <a href="tel:8624954249" className="text-brand-600 hover:underline">8624954249</a>.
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
