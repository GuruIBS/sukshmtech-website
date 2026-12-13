import { Link, useLocation } from 'react-router-dom';
import Logo from './Logo';
import { useContactConfig } from '../context/ContactConfigContext';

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
  { to: '/technologies', label: 'Technologies', key: 'comp-technologies' },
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
              aria-label="Sukshm Technologies home"
            >
              <Logo height={44} wide />
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-8">
              Your in-house engineering team — websites, custom software,
              and AI-driven products. One partner. One outcome.
            </p>
            <div className="flex gap-5">
              <a
                href="#"
                key="social-linkedin"
                className="w-10 h-10 rounded-2xl bg-white/5 flex items-center justify-center text-white hover:bg-brand-500 hover:shadow-glow transition-all duration-300"
                aria-label="LinkedIn"
              >
                <span style={{ fontSize: '20px' }}>in</span>
              </a>
              <a
                href="#"
                key="social-instagram"
                className="w-10 h-10 rounded-2xl bg-white/5 flex items-center justify-center text-white hover:bg-brand-500 hover:shadow-glow transition-all duration-300"
                aria-label="Instagram"
              >
                <span style={{ fontSize: '20px' }}>📷</span>
              </a>
              <a
                href="#"
                key="social-x"
                className="w-10 h-10 rounded-2xl bg-white/5 flex items-center justify-center text-white hover:bg-brand-500 hover:shadow-glow transition-all duration-300"
                aria-label="X"
              >
                <span style={{ fontSize: '20px' }}>𝕏</span>
              </a>
            </div>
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
                  className="text-sm text-slate-300 hover:text-brand-400 transition-colors font-medium"
                >
                  {config.email}
                </a>
              </li>
              <li className="flex items-start gap-4">
                <div className="mt-1 flex-shrink-0 w-5 h-5 text-slate-400">
                  <span style={{ fontSize: '20px' }}>📞</span>
                </div>
                <a
                  href={`tel:${config.phone}`}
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
            © {new Date().getFullYear()} Sukshm Technologies. All rights reserved.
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
