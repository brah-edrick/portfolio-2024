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
    <header className={`mb-8 pb-4 border-b border-hairline ${className}`}>
      <div className="flex items-center gap-2.5 mb-2">
        <span className="font-mono text-xs font-medium text-accent">
          {index}
        </span>
        <span aria-hidden="true" className="text-hairline-strong font-mono text-xs">
          /
        </span>
        <span className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
          {label}
        </span>
      </div>
      <H2>{title}</H2>
    </header>
  );
};
