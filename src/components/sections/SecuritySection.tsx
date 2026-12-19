import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import {
  VAULT_IMAGE,
  VAULT_IMAGE_HEIGHT,
  VAULT_IMAGE_SRCSET,
  VAULT_IMAGE_WIDTH,
} from '../../data/projectData';
import { useI18n } from '../../i18n/I18nContext';
import { Container } from '../ui/Container';
import { SafeImage } from '../ui/SafeImage';
import { SectionHeading } from '../ui/SectionHeading';

export function SecuritySection() {
  const { t } = useI18n();
  const [showTechnical, setShowTechnical] = useState(false);

  return (
    <section
      id="privacidad"
      className="border-t border-mc-border bg-mc-surface py-16 sm:py-24"
    >
      <Container>
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <SectionHeading
              index={t.privacy.index}
              title={t.privacy.title}
              description={t.privacy.description}
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {t.privacy.points.map((point) => (
                <div
                  key={point.title}
                  className="rounded-xl border border-mc-border bg-mc-bg p-5"
                >
                  <h3 className="text-sm font-semibold text-mc-text">{point.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-mc-muted sm:text-[13px]">
                    {point.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full overflow-hidden rounded-2xl border border-mc-border bg-mc-bg p-2">
              <SafeImage
                src={VAULT_IMAGE}
                srcSet={VAULT_IMAGE_SRCSET}
                sizes="(min-width: 1024px) 544px, (min-width: 640px) calc(100vw - 80px), calc(100vw - 56px)"
                width={VAULT_IMAGE_WIDTH}
                height={VAULT_IMAGE_HEIGHT}
                alt={t.privacy.imageAlt}
                aspectClass="aspect-[4/3]"
                className="h-full min-h-[260px] rounded-xl lg:min-h-[420px]"
                fallbackLabel={t.privacy.imageFallback}
                loading="lazy"
              />
            </div>
          </div>
        </div>

        <div className="mt-10 overflow-hidden rounded-xl border border-mc-border bg-mc-bg">
          <button
            id="technical-toggle"
            type="button"
            aria-expanded={showTechnical}
            aria-controls="technical-panel"
            onClick={() => setShowTechnical((open) => !open)}
            className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-medium text-mc-text transition-colors hover:bg-mc-surface-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-mc-primary/60 cursor-pointer"
          >
            <span>{t.privacy.technicalToggle}</span>
            <ChevronDown
              className={`h-4 w-4 text-mc-muted shrink-0 transition-transform duration-150 ${
                showTechnical ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>
          <div
            id="technical-panel"
            role="region"
            aria-labelledby="technical-toggle"
            hidden={!showTechnical}
            className="border-t border-mc-border bg-mc-surface px-5 py-4"
          >
            <dl className="divide-y divide-mc-border text-sm">
              {t.privacy.technicalRows.map((item) => (
                <div
                  key={item.element}
                  className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
                >
                  <dt className="text-mc-muted">{item.element}</dt>
                  <dd className="font-mono text-xs text-mc-text sm:text-right">
                    {item.implementation}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Container>
    </section>
  );
}
