import { Link } from 'react-router-dom';
import { ArrowRight, Mail, Phone } from 'lucide-react';
import SEO from '../components/SEO';
import { getPhoneHref, useContactConfig } from '../context/ContactConfigContext';

export default function NotFound() {
  const { config } = useContactConfig();

  return (
    <section className="section flex flex-col items-center justify-center min-h-[70vh] text-center">
      <SEO path="/404" title="404 — Page Not Found" description="The page you’re looking for doesn’t exist." />

      <div className="w-20 h-20 rounded-full bg-rose-50 flex items-center justify-center text-rose-600 mb-8">
        <span className="text-4xl">404</span>
      </div>
      <h1 className="text-4xl lg:text-6xl font-bold text-ink mb-4">Page not found</h1>
      <p className="text-lg text-slate-600 mb-10 max-w-md">
        Sorry, we couldn’t find the page you’re looking for. It may have been
        moved or deleted.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link
          to="/"
          className="btn btn-primary btn-lg flex items-center gap-2"
        >
          <ArrowRight className="w-4 h-4" /> Back to home
        </Link>
        <Link
          to="/contact"
          className="btn btn-ghost-light btn-lg flex items-center gap-2"
        >
          Contact us
        </Link>
      </div>

      <div className="mt-16 pt-12 border-t border-slate-100 w-full max-w-md">
        <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-6">
          Still need help?
        </h3>
        <div className="space-y-3">
          <div className="flex items-center justify-center gap-3">
            <Mail className="w-4 h-4 text-slate-400" />
            <a
              href={`mailto:${config.email}`}
              className="text-base font-medium text-ink hover:text-brand-600 transition-colors"
            >
              {config.email}
            </a>
          </div>
          <div className="flex items-center justify-center gap-3">
            <Phone className="w-4 h-4 text-slate-400" />
            <a
              href={getPhoneHref(config.phone)}
              className="text-base font-medium text-ink hover:text-brand-600 transition-colors"
            >
              {config.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
