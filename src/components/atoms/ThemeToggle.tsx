"use client";

import React from "react";
import { useDarkMode } from "@/contexts/darkModeContext";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMoon, faSun } from "@fortawesome/free-solid-svg-icons";
import { AnimatePresence, motion } from "framer-motion";

interface ThemeToggleProps {
  showLabel?: boolean;
  className?: string;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({
  showLabel = false,
  className = "",
}) => {
  const { isDark, mounted, toggle } = useDarkMode();

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={`inline-flex items-center gap-2 px-2.5 py-1.5 rounded-[4px] border border-hairline bg-btn-secondary text-ink hover:bg-btn-secondary-hover hover:border-hairline-strong transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${className}`}
    >
      <span className="relative w-3.5 h-3.5 flex items-center justify-center overflow-hidden">
        {mounted ? (
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={isDark ? "sun" : "moon"}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              className="flex items-center justify-center"
            >
              <FontAwesomeIcon
                icon={isDark ? faSun : faMoon}
                className="w-3.5 h-3.5"
              />
            </motion.span>
          </AnimatePresence>
        ) : (
          <span className="w-3.5 h-3.5" />
        )}
      </span>
      {showLabel && (
        <span className="font-mono text-[11px] uppercase tracking-wider">
          {mounted ? (isDark ? "Light" : "Dark") : "Theme"}
        </span>
      )}
    </button>
  );
};
