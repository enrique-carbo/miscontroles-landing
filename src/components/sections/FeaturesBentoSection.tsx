import { useRef, useState, type KeyboardEvent } from 'react';
import { Check, Clock, FileText, X } from 'lucide-react';
import { useI18n } from '../../i18n/I18nContext';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';

const PREVIEW_TABS = ['hoy', 'vitales', 'informe'] as const;
type PreviewTab = (typeof PREVIEW_TABS)[number];
type DoseStatus = 'pending' | 'taken' | 'skipped';

export function FeaturesBentoSection() {
  const { t } = useI18n();
  const [activeTab, setActiveTab] = useState<PreviewTab>('hoy');
  const [reportFormat, setReportFormat] = useState<'pdf' | 'md'>('pdf');
  const [doseStates, setDoseStates] = useState<Record<string, DoseStatus>>({
    d1: 'taken',
    d2: 'pending',
    d3: 'pending',
  });
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const updateDose = (id: string, status: DoseStatus) => {
    setDoseStates((prev) => ({ ...prev, [id]: status }));
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const lastIndex = PREVIEW_TABS.length - 1;
    let nextIndex: number | null = null;

    if (event.key === 'ArrowRight') nextIndex = index === lastIndex ? 0 : index + 1;
    else if (event.key === 'ArrowLeft') nextIndex = index === 0 ? lastIndex : index - 1;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = lastIndex;

    if (nextIndex === null) return;
    event.preventDefault();
    const nextTab = PREVIEW_TABS[nextIndex];
    setActiveTab(nextTab);
    tabRefs.current[nextIndex]?.focus();
  };

  const tabLabels: Record<PreviewTab, string> = {
    hoy: t.features.tabs.hoy,
    vitales: t.features.tabs.vitales,
    informe: t.features.tabs.informe,
  };

  return (
    <section id="funciones" className="border-t border-mc-border py-16 sm:py-24">
      <Container>
        <SectionHeading
          index={t.features.index}
          title={t.features.title}
          description={t.features.description}
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {t.features.items.map((feature) => (
            <article
              key={feature.index}
              className={`flex flex-col justify-between rounded-xl border border-mc-border bg-mc-surface p-6 sm:p-7 ${
                feature.span === 'wide' ? 'md:col-span-2' : 'md:col-span-1'
              }`}
            >
              <div>
                <p className="font-mono text-xs font-medium text-mc-primary tabular-nums">
                  {feature.index}
                </p>
                <h3 className="mt-2.5 font-display text-lg font-semibold tracking-tight text-mc-text sm:text-xl">
                  {feature.title}
                </h3>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-mc-muted sm:text-[15px]">
                  {feature.summary}
                </p>
              </div>
              <p className="mt-6 border-t border-mc-border pt-4 text-xs text-mc-muted">
                {feature.meta}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-14 overflow-hidden rounded-2xl border border-mc-border bg-mc-surface">
          <div className="flex flex-col gap-4 border-b border-mc-border px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-display text-base font-semibold text-mc-text">
                {t.features.walkthroughTitle}
              </h3>
              <p className="mt-0.5 text-xs text-mc-muted">{t.features.walkthroughSubtitle}</p>
            </div>
            <div
              role="tablist"
              aria-label={t.features.walkthroughTabAria}
              className="inline-flex items-center gap-1 self-start rounded-lg bg-mc-surface-muted p-1 sm:self-auto"
            >
              {PREVIEW_TABS.map((tabId, index) => (
                <button
                  key={tabId}
                  ref={(node) => {
                    tabRefs.current[index] = node;
                  }}
                  id={`walkthrough-tab-${tabId}`}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tabId}
                  aria-controls={`walkthrough-panel-${tabId}`}
                  tabIndex={activeTab === tabId ? 0 : -1}
                  onClick={() => setActiveTab(tabId)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mc-primary/60 cursor-pointer ${
                    activeTab === tabId
                      ? 'bg-mc-surface text-mc-text shadow-xs'
                      : 'text-mc-muted hover:text-mc-text'
                  }`}
                >
                  {tabLabels[tabId]}
                </button>
              ))}
            </div>
          </div>

          <div className="p-6 sm:p-8">
            <div
              id="walkthrough-panel-hoy"
              role="tabpanel"
              aria-labelledby="walkthrough-tab-hoy"
              tabIndex={0}
              hidden={activeTab !== 'hoy'}
              className="focus:outline-none"
            >
              <div className="grid gap-8 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <h4 className="font-display text-lg font-semibold text-mc-text">
                    {t.features.hoy.title}
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-mc-muted">
                    {t.features.hoy.body}
                  </p>
                  <p className="mt-4 text-xs text-mc-muted">{t.features.hoy.hint}</p>
                </div>
                <div className="space-y-3 lg:col-span-7">
                  {t.features.hoy.doses.map((item) => {
                    const state = doseStates[item.id];
                    const statusLabel =
                      state === 'taken'
                        ? t.features.hoy.taken
                        : state === 'skipped'
                          ? t.features.hoy.skippedLabel
                          : item.author;
                    return (
                      <div
                        key={item.id}
                        className="flex flex-col gap-3 rounded-xl border border-mc-border bg-mc-bg p-4 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div className="flex items-start gap-4">
                          <span className="font-mono text-sm font-medium text-mc-text tabular-nums">
                            {item.time}
                          </span>
                          <div>
                            <p className="text-sm font-semibold text-mc-text">{item.drug}</p>
                            <p className="text-xs text-mc-muted">
                              <span>{item.dose}</span>
                              <span className="mx-1.5 text-mc-border" aria-hidden="true">
                                ·
                              </span>
                              <span aria-live="polite">{statusLabel}</span>
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            aria-pressed={state === 'taken'}
                            onClick={() => updateDose(item.id, state === 'taken' ? 'pending' : 'taken')}
                            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mc-primary/60 ${
                              state === 'taken'
                                ? 'bg-mc-primary text-mc-primary-fg'
                                : 'border border-mc-border bg-mc-surface text-mc-text hover:bg-mc-surface-muted'
                            }`}
                          >
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>
                              {state === 'taken' ? t.features.hoy.taken : t.features.hoy.confirm}
                            </span>
                          </button>
                          <button
                            type="button"
                            aria-pressed={state === 'skipped'}
                            onClick={() =>
                              updateDose(item.id, state === 'skipped' ? 'pending' : 'skipped')
                            }
                            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mc-primary/60 ${
                              state === 'skipped'
                                ? 'bg-mc-text text-mc-bg'
                                : 'border border-mc-border bg-mc-surface text-mc-muted hover:text-mc-text'
                            }`}
                          >
                            {state === 'skipped' ? (
                              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                            ) : (
                              <X className="h-3.5 w-3.5" aria-hidden="true" />
                            )}
                            <span>
                              {state === 'skipped' ? t.features.hoy.undo : t.features.hoy.skip}
                            </span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div
              id="walkthrough-panel-vitales"
              role="tabpanel"
              aria-labelledby="walkthrough-tab-vitales"
              tabIndex={0}
              hidden={activeTab !== 'vitales'}
              className="focus:outline-none"
            >
              <div className="mb-6">
                <h4 className="font-display text-lg font-semibold text-mc-text">
                  {t.features.vitales.title}
                </h4>
                <p className="mt-1 max-w-2xl text-sm text-mc-muted">
                  {t.features.vitales.body}
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                {t.features.vitales.items.map((variable) => (
                  <div
                    key={variable.name}
                    className="rounded-xl border border-mc-border bg-mc-bg p-4"
                  >
                    <p className="text-sm font-medium text-mc-text">{variable.name}</p>
                    <p className="mt-1 text-xs text-mc-muted">{variable.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div
              id="walkthrough-panel-informe"
              role="tabpanel"
              aria-labelledby="walkthrough-tab-informe"
              tabIndex={0}
              hidden={activeTab !== 'informe'}
              className="focus:outline-none"
            >
              <div className="grid gap-8 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <h4 className="font-display text-lg font-semibold text-mc-text">
                    {t.features.informe.title}
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-mc-muted">
                    {t.features.informe.body}
                  </p>
                  <div
                    role="group"
                    aria-label={t.features.informe.formatAria}
                    className="mt-5 inline-flex items-center gap-1 rounded-lg bg-mc-surface-muted p-1"
                  >
                    <button
                      type="button"
                      aria-pressed={reportFormat === 'pdf'}
                      onClick={() => setReportFormat('pdf')}
                      className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mc-primary/60 ${
                        reportFormat === 'pdf'
                          ? 'bg-mc-surface text-mc-text shadow-xs'
                          : 'text-mc-muted hover:text-mc-text'
                      }`}
                    >
                      {t.features.informe.pdfTab}
                    </button>
                    <button
                      type="button"
                      aria-pressed={reportFormat === 'md'}
                      onClick={() => setReportFormat('md')}
                      className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mc-primary/60 ${
                        reportFormat === 'md'
                          ? 'bg-mc-surface text-mc-text shadow-xs'
                          : 'text-mc-muted hover:text-mc-text'
                      }`}
                    >
                      {t.features.informe.mdTab}
                    </button>
                  </div>
                  <p className="mt-4 text-xs leading-relaxed text-mc-muted">
                    {t.features.informe.note}
                  </p>
                </div>

                <div className="lg:col-span-7">
                  {reportFormat === 'pdf' ? (
                    <div className="rounded-xl border border-mc-border bg-mc-bg p-6">
                      <div className="flex items-start justify-between gap-4 border-b border-mc-border pb-4">
                        <div>
                          <p className="text-xs font-medium text-mc-primary">
                            {t.features.informe.pdfTag}
                          </p>
                          <p className="mt-1 font-display text-base font-semibold text-mc-text">
                            {t.features.informe.pdfTitle}
                          </p>
                        </div>
                        <FileText className="h-5 w-5 text-mc-muted shrink-0" aria-hidden="true" />
                      </div>

                      <div className="mt-5 grid gap-4 sm:grid-cols-2">
                        <div className="rounded-lg border border-mc-border bg-mc-surface p-4">
                          <p className="text-xs text-mc-muted">
                            {t.features.informe.adherenceLabel}
                          </p>
                          <p className="mt-1 font-mono text-xl font-medium text-mc-text tabular-nums">
                            94%
                          </p>
                          <p className="mt-1 text-xs text-mc-muted">
                            {t.features.informe.adherenceMeta}
                          </p>
                        </div>
                        <div className="rounded-lg border border-mc-border bg-mc-surface p-4">
                          <p className="text-xs text-mc-muted">{t.features.informe.bpLabel}</p>
                          <p className="mt-1 font-mono text-xl font-medium text-mc-text tabular-nums">
                            124 / 78 mmHg
                          </p>
                          <p className="mt-1 text-xs text-mc-muted">{t.features.informe.bpMeta}</p>
                        </div>
                      </div>

                      <div className="mt-5 rounded-lg border border-mc-border bg-mc-surface p-4">
                        <div className="flex items-center justify-between text-xs text-mc-muted">
                          <span>{t.features.informe.chartTitle}</span>
                          <span className="font-mono tabular-nums">mmHg</span>
                        </div>
                        <svg
                          viewBox="0 0 420 96"
                          className="mt-3 h-24 w-full"
                          role="img"
                          aria-label={t.features.informe.chartAria}
                        >
                          <line
                            x1="12"
                            y1="20"
                            x2="408"
                            y2="20"
                            className="stroke-mc-border"
                            strokeWidth="1"
                          />
                          <line
                            x1="12"
                            y1="52"
                            x2="408"
                            y2="52"
                            className="stroke-mc-border"
                            strokeWidth="1"
                          />
                          <line
                            x1="12"
                            y1="82"
                            x2="408"
                            y2="82"
                            className="stroke-mc-border"
                            strokeWidth="1"
                          />
                          <polyline
                            fill="none"
                            className="stroke-mc-primary"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            points="20,34 84,28 148,40 212,24 276,30 340,26 400,29"
                          />
                          <polyline
                            fill="none"
                            className="stroke-mc-muted"
                            strokeWidth="1.75"
                            strokeDasharray="4 4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            points="20,66 84,62 148,69 212,59 276,63 340,60 400,62"
                          />
                          {[
                            [20, 34],
                            [84, 28],
                            [148, 40],
                            [212, 24],
                            [276, 30],
                            [340, 26],
                            [400, 29],
                          ].map(([cx, cy]) => (
                            <circle
                              key={`s-${cx}`}
                              cx={cx}
                              cy={cy}
                              r="3"
                              className="fill-mc-primary"
                            />
                          ))}
                        </svg>
                      </div>
                    </div>
                  ) : (
                    <pre className="overflow-x-auto rounded-xl border border-mc-border bg-mc-bg p-5 font-mono text-xs leading-6 text-mc-text">
                      <code>{t.features.informe.markdownSample}</code>
                    </pre>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
