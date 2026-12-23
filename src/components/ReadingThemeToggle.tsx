import React, { useState, useEffect } from 'react';
import { Moon, FileText } from 'lucide-react';

export type ReadingTheme = 'dark' | 'paper';

const STORAGE_KEY = 'rajSirReadingTheme';

export function useReadingTheme(): [ReadingTheme, () => void] {
  const [theme, setTheme] = useState<ReadingTheme>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved === 'paper' ? 'paper' : 'dark';
    } catch {
      return 'dark';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors in private browsing
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'paper' : 'dark'));
  };

  return [theme, toggleTheme];
}

interface ReadingThemeToggleProps {
  theme: ReadingTheme;
  onToggle: () => void;
  className?: string;
}

export const ReadingThemeToggle: React.FC<ReadingThemeToggleProps> = ({
  theme,
  onToggle,
  className = '',
}) => {
  const isPaper = theme === 'paper';
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isPaper ? 'Switch to dark reading mode' : 'Switch to exam paper reading mode'}
      title={isPaper ? 'Switch to Dark Mode' : 'Switch to Exam Paper Light Mode'}
      className={`reading-theme-toggle inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap shrink-0 print:hidden ${
        isPaper
          ? 'bg-white border-stone-300 text-stone-800 hover:border-amber-700'
          : 'bg-dark-900 border-white/15 text-slate-200 hover:border-brand-gold/50 hover:text-brand-goldLight'
      } ${className}`}
    >
      {isPaper ? (
        <>
          <Moon size={14} className="text-stone-700" />
          <span>Dark Mode</span>
        </>
      ) : (
        <>
          <FileText size={14} className="text-brand-gold" />
          <span>Paper Mode</span>
        </>
      )}
    </button>
  );
};
