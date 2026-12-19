import { ArrowDownToLine, ArrowUpRight } from 'lucide-react';
import {
  HERO_IMAGE,
  HERO_IMAGE_HEIGHT,
  HERO_IMAGE_SRCSET,
  HERO_IMAGE_WIDTH,
  RELEASE_INFO,
  REPO_URL,
} from '../../data/projectData';
import { useI18n } from '../../i18n/I18nContext';
import { Container } from '../ui/Container';
import { LanguageToggle } from '../ui/LanguageToggle';
import { SafeImage } from '../ui/SafeImage';
import { ThemeToggle, type ThemeMode } from '../ui/ThemeToggle';

interface HeroSectionProps {
  theme: ThemeMode;
  onThemeChange: (next: ThemeMode) => void;
}

export function HeroSection({ theme, onThemeChange }: HeroSectionProps) {
  const { t } = useI18n();

  return (
    <section id="inicio" className="py-12 sm:py-16 lg:py-20">
      <Container>
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-mc-border pb-4">
          <p className="text-xs font-medium text-mc-muted sm:text-[13px]">
            <span>{t.hero.eyebrow1}</span>
            <span className="mx-2 text-mc-border" aria-hidden="true">
              ·
            </span>
            <span>{t.hero.eyebrow2}</span>
            <span className="mx-2 text-mc-border" aria-hidden="true">
              ·
            </span>
            <span>{RELEASE_INFO.tag}</span>
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <LanguageToggle />
            <ThemeToggle theme={theme} onChange={onThemeChange} />
          </div>
        </div>

        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <h1 className="font-display text-[clamp(2.25rem,4.4vw,3.5rem)] font-bold leading-[1.08] tracking-[-0.03em] text-mc-text">
              {t.hero.headline}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-mc-muted sm:text-lg">
              {t.hero.subheadline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#descargas"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-mc-primary px-6 py-3 text-sm font-semibold text-mc-primary-fg whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-mc-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mc-primary/60"
              >
                <ArrowDownToLine className="h-4 w-4" aria-hidden="true" />
                <span>{t.hero.primaryCta}</span>
              </a>
              <a
                href="#funciones"
                className="inline-flex items-center gap-1.5 px-2 py-2 text-sm font-medium text-mc-text whitespace-nowrap shrink-0 underline decoration-mc-border underline-offset-4 transition-colors hover:decoration-mc-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mc-primary/60 rounded-md"
              >
                <span>{t.hero.secondaryCta}</span>
              </a>
            </div>

            <p className="mt-6 text-xs leading-relaxed text-mc-muted">
              {t.hero.footnoteStart}{' '}
              <a
                href={REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 rounded-sm underline decoration-mc-border underline-offset-2 hover:text-mc-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mc-primary/60"
              >
                <span>{t.hero.footnoteLink}</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
              .
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full overflow-hidden rounded-2xl border border-mc-border bg-mc-surface p-2">
              <SafeImage
                src={HERO_IMAGE}
                srcSet={HERO_IMAGE_SRCSET}
                sizes="(min-width: 1024px) 544px, (min-width: 640px) calc(100vw - 80px), calc(100vw - 56px)"
                width={HERO_IMAGE_WIDTH}
                height={HERO_IMAGE_HEIGHT}
                alt={t.hero.imageAlt}
                aspectClass="aspect-video"
                className="h-full min-h-[260px] rounded-xl lg:min-h-[380px]"
                fallbackLabel={t.hero.imageFallback}
                loading="eager"
                fetchPriority="high"
              />
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-6 border-t border-mc-border pt-8 lg:grid-cols-4">
          {t.hero.facts.map((fact) => (
            <div key={fact.label}>
              <p className="text-xs text-mc-muted">{fact.label}</p>
              <p className="mt-1.5 font-display text-sm font-semibold text-mc-text">
                {fact.value}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
