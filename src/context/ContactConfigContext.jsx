import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const defaultConfig = {
  email: 'sukshmsoft@outlook.com',
  phone: '8624954249',
};

const ContactConfigContext = createContext(defaultConfig);

export function ContactConfigProvider({ children }) {
  const [config, setConfig] = useState(defaultConfig);

  const updateConfig = useCallback((updates) => {
    setConfig((prev) => ({ ...prev, ...updates }));
  }, []);

  const resetConfig = useCallback(() => {
    setConfig(defaultConfig);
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
