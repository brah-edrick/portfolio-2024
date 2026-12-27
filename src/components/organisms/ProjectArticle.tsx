"use client";

import React from "react";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChrome, faGithub } from "@fortawesome/free-brands-svg-icons";
import { faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";
import { H3 } from "../typography/Headings";
import { Paragraph } from "../typography/Paragraph";
import { SkillPill } from "../atoms/SkillPill";
import { ProjectPreview } from "../molecules/ProjectPreview";
import type { ProjectItem } from "@/data/portfolio";

interface ProjectArticleProps {
  project: ProjectItem;
  className?: string;
}

export const ProjectArticle: React.FC<ProjectArticleProps> = ({
  project,
  className = "",
}) => {
  const primaryHref = project.liveUrl || project.repoUrl;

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
          <span className="text-accent font-medium">{project.index}</span>
          <span aria-hidden="true" className="text-hairline-strong">
            /
          </span>
          <span className="uppercase tracking-wider truncate">
            {project.category}
          </span>
        </div>
        <span className="shrink-0 ml-3">{project.year}</span>
      </div>

      {/* Preview */}
      {primaryHref ? (
        <a
          href={primaryHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${project.title}`}
          className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
        >
          <ProjectPreview
            previewType={project.previewType}
            imageSrc={project.imageSrc}
            imageAlt={project.imageAlt}
          />
        </a>
      ) : (
        <ProjectPreview
          previewType={project.previewType}
          imageSrc={project.imageSrc}
          imageAlt={project.imageAlt}
        />
      )}

      {/* Body */}
      <div className="p-5 sm:p-6 md:p-5 lg:p-7">
        <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
          <H3>{project.title}</H3>
          <div className="flex flex-wrap items-center gap-2">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[4px] bg-cta text-cta-ink hover:bg-cta-hover font-mono text-[0.6875rem] uppercase tracking-wider no-underline transition-colors"
              >
                <span>Live</span>
                <FontAwesomeIcon
                  icon={faArrowUpRightFromSquare}
                  className="w-2.5 h-2.5"
                />
              </a>
            )}
            {project.chromeStoreUrl && (
              <a
                href={project.chromeStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[4px] border border-hairline bg-btn-secondary hover:bg-btn-secondary-hover hover:border-accent hover:text-accent font-mono text-[0.6875rem] uppercase tracking-wider text-ink no-underline transition-colors"
              >
                <FontAwesomeIcon icon={faChrome} className="w-3 h-3" />
                <span>Chrome</span>
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[4px] border border-hairline bg-btn-secondary hover:bg-btn-secondary-hover hover:border-accent hover:text-accent font-mono text-[0.6875rem] uppercase tracking-wider text-ink no-underline transition-colors"
              >
                <FontAwesomeIcon icon={faGithub} className="w-3 h-3" />
                <span>Code</span>
              </a>
            )}
          </div>
        </div>

        <Paragraph className="mb-4">{project.summary}</Paragraph>

        {project.highlights.length > 0 && (
          <ul className="space-y-2 mb-6">
            {project.highlights.map((highlight, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary"
              >
                <span
                  aria-hidden="true"
                  className="mt-[0.5rem] w-1 h-1 rounded-full bg-accent shrink-0"
                />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        )}

        <ul className="flex flex-wrap gap-1.5 pt-4 border-t border-hairline/70">
          {project.skills.map((skill) => (
            <SkillPill key={skill}>{skill}</SkillPill>
          ))}
        </ul>
      </div>
    </motion.article>
  );
};
