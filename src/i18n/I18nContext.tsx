import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { TRANSLATIONS, type Language, type Translations } from './translations';

const STORAGE_KEY = 'miscontroles.language';

interface I18nContextValue {
  lang: Language;
  setLang: (next: Language) => void;
  t: Translations;
}

const I18nContext = createContext<I18nContextValue | null>(null);

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'es';
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'es') return saved;
  } catch {
    // ignore storage restrictions
  }
  return 'es';
}

function setMetaContent(selector: string, content: string) {
  document.head.querySelector<HTMLMetaElement>(selector)?.setAttribute('content', content);
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>(getInitialLanguage);

  useEffect(() => {
    const t = TRANSLATIONS[lang];
    document.documentElement.lang = lang;
    document.title = t.docTitle;
    setMetaContent('meta[name="description"]', t.docDescription);
    setMetaContent('meta[property="og:title"]', t.docTitle);
    setMetaContent('meta[property="og:description"]', t.docDescription);
    setMetaContent('meta[property="og:locale"]', lang === 'es' ? 'es_ES' : 'en_US');
    setMetaContent('meta[name="twitter:title"]', t.docTitle);
    setMetaContent('meta[name="twitter:description"]', t.docDescription);
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // ignore storage restrictions
    }
  }, [lang]);

  return (
    <I18nContext.Provider value={{ lang, setLang, t: TRANSLATIONS[lang] }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error('useI18n must be used within I18nProvider');
  }
  return ctx;
}
