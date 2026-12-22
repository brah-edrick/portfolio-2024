import React from "react";

interface HeadingProps {
  children: React.ReactNode;
  className?: string;
}

export const H1: React.FC<HeadingProps> = ({ children, className = "" }) => (
  <h1
    className={`font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink ${className}`}
  >
    {children}
  </h1>
);

export const H2: React.FC<HeadingProps> = ({ children, className = "" }) => (
  <h2
    className={`font-display text-2xl sm:text-3xl font-bold tracking-tight text-ink ${className}`}
  >
    {children}
  </h2>
);

export const H3: React.FC<HeadingProps> = ({ children, className = "" }) => (
  <h3
    className={`font-display text-lg sm:text-xl font-semibold tracking-tight text-ink ${className}`}
  >
    {children}
  </h3>
);

export const H4: React.FC<HeadingProps> = ({ children, className = "" }) => (
  <h4
    className={`font-mono text-xs uppercase tracking-widest text-ink-muted ${className}`}
  >
    {children}
  </h4>
);
