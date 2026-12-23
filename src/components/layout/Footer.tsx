import { ArrowUpRight } from 'lucide-react';
import {
  DONATE_URL,
  GUIDE_URL,
  ISSUES_URL,
  LICENSE_URL,
  RELEASES_URL,
  REPO_URL,
} from '../../data/projectData';
import { useI18n } from '../../i18n/I18nContext';
import { BrandLogo } from '../ui/BrandLogo';
import { Container } from '../ui/Container';

export function Footer() {
  const { t } = useI18n();

  const navItems = [
    { label: t.nav.audience, href: '#para-quien' },
    { label: t.nav.features, href: '#funciones' },
    { label: t.nav.privacy, href: '#privacidad' },
    { label: t.nav.faq, href: '#preguntas' },
    { label: t.nav.download, href: '#descargas' },
  ];

  return (
    <footer className="border-t border-mc-border bg-mc-bg">
      <Container className="py-12 sm:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href="#inicio"
              className="inline-flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-mc-text rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mc-primary/60"
            >
              <BrandLogo size={24} />
              <span>MisControles</span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-mc-muted">
              {t.footer.description}
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-mc-text">{t.footer.colSections}</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-mc-muted">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="rounded-sm transition-colors hover:text-mc-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mc-primary/60"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-sm font-semibold text-mc-text">{t.footer.colLinks}</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-mc-muted">
              <li>
                <a
                  href={GUIDE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-sm transition-colors hover:text-mc-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mc-primary/60"
                >
                  <span>{t.footer.linkGuide}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={DONATE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-sm transition-colors hover:text-mc-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mc-primary/60"
                >
                  <span>{t.footer.linkDonate}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={RELEASES_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-sm transition-colors hover:text-mc-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mc-primary/60"
                >
                  <span>{t.footer.linkDownload}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={ISSUES_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-sm transition-colors hover:text-mc-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mc-primary/60"
                >
                  <span>{t.footer.linkIssues}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={REPO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-sm transition-colors hover:text-mc-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mc-primary/60"
                >
                  <span>{t.footer.linkRepo}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-mc-border pt-6 text-xs text-mc-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            {t.footer.licenseLabel}{' '}
            <a
              href={LICENSE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-sm underline decoration-mc-border underline-offset-4 transition-colors hover:text-mc-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mc-primary/60"
            >
              GNU AGPL-3.0-or-later
            </a>{' '}
            <span aria-hidden="true">·</span> {t.footer.warranty}
          </p>
          <p>{t.footer.disclaimer}</p>
        </div>
      </Container>
    </footer>
  );
}
