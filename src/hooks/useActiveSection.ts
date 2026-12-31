"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { SectionId } from "@/data/portfolio";

export function useActiveSection(sectionIds: readonly SectionId[]) {
  const [activeSection, setActiveSection] = useState<SectionId>(sectionIds[0]);
  const lockRef = useRef<{ id: SectionId; expiresAt: number } | null>(null);
  const settleTimerRef = useRef<number | null>(null);

  const clearLock = useCallback(() => {
    lockRef.current = null;
    if (settleTimerRef.current !== null) {
      window.clearTimeout(settleTimerRef.current);
      settleTimerRef.current = null;
    }
  }, []);

  const selectSection = useCallback(
    (id: SectionId) => {
      clearLock();
      lockRef.current = { id, expiresAt: Date.now() + 2500 };
      setActiveSection(id);
      // Failsafe release if target is already in place and fires no scroll events
      settleTimerRef.current = window.setTimeout(() => {
        lockRef.current = null;
        settleTimerRef.current = null;
      }, 300);
    },
    [clearLock]
  );

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const ratios = new Map<SectionId, number>(
      sectionIds.map((id) => [id, 0])
    );

    const pickActiveSection = () => {
      const scrollTop = window.scrollY;
      const nearBottom =
        window.innerHeight + scrollTop >=
        document.documentElement.scrollHeight - 80;

      // Hold clicked target until the smooth scroll actually finishes
      const lock = lockRef.current;
      if (lock) {
        const targetEl = document.getElementById(lock.id);
        const targetTop = targetEl
          ? Math.abs(targetEl.getBoundingClientRect().top)
          : Infinity;
        const arrived =
          targetTop <= 72 ||
          (lock.id === sectionIds[sectionIds.length - 1] && nearBottom);
        if (arrived || Date.now() > lock.expiresAt) {
          clearLock();
        } else {
          return;
        }
      }

      if (nearBottom) {
        setActiveSection(sectionIds[sectionIds.length - 1]);
        return;
      }

      let bestId: SectionId | null = null;
      let bestRatio = 0;
      for (const id of sectionIds) {
        const ratio = ratios.get(id) ?? 0;
        if (ratio > bestRatio) {
          bestRatio = ratio;
          bestId = id;
        }
      }

      if (bestId) {
        setActiveSection(bestId);
        return;
      }

      const activationOffset = Math.min(window.innerHeight * 0.35, 240);
      let current: SectionId = sectionIds[0];
      for (const el of elements) {
        if (el.getBoundingClientRect().top <= activationOffset) {
          current = el.id as SectionId;
        }
      }
      setActiveSection(current);
    };

    const handleScroll = () => {
      if (lockRef.current) {
        if (settleTimerRef.current !== null) {
          window.clearTimeout(settleTimerRef.current);
        }
        settleTimerRef.current = window.setTimeout(() => {
          lockRef.current = null;
          settleTimerRef.current = null;
          pickActiveSection();
        }, 160);
      }
      pickActiveSection();
    };

    const handleScrollEnd = () => {
      if (lockRef.current) {
        clearLock();
        pickActiveSection();
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(
            entry.target.id as SectionId,
            entry.isIntersecting ? entry.intersectionRatio : 0
          );
        }
        pickActiveSection();
      },
      {
        rootMargin: "-15% 0px -55% 0px",
        threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
      }
    );

    elements.forEach((el) => observer.observe(el));
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("scrollend", handleScrollEnd, { passive: true });
    window.addEventListener("wheel", clearLock, { passive: true });
    window.addEventListener("touchstart", clearLock, { passive: true });
    pickActiveSection();

    return () => {
      observer.disconnect();
      clearLock();
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("scrollend", handleScrollEnd);
      window.removeEventListener("wheel", clearLock);
      window.removeEventListener("touchstart", clearLock);
    };
  }, [sectionIds, clearLock]);

  return { activeSection, selectSection };
}
