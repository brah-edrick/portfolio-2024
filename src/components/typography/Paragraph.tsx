import React from "react";

interface ParagraphProps {
  children: React.ReactNode;
  className?: string;
  size?: "sm" | "base" | "lg";
  marginBottom?: string;
}

const sizeClasses = {
  sm: "text-sm leading-relaxed",
  base: "text-[0.9375rem] leading-[1.72]",
  lg: "text-base sm:text-lg leading-[1.68]",
};

export const Paragraph: React.FC<ParagraphProps> = ({
  children,
  className = "",
  size = "base",
  marginBottom = "mb-4",
}) => {
  return (
    <p
      className={`text-ink-secondary font-normal ${sizeClasses[size]} ${marginBottom} ${className}`}
    >
      {children}
    </p>
  );
};
