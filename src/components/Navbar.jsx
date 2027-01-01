import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Logo from './Logo';
import WhatsAppLink from './WhatsAppLink';
import PWAInstallButton from './PWAInstallButton';

const links = [
  { to: '/services', label: 'Services' },
  { to: '/ai', label: 'AI solutions' },
  { to: '/security', label: 'Security' },
  { to: '/how-we-work', label: 'How we work' },
  { to: '/case-studies', label: 'Case studies' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

const darkHeaderPaths = new Set([
  '/',
  '/ai',
  '/security',
  '/how-we-work',
  '/contact',
]);

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const isActive = (to) => location.pathname === to;
  const useLightHeader = scrolled === false && darkHeaderPaths.has(location.pathname);
  const linkColor = useLightHeader
    ? 'text-white/85 hover:text-cyan-300'
    : 'text-ink/70 hover:text-brand-600';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled
          ? 'bg-paper/95 backdrop-blur-xl border-b border-slate-200/80 shadow-soft'
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-6 h-20 lg:h-24">
          <Link
            to="/"
            className="flex shrink-0 items-center gap-2.5"
            aria-label="Sukshmsoft Technologies home"
          >
            <Logo height={56} wide textVariant={useLightHeader ? 'light' : 'dark'} />
          </Link>

          <nav className="hidden min-w-0 flex-1 items-center justify-end gap-2 whitespace-nowrap text-xs font-medium lg:flex xl:gap-4 xl:text-sm">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`${linkColor} transition-colors ${
                  isActive(link.to)
                    ? useLightHeader
                      ? 'text-cyan-300 font-bold'
                      : 'text-brand-600 font-bold'
                    : ''
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/contact"
              className="btn-primary shrink-0 px-3 py-2 text-xs font-bold shadow-soft hover:shadow-brand-500/40 transition-all"
            >
              Start your project
            </Link>
            <WhatsAppLink
              context="navigation"
              className="shrink-0 rounded-xl border border-emerald-500/30 px-3 py-1.5 text-xs font-bold text-emerald-700 transition-colors hover:bg-emerald-50"
            >
              WhatsApp
            </WhatsAppLink>
            <PWAInstallButton
              compact
              className={`shrink-0 rounded-xl border p-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 ${
                useLightHeader
                  ? 'border-white/30 text-white hover:bg-white/10'
                  : 'border-slate-300 text-ink hover:bg-slate-100'
              }`}
            />
          </nav>

          <div className="flex items-center gap-3 lg:hidden">
            <button
              className={`lg:hidden p-2.5 rounded-2xl transition-colors ${
                useLightHeader
                  ? 'text-white hover:bg-white/10'
                  : 'text-ink/70 hover:bg-brand-50'
              } ${
                open ? (useLightHeader ? 'text-cyan-300' : 'text-brand-600') : ''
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
        <div className="lg:hidden bg-paper border-b border-slate-200">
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
              className="block w-full btn-primary px-4 py-3 text-center text-sm shadow-soft"
              onClick={() => setOpen(false)}
            >
              Start a project
            </Link>
            <WhatsAppLink
              context="mobile navigation"
              className="w-full rounded-xl border border-emerald-500/30 px-4 py-3 text-sm font-bold text-emerald-700 transition-colors hover:bg-emerald-50"
            >
              Chat on WhatsApp
            </WhatsAppLink>
            <PWAInstallButton
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-300 px-4 py-3 text-sm font-bold text-ink transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
            />
          </div>
        </div>
      )}
    </header>
  );
}
