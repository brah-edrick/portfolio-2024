"use client";

import React from "react";
import { motion } from "framer-motion";
import { H3 } from "../typography/Headings";
import { Paragraph } from "../typography/Paragraph";
import { SkillPill } from "../atoms/SkillPill";
import { ExternalLink } from "../molecules/ExternalLink";
import type { CareerItem } from "@/data/portfolio";

interface CareerEntryProps {
  entry: CareerItem;
  className?: string;
}

export const CareerEntry: React.FC<CareerEntryProps> = ({
  entry,
  className = "",
}) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className={`border border-hairline bg-surface rounded-[6px] p-5 sm:p-6 md:p-5 lg:p-7 transition-colors hover:border-hairline-strong ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">
          {entry.period}
        </span>
        {entry.current && (
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[3px] bg-accent-soft text-accent font-mono text-[10px] uppercase tracking-widest font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            Current
          </span>
        )}
      </div>

      <H3 className="mb-1">
        {entry.title}{" "}
        <span className="font-normal text-ink-muted">at</span>{" "}
        <ExternalLink href={entry.companyUrl}>{entry.company}</ExternalLink>
      </H3>

      <Paragraph className="mt-4 mb-5">{entry.summary}</Paragraph>

      <ul className="space-y-2.5 mb-6">
        {entry.highlights.map((item, idx) => (
          <li
            key={idx}
            className="flex items-start gap-3 text-[14.5px] leading-[1.65] text-ink-secondary"
          >
            <span
              aria-hidden="true"
              className="mt-[9px] w-1.5 h-1.5 rounded-full bg-accent shrink-0"
            />
            <span>
              {item.text}
              {item.link && (
                <>
                  {" "}
                  <ExternalLink
                    href={item.link.href}
                    className="font-medium text-ink"
                  >
                    {item.link.label}
                  </ExternalLink>
                </>
              )}
            </span>
          </li>
        ))}
      </ul>

      <ul className="flex flex-wrap gap-1.5 pt-4 border-t border-hairline/80">
        {entry.skills.map((skill) => (
          <SkillPill key={skill}>{skill}</SkillPill>
        ))}
      </ul>
    </motion.article>
  );
};
