import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { RELEASE_INFO } from '../../data/projectData';
import { useI18n } from '../../i18n/I18nContext';
import { BrandLogo } from '../ui/BrandLogo';
import { Container } from '../ui/Container';
import { LanguageToggle } from '../ui/LanguageToggle';
import { ThemeToggle, type ThemeMode } from '../ui/ThemeToggle';

interface HeaderProps {
  theme: ThemeMode;
  onThemeChange: (next: ThemeMode) => void;
}

export function Header({ theme, onThemeChange }: HeaderProps) {
  const { t } = useI18n();
  const [menuOpen, setMenuOpen] = useState(false);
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
      <Container className="flex h-16 items-center justify-between gap-8">
        <a
          href="#inicio"
          className="inline-flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-mc-text whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mc-primary/60 rounded-md"
        >
          <BrandLogo size={26} />
          <span>MisControles</span>
        </a>

        <nav
          aria-label={t.nav.label}
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-mc-muted"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-mc-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mc-primary/60 rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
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
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-mc-border text-mc-text lg:hidden transition-colors hover:bg-mc-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mc-primary/60 cursor-pointer"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </Container>

      {menuOpen && (
        <div
          ref={mobileMenuRef}
          id="mobile-menu"
          className="border-t border-mc-border bg-mc-surface lg:hidden"
        >
          <Container className="flex flex-col gap-1 py-4">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-3 text-sm font-medium text-mc-text transition-colors hover:bg-mc-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mc-primary/60"
              >
                {item.label}
              </a>
            ))}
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
