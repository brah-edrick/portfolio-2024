import React from "react";
import { H2 } from "../typography/Headings";

interface SectionHeaderProps {
  index: string;
  label: string;
  title: string;
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  index,
  label,
  title,
  className = "",
}) => {
  return (
    <header
      className={`sticky top-16 lg:top-0 z-20 -mx-2 px-2 pt-5 lg:pt-12 pb-4 mb-6 bg-canvas border-b border-hairline ${className}`}
    >
      <div className="flex items-center gap-2.5 mb-1.5">
        <span className="font-mono text-xs font-medium text-accent">
          {index}
        </span>
        <span
          aria-hidden="true"
          className="text-hairline-strong font-mono text-xs"
        >
          /
        </span>
        <span className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
          {label}
        </span>
      </div>
      <H2>{title}</H2>

      {/* Smooth scroll fade curtain directly below the sticky header */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-full h-10 bg-gradient-to-b from-canvas via-canvas/80 to-transparent"
      />
    </header>
  );
};
