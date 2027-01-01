import { Link, useLocation } from 'react-router-dom';
import Logo from './Logo';
import { getPhoneHref, useContactConfig } from '../context/ContactConfigContext';

const navLinks = [
  { to: '/services', label: 'Websites', key: 'nav-websites' },
  { to: '/services', label: 'Custom solutions', key: 'nav-custom' },
  { to: '/services', label: 'AI-driven solutions', key: 'nav-ai' },
  { to: '/services', label: 'Product engineering', key: 'nav-product' },
];

const companyLinks = [
  { to: '/about', label: 'About', key: 'comp-about' },
  { to: '/industries', label: 'Industries', key: 'comp-industries' },
  { to: '/case-studies', label: 'Case studies', key: 'comp-case-studies' },
  { to: '/technologies', label: 'Engineering approach', key: 'comp-engineering' },
  { to: '/process', label: 'Process', key: 'comp-process' },
  { to: '/product', label: 'Sukshmsoft Retailer', key: 'comp-product' },
  { to: '/contact', label: 'Contact', key: 'comp-contact' },
  { to: '/privacy', label: 'Privacy Policy', key: 'comp-privacy' },
  { to: '/terms', label: 'Terms of Service', key: 'comp-terms' },
];

export default function Footer() {
  const { config } = useContactConfig();
  const location = useLocation();

  const isActive = (to) => location.pathname === to;

  return (
    <footer className="site-footer bg-ink text-white border-t border-white/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="grid md:grid-cols-12 gap-8 lg:gap-16">
          <div className="md:col-span-4 lg:col-span-3">
            <Link
              to="/"
              className="flex items-center gap-2.5 mb-8"
              aria-label="Sukshmsoft Technologies home"
            >
              <Logo height={64} wide textVariant="light" />
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-8">
              Custom software, websites and AI-enabled workflows shaped around
              each business&apos;s requirements.
            </p>
          </div>

          <div className="md:col-span-3 lg:col-span-3">
            <h4 className="text-xs font-black text-white uppercase tracking-widest mb-8">
              Services
            </h4>
            <ul className="space-y-4">
              {navLinks.map((l) => (
                <li key={l.key}>
                  <Link
                    to={l.to}
                    className={`text-sm text-slate-400 hover:text-brand-400 transition-colors ${
                      isActive(l.to) ? 'text-brand-400 font-bold' : ''
                    }`}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 lg:col-span-3">
            <h4 className="text-xs font-black text-white uppercase tracking-widest mb-8">
              Company
            </h4>
            <ul className="space-y-4">
              {companyLinks.map((l) => (
                <li key={l.key}>
                  <Link
                    to={l.to}
                    className={`text-sm text-slate-400 hover:text-brand-400 transition-colors ${
                      isActive(l.to) ? 'text-brand-400 font-bold' : ''
                    }`}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2 lg:col-span-3">
            <h4 className="text-xs font-black text-white uppercase tracking-widest mb-8">
              Get in touch
            </h4>
            <ul className="space-y-5">
              <li className="flex items-start gap-4">
                <div className="mt-1 flex-shrink-0 w-5 h-5 text-slate-400">
                  <span style={{ fontSize: '20px' }}>✉️</span>
                </div>
                <a
                  href={`mailto:${config.email}`}
                  className="min-w-0 break-all text-sm text-slate-300 hover:text-brand-400 transition-colors font-medium"
                >
                  {config.email}
                </a>
              </li>
              <li className="flex items-start gap-4">
                <div className="mt-1 flex-shrink-0 w-5 h-5 text-slate-400">
                  <span style={{ fontSize: '20px' }}>📞</span>
                </div>
                <a
                  href={getPhoneHref(config.phone)}
                  className="text-sm text-slate-300 hover:text-brand-400 transition-colors font-medium"
                >
                  {config.phone}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-20 pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-slate-500 font-medium">
            © {new Date().getFullYear()} Sukshmsoft Technologies. All rights reserved.
          </p>
          <div className="flex gap-8 text-xs text-slate-500">
            <Link to="/privacy" className="hover:text-brand-400 transition-colors font-medium">
              Privacy
            </Link>
            <Link to="/terms" className="hover:text-brand-400 transition-colors font-medium">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
