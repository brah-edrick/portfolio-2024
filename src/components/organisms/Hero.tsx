"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { ThemeToggle } from "../atoms/ThemeToggle";
import { HonoluluConditions } from "../atoms/HonoluluConditions";
import { VerticalNav } from "../atoms/NavElement";
import { SocialsNav } from "../molecules/SocialsNav";
import { SITE_CONFIG, type SectionId } from "@/data/portfolio";

const COMET_REST_X = 5;
const COMET_START_X = 78;

interface CometPeriodProps {
  id: string;
  delayMs: number;
}

const CometPeriod: React.FC<CometPeriodProps> = ({ id, delayMs }) => {
  const prefersReducedMotion = useReducedMotion();
  const circleRef = useRef<SVGCircleElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const gradRef = useRef<SVGLinearGradientElement>(null);
  const [visible, setVisible] = useState(false);

  const targetX = useMotionValue(COMET_START_X);
  const headX = useSpring(targetX, { stiffness: 360, damping: 28, mass: 0.55 });
  const tailX = useSpring(targetX, { stiffness: 65, damping: 16, mass: 0.9 });

  const syncSvg = useCallback(() => {
    const h = headX.get();
    const t = tailX.get();

    if (circleRef.current) {
      circleRef.current.setAttribute("cx", h.toFixed(2));
    }

    if (pathRef.current && gradRef.current) {
      const dx = t - h;
      if (Math.abs(dx) < 0.8) {
        pathRef.current.setAttribute("d", "");
      } else {
        const midX = h + dx * 0.45;
        pathRef.current.setAttribute(
          "d",
          `M ${h.toFixed(2)} 0.4 Q ${midX.toFixed(2)} 3 ${t.toFixed(
            2
          )} 5 Q ${midX.toFixed(2)} 7 ${h.toFixed(2)} 9.6 Z`
        );
        gradRef.current.setAttribute("x1", h.toFixed(2));
        gradRef.current.setAttribute("x2", t.toFixed(2));
      }
    }
  }, [headX, tailX]);

  useEffect(() => {
    const unsubHead = headX.on("change", syncSvg);
    const unsubTail = tailX.on("change", syncSvg);
    return () => {
      unsubHead();
      unsubTail();
    };
  }, [headX, tailX, syncSvg]);

  useEffect(() => {
    if (prefersReducedMotion) {
      targetX.jump(COMET_REST_X);
      headX.jump(COMET_REST_X);
      tailX.jump(COMET_REST_X);
      syncSvg();
      setVisible(true);
      return;
    }

    targetX.jump(COMET_START_X);
    headX.jump(COMET_START_X);
    tailX.jump(COMET_START_X);
    syncSvg();

    const timer = window.setTimeout(() => {
      setVisible(true);
      targetX.set(COMET_REST_X);
    }, delayMs);

    return () => window.clearTimeout(timer);
  }, [delayMs, prefersReducedMotion, targetX, headX, tailX, syncSvg]);

  return (
    <span
      aria-hidden="true"
      className={`relative inline-block w-[0.18em] h-[0.18em] ml-[0.06em] align-baseline transition-opacity duration-100 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      <svg
        viewBox="0 0 10 10"
        className="block w-full h-full overflow-visible"
      >
        <defs>
          <linearGradient
            ref={gradRef}
            id={id}
            gradientUnits="userSpaceOnUse"
            x1={COMET_REST_X}
            y1="5"
            x2={COMET_REST_X}
            y2="5"
          >
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.95" />
            <stop offset="50%" stopColor="var(--accent)" stopOpacity="0.38" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path ref={pathRef} d="" fill={`url(#${id})`} />
        <circle
          ref={circleRef}
          cx={COMET_REST_X}
          cy="5"
          r="5"
          fill="var(--accent)"
        />
      </svg>
    </span>
  );
};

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
  const prefersReducedMotion = useReducedMotion();

  return (
    <aside className="md:sticky md:top-0 md:h-[100dvh] md:overflow-y-auto md:overscroll-contain swiss-scroll md:-ml-6 md:pl-6 lg:-ml-8 lg:pl-8 md:pr-7 lg:pr-12 xl:pr-14 md:border-r md:border-hairline">
      <div className="flex flex-col justify-between md:min-h-[min(100%,56rem)] pt-3.5 pb-10 md:py-9 lg:py-12">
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
          <p className="font-sans text-sm md:text-[13px] lg:text-sm text-ink-secondary mt-0.5 leading-snug">
            <span className="md:hidden lg:inline">Product </span>Design
            Technologist
          </p>
          <p className="hidden md:block font-sans md:text-[13px] lg:text-sm text-ink-muted mt-0.5 leading-snug">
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
          <motion.span
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="inline-block"
          >
            Full Stack
            <CometPeriod id="comet-period-stack" delayMs={320} />
            <span className="sr-only">.</span>
          </motion.span>
          <br />
          <motion.span
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="inline-block"
          >
            Full Sails
            <CometPeriod id="comet-period-sails" delayMs={480} />
            <span className="sr-only">.</span>
          </motion.span>
        </p>

        <p className="text-[0.9375rem] md:text-[13.5px] lg:text-[0.9375rem] leading-relaxed text-ink-secondary max-w-sm">
          Bridging product design, front-end engineering, and AI workflows to
          ship thoughtful web software.
        </p>

        {/* Tablet & Desktop Section Navigation */}
        <VerticalNav
          activeSection={activeSection}
          onNavigate={onNavigate}
        />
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
            className="h-9 md:w-full lg:w-auto inline-flex items-center justify-center gap-2 px-3.5 rounded-[4px] bg-cta text-cta-ink hover:bg-cta-hover font-sans text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <span className="text-sm leading-none" aria-hidden="true">
              🤙
            </span>
            <span>Say Aloha</span>
          </button>
        </div>
      </div>
      </div>
    </aside>
  );
};
