import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { getPhoneHref, useContactConfig } from '../context/ContactConfigContext';

const CONSENT_STORAGE_KEY = 'sukshmsoft-contact-notice-accepted';

function readConsent() {
  try {
    return window.sessionStorage.getItem(CONSENT_STORAGE_KEY) === 'true';
  } catch (error) {
    console.error('Could not read contact notice consent from session storage.', error);
    return false;
  }
}

function isContactAction(href) {
  return /^(mailto:|tel:)/i.test(href) || /^https:\/\/wa\.me(?:\/|$)/i.test(href);
}

export default function ContactNotice({ children }) {
  const { config } = useContactConfig();
  const { pathname } = useLocation();
  const [isAccepted, setIsAccepted] = useState(readConsent);
  const acceptedRef = useRef(isAccepted);
  const [isOpen, setIsOpen] = useState(() => pathname === '/contact' && !isAccepted);
  const pendingActionRef = useRef(null);
  const [pendingLink, setPendingLink] = useState(null);
  const returnFocusRef = useRef(null);
  const dialogRef = useRef(null);
  const continueActionRef = useRef(null);

  useEffect(() => {
    if (pathname === '/contact' && !acceptedRef.current) {
      returnFocusRef.current = document.activeElement;
      setIsOpen(true);
    }
  }, [pathname]);

  useEffect(() => {
    if (isOpen) {
      continueActionRef.current?.focus();
      return;
    }

    if (returnFocusRef.current?.isConnected) returnFocusRef.current.focus();
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  const showNotice = (action) => {
    if (acceptedRef.current) {
      action?.();
      return;
    }

    if (!isOpen) returnFocusRef.current = document.activeElement;
    if (action) pendingActionRef.current = action;
    setIsOpen(true);
  };

  const handleClickCapture = (event) => {
    const anchor = event.target instanceof Element
      ? event.target.closest('a[href]')
      : null;
    if (!anchor) return;

    if (
      acceptedRef.current
      || anchor === continueActionRef.current
      || !isContactAction(anchor.href)
    ) return;

    event.preventDefault();
    pendingActionRef.current = null;
    setPendingLink({
      href: anchor.href,
      target: anchor.target,
      rel: anchor.rel,
    });
    showNotice();
  };

  const handleSubmitCapture = (event) => {
    if (acceptedRef.current) return;

    const form = event.target;
    if (form.tagName !== 'FORM' || form.getAttribute('name') !== 'contact') return;

    event.preventDefault();
    event.stopPropagation();
    const submitter = event.nativeEvent.submitter;
    setPendingLink(null);
    showNotice(() => {
      if (submitter) form.requestSubmit(submitter);
      else form.requestSubmit();
    });
  };

  const handleContinue = (event) => {
    if (acceptedRef.current) {
      event.preventDefault();
      return;
    }

    acceptedRef.current = true;
    setIsAccepted(true);
    try {
      window.sessionStorage.setItem(CONSENT_STORAGE_KEY, 'true');
    } catch (error) {
      console.error('Could not save contact notice consent to session storage.', error);
    }

    const pendingAction = pendingActionRef.current;
    pendingActionRef.current = null;
    if (pendingLink) {
      window.setTimeout(() => {
        setPendingLink(null);
        setIsOpen(false);
      }, 0);
    } else {
      setIsOpen(false);
      pendingAction?.();
    }
  };

  const handleDialogKeyDown = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      pendingActionRef.current = null;
      setPendingLink(null);
      setIsOpen(false);
      return;
    }

    if (event.key !== 'Tab') return;

    const focusableElements = dialogRef.current?.querySelectorAll(
      'a[href], button:not([disabled])',
    );
    if (!focusableElements?.length) {
      event.preventDefault();
      return;
    }

    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];
    if (event.shiftKey && document.activeElement === firstElement) {
      event.preventDefault();
      lastElement.focus();
    } else if (!event.shiftKey && document.activeElement === lastElement) {
      event.preventDefault();
      firstElement.focus();
    }
  };

  return (
    <div onClickCapture={handleClickCapture} onSubmitCapture={handleSubmitCapture}>
      <div aria-hidden={isOpen}>{children}</div>
      {isOpen ? (
        <div className="fixed inset-0 z-[60] flex items-center justify-center overflow-hidden bg-slate-950/80 p-4 backdrop-blur-sm sm:p-6">
          <section
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-notice-title"
            aria-describedby="contact-notice-description"
            onKeyDown={handleDialogKeyDown}
            className="max-h-[calc(100dvh-2rem)] w-full max-w-4xl overflow-y-auto rounded-[2rem] border border-white/10 bg-[#0d1728] px-6 py-6 text-center text-white shadow-2xl sm:px-10 sm:py-6"
          >
            <div
              aria-hidden="true"
              className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white text-3xl font-black text-ink shadow-[0_0_36px_rgba(255,255,255,0.12)]"
            >
              S
            </div>
            <p className="mt-3 text-sm font-bold uppercase tracking-[0.2em] text-brand-400">
              Sukshmsoft Technologies
            </p>
            <h2 id="contact-notice-title" className="mt-2 text-2xl font-black sm:text-3xl">
              Welcome to Sukshmsoft
            </h2>
            <p
              id="contact-notice-description"
              className="mx-auto mt-4 max-w-3xl text-base leading-relaxed text-slate-300"
            >
              This website shares general information about our services. Project
              scope, pricing, timelines and availability may change. Please contact
              us to confirm current details before making a decision. An enquiry or
              chat does not confirm a booking or agreement.
            </p>
            <div className="mt-4 space-y-1 text-sm text-slate-300 sm:text-base">
              <p>
                <strong className="text-white">Call us:</strong>{' '}
                <a href={getPhoneHref(config.phone)} className="underline underline-offset-4 hover:text-white">
                  {config.phone}
                </a>
              </p>
              <p>
                <strong className="text-white">Email:</strong>{' '}
                <a href={`mailto:${config.email}`} className="break-all underline underline-offset-4 hover:text-white">
                  {config.email}
                </a>
              </p>
            </div>
            {pendingLink ? (
              <a
                ref={continueActionRef}
                href={pendingLink.href}
                target={pendingLink.target || undefined}
                rel={pendingLink.target === '_blank' ? (pendingLink.rel || 'noopener noreferrer') : pendingLink.rel || undefined}
                onClick={handleContinue}
                className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-brand-500 px-9 py-3 font-bold text-ink transition hover:bg-brand-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0d1728]"
              >
                I Agree &amp; Continue
              </a>
            ) : (
              <button
                ref={continueActionRef}
                type="button"
                onClick={handleContinue}
                className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-brand-500 px-9 py-3 font-bold text-ink transition hover:bg-brand-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0d1728]"
              >
                I Agree &amp; Continue
              </button>
            )}
          </section>
        </div>
      ) : null}
    </div>
  );
}
