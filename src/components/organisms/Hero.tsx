"use client";

import React from "react";
import Image from "next/image";
import { ThemeToggle } from "../atoms/ThemeToggle";
import { NavElement } from "../atoms/NavElement";
import { SocialsNav } from "../molecules/SocialsNav";
import { NAV_SECTIONS, SITE_CONFIG, type SectionId } from "@/data/portfolio";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCommentDots } from "@fortawesome/free-solid-svg-icons";

interface HeroProps {
  activeSection: SectionId;
  onNavigate: (id: SectionId) => void;
  onOpenChat: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  activeSection,
  onNavigate,
  onOpenChat,
}) => {
  return (
    <aside className="lg:sticky lg:top-0 lg:h-screen flex flex-col justify-between pt-24 pb-10 lg:py-12 lg:pr-12 xl:pr-14 lg:border-r lg:border-hairline">
      {/* Top coordinates + theme switch (desktop) */}
      <div className="hidden lg:flex items-center justify-between pb-6 border-b border-hairline">
        <div className="flex items-center gap-2 font-mono text-[11px] tracking-wider text-ink-muted">
          <span
            aria-hidden="true"
            className="w-1.5 h-1.5 rounded-full bg-accent"
          />
          <span>{SITE_CONFIG.coordinates}</span>
          <span aria-hidden="true" className="text-hairline-strong">
            ·
          </span>
          <span className="uppercase">{SITE_CONFIG.location}</span>
        </div>
        <ThemeToggle showLabel />
      </div>

      {/* Core Identity */}
      <div className="my-auto py-4 lg:py-8">
        <div className="flex items-center gap-4 mb-6">
          <div className="relative w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-[6px] overflow-hidden border border-hairline-strong bg-surface shrink-0">
            <Image
              alt={SITE_CONFIG.name}
              src="/me.png"
              fill
              priority
              sizes="72px"
              className="object-cover"
            />
          </div>
          <div>
            <h1 className="font-display text-2xl sm:text-[26px] font-bold tracking-tight text-ink leading-tight">
              {SITE_CONFIG.name}
            </h1>
            <p className="font-mono text-xs text-ink-muted mt-1">
              {SITE_CONFIG.role}{" "}
              <span className="text-hairline-strong">/</span>{" "}
              <a
                href={SITE_CONFIG.companyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink hover:text-accent transition-colors underline decoration-hairline-strong underline-offset-4 hover:decoration-accent"
              >
                {SITE_CONFIG.company}
              </a>
            </p>
          </div>
        </div>

        <p className="font-display text-4xl sm:text-5xl lg:text-[52px] font-bold tracking-[-0.035em] leading-[1.03] text-ink mb-5">
          Full Stack<span className="text-accent">.</span>
          <br />
          Full Sails<span className="text-accent">.</span>
        </p>

        <p className="text-[15px] leading-relaxed text-ink-secondary max-w-sm">
          Designing and engineering cohesive digital systems and thoughtful
          interfaces in Honolulu—and sailing my Hobie 33 off Oʻahu whenever the
          trade winds are up.
        </p>

        {/* Desktop Section Navigation */}
        <nav aria-label="Section navigation" className="hidden lg:block mt-9">
          <ul className="space-y-1">
            {NAV_SECTIONS.map((section) => (
              <NavElement
                key={section.id}
                index={section.index}
                href={`#${section.id}`}
                isSelected={activeSection === section.id}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(section.id);
                }}
              >
                {section.label}
              </NavElement>
            ))}
          </ul>
        </nav>
      </div>

      {/* Bottom Socials + Say Hi CTA */}
      <div className="pt-6 border-t border-hairline flex flex-wrap items-center justify-between gap-4">
        <SocialsNav />
        <button
          type="button"
          onClick={onOpenChat}
          className="h-9 inline-flex items-center gap-2 px-3.5 rounded-[4px] bg-cta text-cta-ink hover:bg-cta-hover font-mono text-xs uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <FontAwesomeIcon icon={faCommentDots} className="w-3.5 h-3.5" />
          <span>Say hi</span>
        </button>
      </div>
    </aside>
  );
};
