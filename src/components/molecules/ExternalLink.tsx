import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";

interface ExternalLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  showIcon?: boolean;
}

export const ExternalLink: React.FC<ExternalLinkProps> = ({
  href,
  children,
  className = "",
  showIcon = true,
}) => {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group/link inline-flex items-center gap-1.5 text-ink hover:text-accent transition-colors underline decoration-hairline-strong underline-offset-4 hover:decoration-accent ${className}`}
    >
      <span>{children}</span>
      {showIcon && (
        <FontAwesomeIcon
          icon={faArrowUpRightFromSquare}
          className="w-2.5 h-2.5 text-ink-muted group-hover/link:text-accent transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
        />
      )}
    </a>
  );
};
