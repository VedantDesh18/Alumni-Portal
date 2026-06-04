// src/context/ThemeContext.jsx
import { createContext, useContext, useState, useEffect, useCallback } from "react";

const ThemeContext = createContext(undefined);

const STORAGE_KEY = "alma-theme";

/**
 * Reads the initial theme from localStorage (falls back to "dark").
 * Runs synchronously so the very first render matches the <html> class
 * set by the inline script in index.html.
 */
function getInitialTheme() {
  if (typeof window === "undefined") return "dark";
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "light" || stored === "dark") return stored;
  } catch {
    // localStorage may be blocked (incognito, iframe, etc.)
  }
  return "dark";
}

/**
 * ThemeProvider — wraps the app and supplies `theme` + `toggleTheme`.
 *
 * It keeps `<html class="dark">` in sync with state and persists the
 * user's preference to localStorage.
 */
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(getInitialTheme);

  // Sync the DOM <html> class whenever `theme` changes
  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }

    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Silently ignore write failures
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

/**
 * useTheme — convenience hook.
 * Returns `{ theme: "dark"|"light", toggleTheme: () => void }`.
 */
export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (ctx === undefined) {
    throw new Error("useTheme must be used within a <ThemeProvider>");
  }
  return ctx;
}
