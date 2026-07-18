import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';
import type { ReactNode } from 'react';

export default function Header({ children }: { children?: ReactNode }) {
  const { theme, toggle } = useTheme();
  return (
    <header className="flex items-center justify-between gap-4 border-b border-ink-line/15 dark:border-paper-line/10 bg-paper-soft/80 dark:bg-ink-soft/80 backdrop-blur px-6 py-4 sticky top-0 z-10">
      <div className="min-w-0">{children}</div>
      <button
        onClick={toggle}
        aria-label="Toggle color theme"
        className="flex items-center gap-2 rounded-full border border-ink-line/20 dark:border-paper-line/20 px-3 py-1.5 text-xs font-mono text-ink/70 dark:text-paper/70 hover:text-gold hover:border-gold/50 transition-colors"
      >
        {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
        {theme === 'dark' ? 'Light' : 'Dark'}
      </button>
    </header>
  );
}
