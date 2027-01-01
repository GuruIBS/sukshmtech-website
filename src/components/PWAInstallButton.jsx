import { useEffect, useRef, useState } from 'react';
import { Download, X } from 'lucide-react';

function isInstalledApp() {
  return window.matchMedia('(display-mode: standalone)').matches
    || window.navigator.standalone === true;
}

function getInstallInstructions() {
  const userAgent = window.navigator.userAgent;
  const isAppleMobile = /iPad|iPhone|iPod/.test(userAgent)
    || (window.navigator.platform === 'MacIntel' && window.navigator.maxTouchPoints > 1);

  if (isAppleMobile) {
    return {
      browser: 'Safari on iPhone or iPad',
      steps: [
        'Open this website in Safari.',
        'Tap the Share button.',
        'Choose “Add to Home Screen”, then tap “Add”.',
      ],
    };
  }

  if (/Android/i.test(userAgent)) {
    return {
      browser: 'Chrome on Android',
      steps: [
        'Open this website in Chrome.',
        'Tap the browser menu.',
        'Choose “Install app” or “Add to Home screen”.',
      ],
    };
  }

  return {
    browser: 'Chrome or Edge on your computer',
    steps: [
      'Open this website in Chrome or Edge.',
      'Open the browser menu.',
      'Choose “Install Sukshmsoft Technologies” or “Install app”.',
    ],
  };
}

export default function PWAInstallButton({ className = '', compact = false }) {
  const [installPrompt, setInstallPrompt] = useState(null);
  const [isInstalled, setIsInstalled] = useState(isInstalledApp);
  const [showInstructions, setShowInstructions] = useState(false);
  const [error, setError] = useState('');
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const instructions = getInstallInstructions();

  useEffect(() => {
    const handleBeforeInstallPrompt = (event) => {
      event.preventDefault();
      setInstallPrompt(event);
    };
    const handleAppInstalled = () => {
      setIsInstalled(true);
      setInstallPrompt(null);
      setShowInstructions(false);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  useEffect(() => {
    if (showInstructions) {
      if (!dialogRef.current?.open) dialogRef.current?.showModal();
      closeButtonRef.current?.focus();
    } else if (dialogRef.current?.open) {
      dialogRef.current.close();
    }
  }, [showInstructions]);

  const handleInstall = async () => {
    setError('');

    if (!installPrompt) {
      setShowInstructions(true);
      return;
    }

    const prompt = installPrompt;
    setInstallPrompt(null);
    try {
      await prompt.prompt();
      const { outcome } = await prompt.userChoice;
      if (outcome === 'accepted') setIsInstalled(true);
    } catch (installError) {
      console.error('The browser could not start the app installation prompt.', installError);
      setError('The install prompt could not be opened. Use your browser menu to install this app.');
      setShowInstructions(true);
    }
  };

  if (isInstalled) return null;

  return (
    <>
      <button
        type="button"
        onClick={handleInstall}
        aria-label="Install Sukshmsoft Technologies app"
        className={className}
      >
        <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span className={compact ? 'sr-only' : ''}>Install app</span>
      </button>
      {error ? <span role="status" className="sr-only">{error}</span> : null}
      <dialog
        ref={dialogRef}
        aria-labelledby="pwa-install-title"
        onClose={() => setShowInstructions(false)}
        className="w-[calc(100%-2rem)] max-w-md rounded-2xl border border-slate-200 bg-white p-0 text-ink shadow-2xl backdrop:bg-ink/60"
      >
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-violet-700">
                Add to your device
              </p>
              <h2 id="pwa-install-title" className="mt-2 text-2xl font-bold">
                Install Sukshmsoft
              </h2>
            </div>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setShowInstructions(false)}
              aria-label="Close install instructions"
              className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
          <p className="mt-4 text-sm text-slate-600">
            Follow these steps in {instructions.browser}:
          </p>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-slate-700">
            {instructions.steps.map((step) => <li key={step}>{step}</li>)}
          </ol>
          <p className="mt-5 text-xs leading-relaxed text-slate-500">
            Installation is offered by your browser when supported. The website must be
            opened over HTTPS.
          </p>
        </div>
      </dialog>
    </>
  );
}
