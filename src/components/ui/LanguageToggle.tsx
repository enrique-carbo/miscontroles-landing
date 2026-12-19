import { Globe } from 'lucide-react';
import { useI18n } from '../../i18n/I18nContext';
import type { Language } from '../../i18n/translations';

interface LanguageToggleProps {
  className?: string;
}

export function LanguageToggle({ className = '' }: LanguageToggleProps) {
  const { lang, setLang, t } = useI18n();

  const options: { value: Language; label: string }[] = [
    { value: 'es', label: 'ES' },
    { value: 'en', label: 'EN' },
  ];

  return (
    <div
      role="group"
      aria-label={t.controls.langGroupLabel}
      className={`inline-flex items-center gap-0.5 rounded-lg border border-mc-border bg-mc-surface-muted p-0.5 ${className}`}
    >
      <span className="pl-2 pr-1 text-mc-muted" aria-hidden="true">
        <Globe className="h-3.5 w-3.5" />
      </span>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          onClick={() => setLang(option.value)}
          aria-pressed={lang === option.value}
          className={`rounded-md px-2.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mc-primary/60 cursor-pointer ${
            lang === option.value
              ? 'bg-mc-surface text-mc-text shadow-xs'
              : 'text-mc-muted hover:text-mc-text'
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
