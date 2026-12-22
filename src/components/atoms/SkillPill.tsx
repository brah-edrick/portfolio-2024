import React from "react";

interface SkillPillProps {
  children: React.ReactNode;
  className?: string;
}

export const SkillPill: React.FC<SkillPillProps> = ({
  children,
  className = "",
}) => {
  return (
    <li
      className={`inline-flex items-center px-2.5 py-1 rounded-[4px] border border-hairline bg-surface-subtle font-mono text-[0.6875rem] tracking-wide text-ink-secondary transition-colors hover:border-hairline-strong hover:text-ink ${className}`}
    >
      {children}
    </li>
  );
};
