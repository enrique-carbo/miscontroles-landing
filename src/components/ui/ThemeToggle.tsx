import { Moon, Sun } from 'lucide-react';
import { useI18n } from '../../i18n/I18nContext';

export type ThemeMode = 'light' | 'dark';

interface ThemeToggleProps {
  theme: ThemeMode;
  onChange: (next: ThemeMode) => void;
  className?: string;
}

export function ThemeToggle({ theme, onChange, className = '' }: ThemeToggleProps) {
  const { t } = useI18n();

  return (
    <div
      role="group"
      aria-label={t.controls.themeGroupLabel}
      className={`inline-flex items-center gap-0.5 rounded-lg border border-mc-border bg-mc-surface-muted p-0.5 ${className}`}
    >
      <button
        type="button"
        onClick={() => onChange('light')}
        aria-pressed={theme === 'light'}
        className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mc-primary/60 cursor-pointer ${
          theme === 'light'
            ? 'bg-mc-surface text-mc-text shadow-xs'
            : 'text-mc-muted hover:text-mc-text'
        }`}
      >
        <Sun className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{t.controls.light}</span>
      </button>
      <button
        type="button"
        onClick={() => onChange('dark')}
        aria-pressed={theme === 'dark'}
        className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mc-primary/60 cursor-pointer ${
          theme === 'dark'
            ? 'bg-mc-surface text-mc-text shadow-xs'
            : 'text-mc-muted hover:text-mc-text'
        }`}
      >
        <Moon className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{t.controls.dark}</span>
      </button>
    </div>
  );
}
