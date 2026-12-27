import { useState } from 'react';

export default function ErrorBoundary({ children, fallback }) {
  const [hasError, setHasError] = useState(false);
  const [error, setError] = useState(null);

  if (hasError) {
    if (fallback) return fallback;

    return (
      <section className="flex items-center justify-center min-h-screen bg-white p-8">
        <div className="max-w-md text-center">
          <div className="w-16 h-16 rounded-full bg-rose-50 flex items-center justify-center text-rose-600 mx-auto mb-6">
            <span style={{ fontSize: '32px' }}>&#128561;</span>
          </div>
          <h2 className="text-2xl font-bold text-ink mb-3">Something went wrong</h2>
          <p className="text-slate-600 mb-6">{error?.message || 'Unknown error'}</p>
          <button
            onClick={() => {
              setHasError(false);
              setError(null);
              window.location.reload();
            }}
            className="btn btn-primary flex items-center gap-2 mx-auto"
          >
            <span style={{ fontSize: '20px', marginRight: '8px' }}>&#8635;</span> Refresh page
          </button>
        </div>
      </section>
    );
  }

  return children;
}
