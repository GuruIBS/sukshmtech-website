import { createContext, useContext, useState, useCallback } from 'react';

export const DEFAULT_CONTACT_CONFIG = {
  email: import.meta.env.VITE_CONTACT_EMAIL || 'admin@sukshmsoft.com',
  phone: import.meta.env.VITE_CONTACT_PHONE || '+91 8624954249',
};

export function getPhoneHref(phone) {
  return `tel:${phone.replace(/[^\d+]/g, '')}`;
}

const ContactConfigContext = createContext(DEFAULT_CONTACT_CONFIG);

export function ContactConfigProvider({ children }) {
  const [config, setConfig] = useState(DEFAULT_CONTACT_CONFIG);

  const updateConfig = useCallback((updates) => {
    setConfig((prev) => ({ ...prev, ...updates }));
  }, []);

  const resetConfig = useCallback(() => {
    setConfig(DEFAULT_CONTACT_CONFIG);
  }, []);

  return (
    <ContactConfigContext.Provider value={{ config, updateConfig, resetConfig }}>
      {children}
    </ContactConfigContext.Provider>
  );
}

export function useContactConfig() {
  return useContext(ContactConfigContext);
}
