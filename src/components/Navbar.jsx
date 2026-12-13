import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Logo from './Logo';
import { useContactConfig } from '../context/ContactConfigContext';

const links = [
  { to: '/services', label: 'Services' },
  { to: '/industries', label: 'Industries' },
  { to: '/case-studies', label: 'Case studies' },
  { to: '/technologies', label: 'Technologies' },
  { to: '/about', label: 'About' },
  { to: '/process', label: 'Process' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const { config } = useContactConfig();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActive = (to) => location.pathname === to;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled
          ? 'bg-white/85 backdrop-blur-md border-b border-slate-100 shadow-soft'
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 lg:h-24">
          <Link
            to="/"
            className="flex items-center gap-2.5"
            aria-label="Sukshm Technologies home"
          >
            <Logo height={40} wide />
          </Link>

          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-ink/70 hover:text-brand-600 transition-colors ${
                  isActive(link.to) ? 'text-brand-600 font-bold' : ''
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/contact"
              className="ml-4 btn-primary px-6 py-3 text-sm font-bold shadow-soft hover:shadow-brand-500/40 transition-all"
            >
              Start your project
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <button
              className={`lg:hidden p-2.5 rounded-2xl text-ink/70 hover:bg-brand-50 transition-colors ${
                open ? 'text-brand-600' : ''
              }`}
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-label={open ? 'Close menu' : 'Open menu'}
            >
              {open ? <span className="text-xl">✕</span> : <span className="text-xl">☰</span>}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="lg:hidden bg-white border-b border-slate-100">
          <div className="container mx-auto px-4 py-6 space-y-4">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="block px-3 py-2.5 rounded-xl text-sm font-medium text-ink/70 hover:bg-slate hover:text-brand-600 transition-colors"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/contact"
              className="block w-full btn-primary text-center px-4 py-3 shadow-soft"
              onClick={() => setOpen(false)}
            >
              Start a project
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
