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
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className={`group border border-hairline bg-surface rounded-[6px] overflow-hidden transition-colors hover:border-hairline-strong ${className}`}
    >
      {/* Swiss Metadata Strip */}
      <div className="px-5 py-2.5 border-b border-hairline bg-surface-subtle/50 flex items-center justify-between font-mono text-[0.6875rem] text-ink-muted">
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-accent font-medium">{entry.index}</span>
          <span aria-hidden="true" className="text-hairline-strong">
            /
          </span>
          <span className="uppercase tracking-wider truncate">
            {entry.category}
          </span>
        </div>
        <span className="shrink-0 ml-3">{entry.period}</span>
      </div>

      {/* Body */}
      <div className="p-5 sm:p-6 md:p-5 lg:p-7">
        <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
          <H3>
            {entry.title}{" "}
            <span className="font-normal text-ink-muted">at</span>{" "}
            <ExternalLink href={entry.companyUrl}>{entry.company}</ExternalLink>
          </H3>
          {entry.current && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[4px] bg-accent-soft text-accent font-mono text-[0.6875rem] uppercase tracking-wider font-medium shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              Current
            </span>
          )}
        </div>

        <Paragraph className="mb-4">{entry.summary}</Paragraph>

        <ul className="space-y-2 mb-6">
          {entry.highlights.map((item, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary"
            >
              <span
                aria-hidden="true"
                className="mt-[0.5rem] w-1 h-1 rounded-full bg-accent shrink-0"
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

        <ul className="flex flex-wrap gap-1.5 pt-4 border-t border-hairline/70">
          {entry.skills.map((skill) => (
            <SkillPill key={skill}>{skill}</SkillPill>
          ))}
        </ul>
      </div>
    </motion.article>
  );
};
