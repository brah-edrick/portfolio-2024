import React from "react";

interface EmojiProps {
  label?: string;
  children: React.ReactNode;
  className?: string;
}

export const Emoji: React.FC<EmojiProps> = ({
  label,
  children,
  className = "",
}) => {
  return (
    <span
      role="img"
      aria-label={label || undefined}
      aria-hidden={label ? undefined : true}
      className={`inline-block ${className}`}
    >
      {children}
    </span>
  );
};
