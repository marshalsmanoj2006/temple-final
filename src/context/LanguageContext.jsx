import { createContext, useContext, useEffect, useState } from 'react';

const LanguageContext = createContext(null);

const STORAGE_KEY = 'orkkatteri-temple-lang';

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved === 'en' || saved === 'ml' ? saved : 'ml';
    } catch {
      return 'ml';
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors in restricted contexts
    }
    document.documentElement.lang = lang === 'ml' ? 'ml' : 'en';
  }, [lang]);

  // Helper to pick localized text from `{ ml, en }` objects or return plain strings safely
  const t = (value) => {
    if (value == null) return '';
    if (typeof value === 'string') return value;
    return value[lang] ?? value.ml ?? value.en ?? '';
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
