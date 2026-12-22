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
    <aside className="md:sticky md:top-0 md:h-screen flex flex-col justify-between pt-24 pb-10 md:py-9 lg:py-12 md:pr-7 lg:pr-12 xl:pr-14 md:border-r md:border-hairline">
      {/* Top coordinates + theme switch (tablet & desktop) */}
      <div className="hidden md:flex items-center justify-between gap-2 pb-5 lg:pb-6 border-b border-hairline">
        <div className="flex items-center gap-2 font-mono text-[11px] tracking-wider text-ink-muted min-w-0">
          <span
            aria-hidden="true"
            className="w-1.5 h-1.5 rounded-full bg-accent shrink-0"
          />
          <span className="hidden lg:inline">{SITE_CONFIG.coordinates}</span>
          <span
            aria-hidden="true"
            className="hidden lg:inline text-hairline-strong"
          >
            ·
          </span>
          <span className="uppercase truncate">{SITE_CONFIG.location}</span>
        </div>
        <ThemeToggle showLabel hideLabelOnTablet />
      </div>

      {/* Core Identity */}
      <div className="my-auto py-4 md:py-6 lg:py-8">
        <div className="flex items-center gap-3.5 lg:gap-4 mb-5 lg:mb-6">
          <div className="relative w-16 h-16 md:w-12 md:h-12 lg:w-[72px] lg:h-[72px] rounded-[6px] overflow-hidden border border-hairline-strong bg-surface shrink-0">
            <Image
              alt={SITE_CONFIG.name}
              src="/me.png"
              fill
              priority
              sizes="(max-width: 1024px) 64px, 72px"
              className="object-cover"
            />
          </div>
          <div className="min-w-0">
            <h1 className="font-display text-2xl md:text-lg lg:text-[26px] font-bold tracking-tight text-ink leading-tight">
              {SITE_CONFIG.name}
            </h1>
            <p className="font-mono text-xs md:text-[11px] lg:text-xs text-ink-muted mt-1 leading-snug">
              <span className="md:hidden lg:inline">Product </span>Design
              Technologist <span className="text-hairline-strong">/</span>{" "}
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

        <p className="font-display text-4xl sm:text-5xl md:text-[34px] lg:text-[52px] font-bold tracking-[-0.035em] leading-[1.04] text-ink mb-4 lg:mb-5">
          Full Stack<span className="text-accent">.</span>
          <br />
          Full Sails<span className="text-accent">.</span>
        </p>

        <p className="text-[15px] md:text-[13.5px] lg:text-[15px] leading-relaxed text-ink-secondary max-w-sm">
          Building cohesive, thoughtful web software from Honolulu by day, and
          chasing trade winds on my Hobie 33 when I’m off the clock.
        </p>

        {/* Tablet & Desktop Section Navigation */}
        <nav
          aria-label="Section navigation"
          className="hidden md:block mt-6 lg:mt-9"
        >
          <ul className="space-y-0.5 lg:space-y-1">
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
      <div className="pt-5 lg:pt-6 border-t border-hairline flex flex-wrap md:flex-col lg:flex-row items-center md:items-stretch lg:items-center justify-between gap-3 lg:gap-4">
        <SocialsNav />
        <button
          type="button"
          onClick={onOpenChat}
          className="h-9 md:w-full lg:w-auto inline-flex items-center justify-center gap-2 px-3.5 rounded-[4px] bg-cta text-cta-ink hover:bg-cta-hover font-mono text-xs uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <FontAwesomeIcon icon={faCommentDots} className="w-3.5 h-3.5" />
          <span>Say hi</span>
        </button>
      </div>
    </aside>
  );
};
