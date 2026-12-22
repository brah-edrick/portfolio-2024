"use client";

import React, { ReactNode, useEffect } from "react";
import { faClose } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { AnimatePresence, motion } from "framer-motion";

interface ChatFrameProps {
  isOpen: boolean;
  close: () => void;
  children?: ReactNode;
  title?: string;
  subtitle?: string;
}

export const ChatFrame: React.FC<ChatFrameProps> = ({
  children,
  isOpen,
  close,
  title = "Brah Bot",
  subtitle = "Say hi or get in touch",
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, close]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="false"
          aria-label="Brah Bot chat"
          initial={{ opacity: 0, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 14, scale: 0.98 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="fixed bottom-20 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] max-w-[370px] h-[440px] max-h-[70vh] flex flex-col rounded-[6px] border border-hairline-strong bg-surface shadow-2xl overflow-hidden"
        >
          <div className="px-4 py-3 border-b border-hairline bg-surface-subtle flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="w-2 h-2 rounded-full bg-accent"
              />
              <div className="flex flex-col">
                <span className="font-display text-sm font-semibold text-ink leading-tight">
                  {title}
                </span>
                <span className="font-mono text-[10.5px] uppercase tracking-wider text-ink-muted">
                  {subtitle}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={close}
              aria-label="Close chat"
              className="w-7 h-7 rounded-[4px] bg-btn-secondary hover:bg-btn-secondary-hover flex items-center justify-center text-ink-secondary hover:text-ink transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <FontAwesomeIcon icon={faClose} className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 flex flex-col items-start gap-2.5 swiss-scroll bg-surface">
            {children}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
