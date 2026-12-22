"use client";

import React from "react";
import { useDarkMode } from "@/contexts/darkModeContext";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMoon, faSun } from "@fortawesome/free-solid-svg-icons";
import { AnimatePresence, motion } from "framer-motion";

interface ThemeToggleProps {
  showLabel?: boolean;
  hideLabelOnTablet?: boolean;
  className?: string;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({
  showLabel = false,
  hideLabelOnTablet = false,
  className = "",
}) => {
  const { isDark, mounted, toggle } = useDarkMode();

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={`inline-flex items-center justify-center rounded-[4px] border border-hairline bg-btn-secondary text-ink hover:bg-btn-secondary-hover hover:border-hairline-strong transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
        showLabel
          ? hideLabelOnTablet
            ? "h-8 gap-2 px-2.5 md:w-8 md:gap-0 md:px-0 lg:w-auto lg:gap-2 lg:px-2.5"
            : "h-8 gap-2 px-2.5"
          : "w-9 h-9"
      } ${className}`}
    >
      <span
        className={`relative flex items-center justify-center overflow-hidden ${
          showLabel ? "w-3.5 h-3.5" : "w-4 h-4"
        }`}
      >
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
                className={showLabel ? "w-3.5 h-3.5" : "w-4 h-4"}
              />
            </motion.span>
          </AnimatePresence>
        ) : (
          <span className={showLabel ? "w-3.5 h-3.5" : "w-4 h-4"} />
        )}
      </span>
      {showLabel && (
        <span
          className={`font-mono text-[11px] uppercase tracking-wider ${
            hideLabelOnTablet ? "md:hidden lg:inline" : ""
          }`}
        >
          {mounted ? (isDark ? "Light" : "Dark") : "Theme"}
        </span>
      )}
    </button>
  );
};
