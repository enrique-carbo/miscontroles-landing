import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { RELEASE_INFO } from '../../data/projectData';
import { useI18n } from '../../i18n/I18nContext';
import { BrandLogo } from '../ui/BrandLogo';
import { Container } from '../ui/Container';
import { LanguageToggle } from '../ui/LanguageToggle';
import { ThemeToggle, type ThemeMode } from '../ui/ThemeToggle';

const NAV_IDS = ['para-quien', 'funciones', 'privacidad', 'preguntas', 'descargas'] as const;
const OBSERVED_IDS = ['inicio', ...NAV_IDS];

interface HeaderProps {
  theme: ThemeMode;
  onThemeChange: (next: ThemeMode) => void;
}

export function Header({ theme, onThemeChange }: HeaderProps) {
  const { t } = useI18n();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  const navItems = [
    { label: t.nav.audience, href: '#para-quien' },
    { label: t.nav.features, href: '#funciones' },
    { label: t.nav.privacy, href: '#privacidad' },
    { label: t.nav.faq, href: '#preguntas' },
    { label: t.nav.download, href: '#descargas' },
  ];

  const ctaFullLabel = t.nav.ctaFull.replace('{version}', RELEASE_INFO.tag);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const sections = OBSERVED_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    );

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const firstFocusable = mobileMenuRef.current?.querySelector<HTMLElement>('a[href], button');
    firstFocusable?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
        return;
      }
      if (event.key !== 'Tab') return;

      const focusables = Array.from(
        headerRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? [],
      ).filter((el) => el.offsetParent !== null);
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 border-b border-mc-border/80 bg-mc-bg/90 backdrop-blur-md"
    >
      <Container className="flex h-16 items-center justify-between gap-6">
        <a
          href="#inicio"
          className="inline-flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-mc-text whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mc-primary/60 rounded-md"
        >
          <BrandLogo size={26} />
          <span>MisControles</span>
        </a>

        <nav
          aria-label={t.nav.label}
          className="hidden xl:flex items-center gap-6 text-sm font-medium"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.href.slice(1);
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                className={`whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mc-primary/60 rounded-sm ${
                  isActive
                    ? 'text-mc-text underline decoration-mc-primary decoration-2 underline-offset-8'
                    : 'text-mc-muted hover:text-mc-text'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div className="hidden xl:flex items-center gap-2">
            <LanguageToggle />
            <ThemeToggle theme={theme} onChange={onThemeChange} />
          </div>
          <a
            href="#descargas"
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-mc-primary px-4 py-2 text-xs font-semibold text-mc-primary-fg whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-mc-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mc-primary/60"
          >
            {t.nav.ctaShort}
          </a>
          <button
            ref={menuButtonRef}
            type="button"
            aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-mc-border text-mc-text xl:hidden transition-colors hover:bg-mc-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mc-primary/60 cursor-pointer"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </Container>

      {menuOpen && (
        <div
          ref={mobileMenuRef}
          id="mobile-menu"
          className="border-t border-mc-border bg-mc-surface xl:hidden"
        >
          <Container className="flex flex-col gap-1 py-4">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.slice(1);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={() => setMenuOpen(false)}
                  className={`rounded-lg px-3 py-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mc-primary/60 ${
                    isActive
                      ? 'bg-mc-surface-muted text-mc-text'
                      : 'text-mc-text hover:bg-mc-surface-muted'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <div className="mt-3 flex items-center justify-between border-t border-mc-border pt-4">
              <span className="text-xs font-medium text-mc-muted">{t.controls.language}</span>
              <LanguageToggle />
            </div>
            <div className="mt-3 flex items-center justify-between pt-1">
              <span className="text-xs font-medium text-mc-muted">{t.controls.appearance}</span>
              <ThemeToggle theme={theme} onChange={onThemeChange} />
            </div>
            <a
              href="#descargas"
              onClick={() => setMenuOpen(false)}
              className="mt-4 inline-flex h-11 items-center justify-center rounded-lg bg-mc-primary px-4 text-sm font-semibold text-mc-primary-fg transition-colors hover:bg-mc-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mc-primary/60"
            >
              {ctaFullLabel}
            </a>
          </Container>
        </div>
      )}
    </header>
  );
}
