"use client";

import React from "react";
import Image from "next/image";
import { ThemeToggle } from "../atoms/ThemeToggle";
import { HonoluluConditions } from "../atoms/HonoluluConditions";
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
    <aside className="md:sticky md:top-0 md:h-screen md:pr-7 lg:pr-12 xl:pr-14 md:border-r md:border-hairline">
      <div className="flex flex-col justify-between h-full md:max-h-[56rem] pt-3.5 pb-10 md:py-9 lg:py-12">
      {/* Top: Identity Lockup */}
      <div className="flex items-start md:items-center gap-3.5 xs:gap-4 pr-[88px] md:pr-0 pb-5 lg:pb-6 border-b border-hairline">
        <div className="relative w-16 h-16 xs:w-[72px] xs:h-[72px] md:w-16 md:h-16 lg:w-20 lg:h-20 rounded-[6px] overflow-hidden border border-hairline-strong bg-surface shrink-0">
          <Image
            alt={SITE_CONFIG.name}
            src="/me.jpg"
            fill
            priority
            sizes="(max-width: 1024px) 72px, 160px"
            className="object-cover"
          />
        </div>
        <div className="min-w-0">
          <h1 className="font-display text-lg xs:text-xl md:text-lg lg:text-2xl font-bold tracking-tight text-ink leading-tight">
            {SITE_CONFIG.name}
          </h1>
          <p className="font-mono text-xs md:text-[11px] lg:text-xs text-ink-muted mt-1 leading-snug">
            <span className="md:hidden lg:inline">Product </span>Design
            Technologist
          </p>
          <p className="hidden md:block font-mono md:text-[11px] lg:text-xs text-ink-muted mt-0.5 leading-snug">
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

      {/* Middle: Statement, Blurb, Section Nav */}
      <div className="my-auto py-5 md:py-5 lg:py-6">
        <p className="font-display text-4xl sm:text-5xl md:text-[34px] lg:text-[3.25rem] font-bold tracking-[-0.035em] leading-[1.04] text-ink mb-4 lg:mb-5">
          Full Stack<span className="text-accent">.</span>
          <br />
          Full Sails<span className="text-accent">.</span>
        </p>

        <p className="text-[0.9375rem] md:text-[13.5px] lg:text-[0.9375rem] leading-relaxed text-ink-secondary max-w-sm">
          Building cohesive, thoughtful web software from Honolulu by day, and
          chasing trade winds on my Hobie 33 when I’m off the clock.
        </p>

        {/* Tablet & Desktop Section Navigation */}
        <nav
          aria-label="Section navigation"
          className="hidden md:block mt-6 lg:mt-8"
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

      {/* Bottom: Quiet Wind Forecast + Theme Toggle, then Socials + Say Hi */}
      <div>
        <div className="hidden md:flex items-center justify-between gap-2 pb-3.5">
          <HonoluluConditions />
          <ThemeToggle showLabel hideLabelOnTablet />
        </div>
        <div className="pt-5 lg:pt-6 border-t border-hairline flex flex-wrap md:flex-col lg:flex-row items-center md:items-stretch lg:items-center justify-between gap-3 lg:gap-4">
          <SocialsNav />
          <button
            type="button"
            onClick={onOpenChat}
            className="h-9 md:w-full lg:w-auto inline-flex items-center justify-center gap-2 px-3.5 rounded-[4px] bg-cta text-cta-ink hover:bg-cta-hover font-mono text-xs uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <FontAwesomeIcon icon={faCommentDots} className="w-3.5 h-3.5" />
            <span>Say Aloha</span>
          </button>
        </div>
      </div>
      </div>
    </aside>
  );
};
