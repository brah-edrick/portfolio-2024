"use client";

import React, {
  useState,
  useCallback,
  PropsWithChildren,
  useEffect,
} from "react";

interface DarkModeContextValue {
  isDark: boolean;
  mounted: boolean;
  toggle: () => void;
}

export const DarkModeContext = React.createContext<DarkModeContextValue>({
  isDark: false,
  mounted: false,
  toggle: () => {},
});

DarkModeContext.displayName = "DarkModeContext";

const STORAGE_KEY = "brah-theme";

const applyThemeAtomically = (nextDark: boolean) => {
  const root = document.documentElement;
  root.classList.add("theme-switching");
  root.classList.toggle("dark", nextDark);
  // Flush styles synchronously so gradients and surfaces paint in the same frame
  void window.getComputedStyle(root).backgroundColor;
  window.requestAnimationFrame(() => {
    root.classList.remove("theme-switching");
  });
};

export const DarkModeProvider: React.FC<PropsWithChildren> = ({ children }) => {
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const currentlyDark = root.classList.contains("dark");
    setIsDark(currentlyDark);
    setMounted(true);

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleSystemChange = (e: MediaQueryListEvent) => {
      if (!localStorage.getItem(STORAGE_KEY)) {
        applyThemeAtomically(e.matches);
        setIsDark(e.matches);
      }
    };
    mediaQuery.addEventListener("change", handleSystemChange);
    return () => mediaQuery.removeEventListener("change", handleSystemChange);
  }, []);

  const toggle = useCallback(() => {
    setIsDark((prev) => {
      const next = !prev;
      applyThemeAtomically(next);
      try {
        localStorage.setItem(STORAGE_KEY, next ? "dark" : "light");
      } catch {
        // ignore storage restrictions
      }
      return next;
    });
  }, []);

  return (
    <DarkModeContext.Provider value={{ isDark, mounted, toggle }}>
      {children}
    </DarkModeContext.Provider>
  );
};

export const useDarkMode = () => {
  const context = React.useContext(DarkModeContext);
  if (!context) {
    throw new Error("useDarkMode must be used within a DarkModeProvider");
  }
  return context;
};
