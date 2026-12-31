import React from "react";
import { H2 } from "../typography/Headings";

interface SectionHeaderProps {
  title: string;
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  className = "",
}) => {
  return (
    <header
      className={`sticky top-16 md:top-0 z-20 pt-5 md:pt-9 lg:pt-12 pb-4 bg-pane-right border-b border-hairline ${className}`}
    >
      <H2>{title}</H2>
    </header>
  );
};
