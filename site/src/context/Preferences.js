import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { content } from '../i18n/content';

// Idioma e tema do portfólio. O valor inicial vem do script em public/index.html,
// que já aplicou data-theme/lang no <html> antes do React montar (sem flash).

const LANG_KEY = 'pf-lang';
const THEME_KEY = 'pf-theme';

const PreferencesContext = createContext(null);

function readStored(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStored(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* modo privado / storage bloqueado: só não persiste */
  }
}

function initialLang() {
  const stored = readStored(LANG_KEY);
  if (stored === 'pt' || stored === 'en') return stored;
  return (navigator.language || 'pt').toLowerCase().startsWith('pt') ? 'pt' : 'en';
}

function initialTheme() {
  const attr = document.documentElement.dataset.theme;
  if (attr === 'light' || attr === 'dark') return attr;
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

export function PreferencesProvider({ children }) {
  const [lang, setLang] = useState(initialLang);
  const [theme, setTheme] = useState(initialTheme);

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
  }, [lang]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0a0b0d' : '#f7f7f4');
  }, [theme]);

  const toggleLang = useCallback(() => {
    setLang((prev) => {
      const next = prev === 'pt' ? 'en' : 'pt';
      writeStored(LANG_KEY, next);
      return next;
    });
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      writeStored(THEME_KEY, next);
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({ lang, theme, t: content[lang], toggleLang, toggleTheme }),
    [lang, theme, toggleLang, toggleTheme]
  );

  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>;
}

export function usePrefs() {
  const ctx = useContext(PreferencesContext);
  if (!ctx) throw new Error('usePrefs precisa estar dentro de <PreferencesProvider>');
  return ctx;
}
