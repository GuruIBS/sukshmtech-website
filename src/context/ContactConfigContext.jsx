import { createContext, useContext, useState, useCallback } from 'react';

const configuredContactPhone = import.meta.env.VITE_CONTACT_PHONE || '+91 8624954249';
const configuredWhatsAppNumber = import.meta.env.VITE_WHATSAPP_NUMBER
  || configuredContactPhone.replace(/\D/g, '');

if (!/^[1-9]\d{6,14}$/.test(configuredWhatsAppNumber)) {
  throw new Error('VITE_WHATSAPP_NUMBER must contain 7–15 digits, including the country code.');
}

export const DEFAULT_CONTACT_CONFIG = {
  email: import.meta.env.VITE_CONTACT_EMAIL || 'admin@sukshmsoft.com',
  phone: configuredContactPhone,
};

export const WHATSAPP_NUMBER = configuredWhatsAppNumber;

export function getPhoneHref(phone) {
  return `tel:${phone.replace(/[^\d+]/g, '')}`;
}

export function getWhatsAppHref(
  message = 'Hi, I would like to learn more about Sukshmsoft Technologies.',
  context,
) {
  const contextualMessage = context ? `${message}\n\nContext: ${context}` : message;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(contextualMessage)}`;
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
