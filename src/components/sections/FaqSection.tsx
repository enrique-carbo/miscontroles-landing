import { useState } from 'react';
import { ArrowUpRight, BookOpen, ChevronDown, Coffee } from 'lucide-react';
import { DONATE_URL, GUIDE_URL } from '../../data/projectData';
import { useI18n } from '../../i18n/I18nContext';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';

export function FaqSection() {
  const { t } = useI18n();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="preguntas" className="border-t border-mc-border py-16 sm:py-24">
      <Container>
        <SectionHeading
          index={t.faq.index}
          title={t.faq.title}
          description={t.faq.description}
        />

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {t.faq.steps.map((step) => (
            <div
              key={step.number}
              className="rounded-xl border border-mc-border bg-mc-surface p-6"
            >
              <span className="font-mono text-xs font-medium text-mc-primary tabular-nums">
                {t.faq.stepPrefix} {step.number}
              </span>
              <h3 className="mt-2 font-display text-base font-semibold text-mc-text">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-mc-muted">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h3 className="font-display text-2xl font-semibold tracking-tight text-mc-text">
              {t.faq.faqTitle}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-mc-muted">
              {t.faq.faqDescription}
            </p>
          </div>
          <div className="lg:col-span-8">
            <div className="divide-y divide-mc-border overflow-hidden rounded-2xl border border-mc-border bg-mc-surface">
              {t.faq.items.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div key={item.question}>
                    <button
                      id={`faq-question-${idx}`}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${idx}`}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-mc-text transition-colors hover:bg-mc-surface-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-mc-primary/60 cursor-pointer"
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        className={`h-4 w-4 text-mc-muted shrink-0 transition-transform duration-150 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    <div
                      id={`faq-answer-${idx}`}
                      role="region"
                      aria-labelledby={`faq-question-${idx}`}
                      hidden={!isOpen}
                      className="border-t border-mc-border bg-mc-bg/60 px-5 py-4"
                    >
                      <p className="max-w-2xl text-sm leading-relaxed text-mc-muted">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-mc-border bg-mc-surface p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-display text-base font-semibold text-mc-text">
              {t.faq.guideTitle}
            </h3>
            <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-mc-muted">
              {t.faq.guideDescription}
            </p>
          </div>
          <a
            href={GUIDE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-mc-primary px-4 py-2.5 text-sm font-semibold text-mc-primary-fg transition-colors hover:bg-mc-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mc-primary/60"
          >
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            <span>{t.faq.guideLink}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-4 flex flex-col gap-4 rounded-2xl border border-mc-border bg-mc-surface p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <span
              className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-mc-primary/10 text-mc-primary"
              aria-hidden="true"
            >
              <Coffee className="h-4 w-4" />
            </span>
            <div>
              <h3 className="font-display text-base font-semibold text-mc-text">
                {t.faq.supportTitle}
              </h3>
              <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-mc-muted">
                {t.faq.supportDescription}
              </p>
            </div>
          </div>
          <a
            href={DONATE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-mc-primary bg-mc-surface px-4 py-2.5 text-sm font-semibold text-mc-primary transition-colors hover:bg-mc-primary hover:text-mc-primary-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mc-primary/60"
          >
            <Coffee className="h-4 w-4" aria-hidden="true" />
            <span>{t.faq.supportLink}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </Container>
    </section>
  );
}
