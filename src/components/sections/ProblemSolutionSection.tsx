import { Check } from 'lucide-react';
import { useI18n } from '../../i18n/I18nContext';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';

export function ProblemSolutionSection() {
  const { t } = useI18n();

  return (
    <section id="para-quien" className="border-t border-mc-border bg-mc-surface py-16 sm:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <SectionHeading
              index={t.problem.index}
              title={t.problem.title}
              description={t.problem.description}
            />
          </div>
          <div className="flex flex-col justify-center space-y-5 lg:col-span-6">
            <div className="border-b border-mc-border pb-5">
              <h3 className="font-display text-base font-semibold text-mc-text">
                {t.problem.point1Title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-mc-muted">
                {t.problem.point1Body}
              </p>
            </div>
            <div>
              <h3 className="font-display text-base font-semibold text-mc-text">
                {t.problem.point2Title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-mc-muted">
                {t.problem.point2Body}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {t.problem.audiences.map((audience) => (
            <article
              key={audience.title}
              className="flex flex-col justify-between rounded-2xl border border-mc-border bg-mc-bg p-6 sm:p-7"
            >
              <div>
                <p className="text-xs font-medium text-mc-primary">{audience.subtitle}</p>
                <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-mc-text sm:text-2xl">
                  {audience.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-mc-muted sm:text-[15px]">
                  {audience.description}
                </p>
              </div>
              <ul className="mt-6 space-y-2.5 border-t border-mc-border pt-5">
                {audience.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-mc-text/90">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-mc-primary"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
