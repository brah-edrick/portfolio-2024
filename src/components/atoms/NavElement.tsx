"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { NAV_SECTIONS, type SectionId } from "@/data/portfolio";

interface MobileNavElementProps {
  isSelected: boolean;
  href: string;
  children: React.ReactNode;
  onClick?: (event: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => void;
}

export const MobileNavElement: React.FC<MobileNavElementProps> = ({
  isSelected,
  href,
  children,
  onClick,
}) => {
  return (
    <li>
      <a
        href={href}
        onClick={onClick}
        aria-current={isSelected ? "location" : undefined}
        className={`block py-2.5 no-underline border-b border-hairline/60 last:border-b-0 font-sans text-sm transition-colors ${
          isSelected ? "text-ink font-medium" : "text-ink-muted hover:text-ink"
        }`}
      >
        {children}
      </a>
    </li>
  );
};

interface VerticalNavProps {
  activeSection: SectionId;
  onNavigate: (id: SectionId) => void;
}

export const VerticalNav: React.FC<VerticalNavProps> = ({
  activeSection,
  onNavigate,
}) => {
  const listRef = useRef<HTMLUListElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const circleRef = useRef<SVGCircleElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const gradRef = useRef<SVGLinearGradientElement>(null);
  const hasMountedRef = useRef(false);
  const [ready, setReady] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const targetY = useMotionValue(0);
  // Fast leading dot + slower lagging tail create a tapered wake that decays into the dot
  const headY = useSpring(targetY, { stiffness: 420, damping: 32, mass: 0.55 });
  const tailY = useSpring(targetY, { stiffness: 65, damping: 16, mass: 0.9 });

  const syncSvg = useCallback(() => {
    const h = headY.get();
    const t = tailY.get();

    if (circleRef.current) {
      circleRef.current.setAttribute("cy", h.toFixed(2));
    }

    if (pathRef.current && gradRef.current) {
      const dy = t - h;
      if (Math.abs(dy) < 0.75) {
        pathRef.current.setAttribute("d", "");
      } else {
        const midY = h + dy * 0.45;
        pathRef.current.setAttribute(
          "d",
          `M 0.2 ${h.toFixed(2)} Q 1.8 ${midY.toFixed(2)} 3 ${t.toFixed(
            2
          )} Q 4.2 ${midY.toFixed(2)} 5.8 ${h.toFixed(2)} Z`
        );
        gradRef.current.setAttribute("y1", h.toFixed(2));
        gradRef.current.setAttribute("y2", t.toFixed(2));
      }
    }
  }, [headY, tailY]);

  useEffect(() => {
    const unsubHead = headY.on("change", syncSvg);
    const unsubTail = tailY.on("change", syncSvg);
    return () => {
      unsubHead();
      unsubTail();
    };
  }, [headY, tailY, syncSvg]);

  const activeSectionRef = useRef(activeSection);
  activeSectionRef.current = activeSection;

  const measureCenterFor = useCallback((sectionId: SectionId) => {
    const activeIndex = Math.max(
      0,
      NAV_SECTIONS.findIndex((s) => s.id === sectionId)
    );
    const el = itemRefs.current[activeIndex];
    if (!el || el.offsetHeight === 0) return null;
    return el.offsetTop + el.offsetHeight / 2;
  }, []);

  useEffect(() => {
    const centerY = measureCenterFor(activeSection);
    if (centerY === null) return;

    if (!hasMountedRef.current || prefersReducedMotion) {
      targetY.jump(centerY);
      headY.jump(centerY);
      tailY.jump(centerY);
      syncSvg();
      hasMountedRef.current = true;
      setReady(true);
    } else {
      targetY.set(centerY);
    }
  }, [activeSection, measureCenterFor, prefersReducedMotion, targetY, headY, tailY, syncSvg]);

  useEffect(() => {
    const listEl = listRef.current;
    if (!listEl || typeof ResizeObserver === "undefined") return;

    let lastHeight = listEl.offsetHeight;
    const observer = new ResizeObserver(() => {
      const nextHeight = listEl.offsetHeight;
      if (nextHeight === 0 || (hasMountedRef.current && nextHeight === lastHeight)) {
        return;
      }
      lastHeight = nextHeight;
      const centerY = measureCenterFor(activeSectionRef.current);
      if (centerY === null) return;
      targetY.jump(centerY);
      headY.jump(centerY);
      tailY.jump(centerY);
      syncSvg();
      hasMountedRef.current = true;
      setReady(true);
    });

    observer.observe(listEl);
    return () => observer.disconnect();
  }, [measureCenterFor, targetY, headY, tailY, syncSvg]);

  return (
    <nav aria-label="Section navigation" className="hidden md:block mt-6 lg:mt-8">
      <ul ref={listRef} className="relative space-y-2.5 max-w-[240px]">
        {/* Floating left-margin vermilion dot with tapered decaying motion trail */}
        <svg
          aria-hidden="true"
          className={`pointer-events-none absolute -left-3 lg:-left-4 -translate-x-1/2 top-0 w-[6px] h-full overflow-visible text-accent transition-opacity duration-150 ${
            ready ? "opacity-100" : "opacity-0"
          }`}
        >
          <defs>
            <linearGradient
              ref={gradRef}
              id="nav-trail-grad"
              gradientUnits="userSpaceOnUse"
              x1="3"
              x2="3"
              y1="0"
              y2="0"
            >
              <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.95" />
              <stop offset="50%" stopColor="var(--accent)" stopOpacity="0.4" />
              <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path ref={pathRef} d="" fill="url(#nav-trail-grad)" />
          <circle ref={circleRef} cx="3" cy="10" r="3" fill="var(--accent)" />
        </svg>

        {NAV_SECTIONS.map((section, idx) => {
          const isSelected = activeSection === section.id;
          return (
            <li
              key={section.id}
              ref={(node) => {
                itemRefs.current[idx] = node;
              }}
            >
              <a
                href={`#${section.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(section.id);
                }}
                aria-current={isSelected ? "location" : undefined}
                className={`inline-block text-left no-underline rounded-[2px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  isSelected
                    ? "text-ink font-medium"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                <span className="font-sans text-sm">{section.label}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};
