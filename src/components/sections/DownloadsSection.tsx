import { useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  Download,
  FileCheck2,
  Monitor,
  Package,
  Smartphone,
} from 'lucide-react';
import {
  ALL_RELEASES_URL,
  DEV_COMMANDS,
  GUIDE_URL,
  RELEASE_ASSETS,
  RELEASE_CHECKSUMS,
  RELEASE_INFO,
  type ReleaseAsset,
} from '../../data/projectData';
import { useI18n } from '../../i18n/I18nContext';
import { CodeBlock } from '../ui/CodeBlock';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';

function getAssetIcon(asset: ReleaseAsset) {
  if (asset.fileName === 'SHA256SUMS.txt') return FileCheck2;
  if (asset.platform.startsWith('Android')) return Smartphone;
  if (asset.platform.startsWith('Windows')) return Monitor;
  return Package;
}

export function DownloadsSection() {
  const { lang, t } = useI18n();
  const [showDev, setShowDev] = useState(false);

  const releaseDateObj = new Date(`${RELEASE_INFO.date}T00:00:00Z`);
  const releaseDate = new Intl.DateTimeFormat(lang === 'es' ? 'es-AR' : 'en-US', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  })
    .format(releaseDateObj)
    .replace(/ de /g, ' ');

  const fillVersion = (value: string) => value.replace('{version}', RELEASE_INFO.tag);

  return (
    <section
      id="descargas"
      className="border-t border-mc-border bg-mc-surface py-16 sm:py-24"
    >
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            index={t.downloads.index}
            title={fillVersion(t.downloads.title)}
            description={t.downloads.description}
          />
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a
              href={GUIDE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-mc-primary whitespace-nowrap shrink-0 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mc-primary/60"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>{t.footer.linkGuide}</span>
            </a>
            <a
              href={ALL_RELEASES_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-mc-primary whitespace-nowrap shrink-0 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mc-primary/60"
            >
              <span>{t.downloads.allReleases}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {RELEASE_ASSETS.map((asset, index) => {
            const localized = t.downloads.assets[index];
            const Icon = getAssetIcon(asset);
            const isChecksum = asset.fileName === 'SHA256SUMS.txt';
            return (
              <div
                key={asset.fileName}
                className="flex flex-col justify-between rounded-xl border border-mc-border bg-mc-bg p-5"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="flex items-center gap-2 font-display text-sm font-semibold text-mc-text">
                      <Icon className="h-4 w-4 shrink-0 text-mc-muted" aria-hidden="true" />
                      <span>{localized?.platform ?? asset.platform}</span>
                    </h3>
                    <span className="shrink-0 font-mono text-xs text-mc-muted tabular-nums">
                      {asset.size}
                    </span>
                  </div>
                  <p className="mt-2 break-all font-mono text-xs text-mc-primary">
                    {asset.fileName}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-mc-muted">
                    {localized?.requirements ?? asset.requirements}
                  </p>
                  {isChecksum && (
                    <details className="mt-3 rounded-lg border border-mc-border bg-mc-surface p-3">
                      <summary className="cursor-pointer rounded-sm text-xs font-medium text-mc-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mc-primary/60">
                        {t.downloads.checksumsToggle}
                      </summary>
                      <ul className="mt-2.5 space-y-2">
                        {RELEASE_CHECKSUMS.map((item) => (
                          <li key={item.fileName} className="font-mono text-[11px] leading-4">
                            <span className="block break-all text-mc-text">{item.fileName}</span>
                            <span className="block break-all text-mc-muted">{item.sha256}</span>
                          </li>
                        ))}
                      </ul>
                    </details>
                  )}
                </div>
                <a
                  href={asset.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${t.downloads.downloadBtn}: ${localized?.platform ?? asset.platform}`}
                  className="mt-5 inline-flex items-center justify-center gap-2 rounded-lg border border-mc-border bg-mc-surface px-4 py-2 text-xs font-medium text-mc-text transition-colors hover:border-mc-primary hover:text-mc-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mc-primary/60"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.downloads.downloadBtn}</span>
                </a>
              </div>
            );
          })}
        </div>

        <div className="mt-10 rounded-2xl border border-mc-border bg-mc-bg p-6 sm:p-7">
          <div className="grid gap-6 md:grid-cols-12">
            <div className="md:col-span-5">
              <h3 className="font-display text-base font-semibold text-mc-text">
                {fillVersion(t.downloads.highlightsTitle)}
              </h3>
              <p className="mt-1 text-xs text-mc-muted">
                {t.downloads.publishedPrefix} {releaseDate}
              </p>
              <p className="mt-4 text-xs leading-relaxed text-mc-muted">
                {fillVersion(t.downloads.releaseNotice)}
              </p>
            </div>
            <ul className="space-y-2 text-sm text-mc-text/90 md:col-span-7 md:border-l md:border-mc-border md:pl-8">
              {t.downloads.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-6 overflow-hidden rounded-xl border border-mc-border bg-mc-bg">
          <button
            id="developer-toggle"
            type="button"
            aria-expanded={showDev}
            aria-controls="developer-panel"
            onClick={() => setShowDev((open) => !open)}
            className="flex w-full items-center justify-between gap-4 px-5 py-3.5 text-left text-xs font-medium text-mc-muted transition-colors hover:text-mc-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-mc-primary/60 cursor-pointer"
          >
            <span>{t.downloads.devToggle}</span>
            <ChevronDown
              className={`h-4 w-4 shrink-0 transition-transform duration-150 ${
                showDev ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>
          <div
            id="developer-panel"
            role="region"
            aria-labelledby="developer-toggle"
            hidden={!showDev}
            className={`${showDev ? 'grid' : 'hidden'} gap-4 border-t border-mc-border bg-mc-surface p-5 md:grid-cols-2`}
          >
            <CodeBlock title={t.downloads.devCompileTitle} code={DEV_COMMANDS} />
            <CodeBlock
              title={t.downloads.devVerifyTitle}
              code="sha256sum -c SHA256SUMS.txt"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
