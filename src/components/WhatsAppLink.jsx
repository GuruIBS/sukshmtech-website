import { MessageCircle } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { getWhatsAppHref } from '../context/ContactConfigContext';

function trackWhatsAppClick(context, pagePath) {
  const eventData = {
    context: context || pagePath,
    page_path: pagePath,
  };

  if (typeof window.gtag === 'function') {
    window.gtag('event', 'whatsapp_click', eventData);
  } else if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({ event: 'whatsapp_click', ...eventData });
  }
}

export default function WhatsAppLink({
  children = 'Chat on WhatsApp',
  className = '',
  context,
  message,
  floating = false,
}) {
  const { pathname } = useLocation();
  const messageContext = context || (floating ? pathname : undefined);

  if (floating && pathname === '/contact') return null;

  return (
    <a
      href={getWhatsAppHref(message, messageContext)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={floating ? 'Chat with Sukshmsoft Technologies on WhatsApp' : undefined}
      onClick={() => trackWhatsAppClick(context, pathname)}
      className={`${floating
        ? 'whatsapp-floating fixed z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105 hover:bg-[#1fb95a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 sm:h-auto sm:w-auto sm:gap-2 sm:px-5 sm:py-3'
        : 'inline-flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2'} ${className}`}
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span className={floating ? 'sr-only sm:not-sr-only' : ''}>{children}</span>
    </a>
  );
}
