import { useEffect, useState } from 'react';
import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { DownloadsSection } from './components/sections/DownloadsSection';
import { FaqSection } from './components/sections/FaqSection';
import { FeaturesBentoSection } from './components/sections/FeaturesBentoSection';
import { HeroSection } from './components/sections/HeroSection';
import { ProblemSolutionSection } from './components/sections/ProblemSolutionSection';
import { SecuritySection } from './components/sections/SecuritySection';
import type { ThemeMode } from './components/ui/ThemeToggle';
import { I18nProvider, useI18n } from './i18n/I18nContext';

function getInitialTheme(): ThemeMode {
  if (typeof document !== 'undefined' && document.documentElement.classList.contains('dark')) {
    return 'dark';
  }
  return 'light';
}

function PageContent() {
  const { t } = useI18n();
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('miscontroles.theme', theme);
    } catch {
      // ignore storage restrictions
    }
  }, [theme]);

  return (
    <div className="min-h-screen bg-mc-bg text-mc-text transition-colors duration-200">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-mc-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-mc-primary-fg focus:outline-none focus:ring-2 focus:ring-mc-primary/60 focus:ring-offset-2 focus:ring-offset-mc-bg"
      >
        {t.nav.skipToContent}
      </a>
      <Header theme={theme} onThemeChange={setTheme} />
      <main id="contenido" tabIndex={-1} className="scroll-mt-16 focus:outline-none">
        <HeroSection theme={theme} onThemeChange={setTheme} />
        <ProblemSolutionSection />
        <FeaturesBentoSection />
        <SecuritySection />
        <FaqSection />
        <DownloadsSection />
      </main>
      <Footer theme={theme} onThemeChange={setTheme} />
    </div>
  );
}

export default function App() {
  return (
    <I18nProvider>
      <PageContent />
    </I18nProvider>
  );
}
