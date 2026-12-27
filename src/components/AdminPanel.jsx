import { useState } from 'react';
import { Mail, Phone, Save, AlertCircle, CheckCircle } from 'lucide-react';
import { DEFAULT_CONTACT_CONFIG, useContactConfig } from '../context/ContactConfigContext';

export default function AdminPanel() {
  const { config, updateConfig, resetConfig } = useContactConfig();
  const [local, setLocal] = useState({ email: config.email, phone: config.phone });
  const [status, setStatus] = useState(null); // 'success' | 'error' | null

  const handleChange = (key, value) => {
    setLocal((prev) => ({ ...prev, [key]: value }));
    setStatus(null);
  };

  const handleSave = (e) => {
    e.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^\+?[\d\s\-()]{7,}$/;

    if (!emailRegex.test(local.email)) {
      setStatus('error');
      return;
    }
    if (!phoneRegex.test(local.phone)) {
      setStatus('error');
      return;
    }

    updateConfig({ email: local.email, phone: local.phone });
    setStatus('success');
    setTimeout(() => setStatus(null), 3000);
  };

  const handleReset = () => {
    setLocal(DEFAULT_CONTACT_CONFIG);
    resetConfig();
    setStatus('success');
    setTimeout(() => setStatus(null), 3000);
  };

  return (
    <section className="section max-w-3xl mx-auto">
      <div className="reveal p-8 lg:p-12 rounded-[2rem] border border-slate-200 bg-white shadow-soft">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-ink">Admin — Contact Settings</h1>
            <p className="text-slate-600">
              Configure the public contact email and phone displayed across the site.
            </p>
          </div>
        </div>

        <form onSubmit={handleSave} className="space-y-6">
          <div className="field">
            <label htmlFor="admin-contact-email" className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-slate-500" />
              <span>Contact Email</span>
            </label>
            <input
              type="email"
              id="admin-contact-email"
              name="email"
              value={local.email}
              onChange={(e) => handleChange('email', e.target.value)}
              placeholder={DEFAULT_CONTACT_CONFIG.email}
              required
              className="field-input"
            />
          </div>

          <div className="field">
            <label htmlFor="admin-contact-phone" className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-slate-500" />
              <span>Contact Phone</span>
            </label>
            <input
              type="tel"
              id="admin-contact-phone"
              name="phone"
              value={local.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
              placeholder={DEFAULT_CONTACT_CONFIG.phone}
              required
              className="field-input"
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              className="btn btn-primary btn-lg flex-1"
            >
              <Save className="w-4 h-4" /> Save changes
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="btn btn-outline-dark btn-lg"
            >
              Reset to defaults
            </button>
          </div>
        </form>

        {status === 'success' ? (
          <div className="mt-6 p-4 rounded-xl bg-emerald-50 border border-emerald-100 flex items-start gap-3">
            <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0" />
            <p className="text-sm text-emerald-700 font-medium">
              Contact details updated successfully.
            </p>
          </div>
        ) : status === 'error' ? (
          <div className="mt-6 p-4 rounded-xl bg-rose-50 border border-rose-100 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-rose-600 flex-shrink-0" />
            <p className="text-sm text-rose-700 font-medium">
              Please enter a valid email and phone number.
            </p>
          </div>
        ) : null}

        <div className="mt-10 pt-8 border-t border-slate-100">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
            Current live values
          </p>
          <div className="mt-2 space-y-2">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-brand-100 flex items-center justify-center text-brand-600 text-xs font-bold">
                @
              </span>
              <span className="text-sm text-ink">{config.email}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-brand-100 flex items-center justify-center text-brand-600 text-xs font-bold">
                📞
              </span>
              <span className="text-sm text-ink">{config.phone}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
