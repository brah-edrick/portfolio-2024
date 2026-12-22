import React from "react";

interface PromptProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  as?: "button" | "span";
}

export const Prompt: React.FC<PromptProps> = ({
  children,
  className = "",
  onClick,
  as = "button",
}) => {
  const classes = `px-3 py-1.5 font-mono text-xs font-medium border border-hairline-strong bg-btn-secondary text-ink hover:bg-cta hover:border-cta hover:text-cta-ink rounded-[4px] inline-flex items-center gap-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${className}`;

  if (as === "span") {
    return <span className={classes}>{children}</span>;
  }

  return (
    <button type="button" onClick={onClick} className={classes}>
      {children}
    </button>
  );
};
