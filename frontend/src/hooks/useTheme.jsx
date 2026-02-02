import { createContext, useContext, useState, useEffect } from 'react';

const STORAGE_KEY = 'task-manager-theme';

const ThemeContext = createContext(null);

function readDarkFromDOM() {
  if (typeof document === 'undefined') return false;
  return document.documentElement.classList.contains('dark');
}

export function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(readDarkFromDOM);

  // Keep React state in sync with DOM (e.g. after initial script in index.html)
  useEffect(() => {
    setIsDark(readDarkFromDOM());
  }, []);

  const toggleTheme = () => {
    const nextDark = !document.documentElement.classList.contains('dark');
    document.documentElement.classList.toggle('dark', nextDark);
    localStorage.setItem(STORAGE_KEY, nextDark ? 'dark' : 'light');
    setIsDark(nextDark);
  };

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem(STORAGE_KEY, 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem(STORAGE_KEY, 'light');
    }
  }, [isDark]);

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
