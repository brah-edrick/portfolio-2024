import React from "react";

interface NavElementProps {
  isSelected: boolean;
  index: string;
  href: string;
  children: React.ReactNode;
  onClick?: (event: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => void;
}

export const NavElement: React.FC<NavElementProps> = ({
  isSelected,
  index,
  href,
  children,
  onClick,
}) => {
  return (
    <li>
      <a
        href={href}
        onClick={onClick}
        aria-current={isSelected ? "location" : undefined}
        className={`group flex items-center gap-3 py-1.5 no-underline transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm ${
          isSelected ? "text-ink" : "text-ink-muted hover:text-ink"
        }`}
      >
        <span
          className={`font-mono text-[0.6875rem] tracking-wider transition-colors ${
            isSelected ? "text-accent" : "text-ink-muted group-hover:text-ink"
          }`}
        >
          {index}
        </span>
        <span
          aria-hidden="true"
          className={`h-[1px] transition-all duration-300 ${
            isSelected
              ? "w-10 bg-accent"
              : "w-5 bg-hairline-strong group-hover:w-8 group-hover:bg-ink"
          }`}
        />
        <span
          className={`font-mono text-xs uppercase tracking-widest transition-colors ${
            isSelected ? "font-medium text-ink" : "font-normal"
          }`}
        >
          {children}
        </span>
      </a>
    </li>
  );
};

export const MobileNavElement: React.FC<NavElementProps> = ({
  isSelected,
  index,
  href,
  children,
  onClick,
}) => {
  return (
    <li>
      <a
        href={href}
        onClick={onClick}
        aria-current={isSelected ? "location" : undefined}
        className={`flex items-center gap-3 py-2.5 px-2 no-underline border-b border-hairline/60 last:border-b-0 transition-colors ${
          isSelected ? "text-ink font-medium" : "text-ink-muted hover:text-ink"
        }`}
      >
        <span
          className={`font-mono text-[11px] ${
            isSelected ? "text-accent" : "text-ink-muted"
          }`}
        >
          {index}
        </span>
        <span className="font-mono text-xs uppercase tracking-widest">
          {children}
        </span>
      </a>
    </li>
  );
};
