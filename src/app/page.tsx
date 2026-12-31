"use client";

import React, { useState, useCallback, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBars,
  faClose,
  faCommentDots,
  faEnvelope,
} from "@fortawesome/free-solid-svg-icons";
import { faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { Hero } from "@/components/organisms/Hero";
import { CareerEntry } from "@/components/organisms/CareerEntry";
import { ProjectArticle } from "@/components/organisms/ProjectArticle";
import { ChatBot } from "@/components/organisms/ChatBot";
import { SectionHeader } from "@/components/molecules/SectionHeader";
import { ExternalLink } from "@/components/molecules/ExternalLink";
import { MobileNavElement } from "@/components/atoms/NavElement";
import { ThemeToggle } from "@/components/atoms/ThemeToggle";
import { Paragraph } from "@/components/typography/Paragraph";
import { Bold } from "@/components/typography/Bold";
import { Emoji } from "@/components/typography/Emoji";
import { useActiveSection } from "@/hooks/useActiveSection";
import {
  AT_A_GLANCE,
  CAREER_ENTRIES,
  NAV_SECTIONS,
  PROJECTS,
  SITE_CONFIG,
  type SectionId,
} from "@/data/portfolio";

const SECTION_IDS = NAV_SECTIONS.map((s) => s.id) as SectionId[];

export default function Home() {
  const [isChatBotOpen, setChatBotIsOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { activeSection, selectSection } = useActiveSection(SECTION_IDS);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 52);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isHeaderSolid = isScrolled || isMobileMenuOpen;

  const navigateToSection = useCallback(
    (id: SectionId) => {
      setIsMobileMenuOpen(false);
      selectSection(id);
      window.requestAnimationFrame(() => {
        const el = document.getElementById(id);
        if (!el) return;
        const mobileHeaderOffset = window.innerWidth < 768 ? 64 : 0;
        const top =
          el.getBoundingClientRect().top + window.scrollY - mobileHeaderOffset;
        window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
      });
    },
    [selectSection]
  );

  return (
    <>
      {/* Mobile Header: buttons sit inline in Hero section at top, solidifies with animated name on scroll */}
      <header
        className={`md:hidden fixed top-0 inset-x-0 z-40 border-b transition-[background-color,border-color] duration-200 ease-out ${
          isHeaderSolid
            ? "pointer-events-auto bg-canvas border-hairline"
            : "pointer-events-none bg-canvas/0 border-transparent"
        }`}
      >
        <div className="max-w-[1200px] mx-auto px-5 h-16 flex items-center">
          <AnimatePresence>
            {isHeaderSolid && (
              <motion.a
                key="mobile-header-brand"
                href="#top"
                onClick={(e) => {
                  e.preventDefault();
                  setIsMobileMenuOpen(false);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="flex items-center no-underline"
              >
                <span className="font-display font-semibold text-base tracking-tight text-ink">
                  {SITE_CONFIG.name}
                </span>
              </motion.a>
            )}
          </AnimatePresence>

          <div className="ml-auto pointer-events-auto flex items-center gap-2">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileMenuOpen}
              className="w-9 h-9 rounded-[4px] border border-hairline bg-btn-secondary hover:bg-btn-secondary-hover flex items-center justify-center text-ink hover:border-hairline-strong transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <FontAwesomeIcon
                icon={isMobileMenuOpen ? faClose : faBars}
                className="w-4 h-4"
              />
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.nav
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16, ease: "easeOut" }}
              className="border-t border-hairline bg-canvas px-5"
            >
              <ul className="py-2">
                {NAV_SECTIONS.map((section) => (
                  <MobileNavElement
                    key={section.id}
                    href={`#${section.id}`}
                    isSelected={activeSection === section.id}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToSection(section.id);
                    }}
                  >
                    {section.label}
                  </MobileNavElement>
                ))}
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      setChatBotIsOpen(true);
                    }}
                    className="w-full block py-2.5 text-left text-accent font-sans text-sm font-medium"
                  >
                    Say Aloha (Brah Bot)
                  </button>
                </li>
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {/* Main Architectural Split Layout */}
      <div id="top" className="overflow-x-clip">
        <div className="max-w-[75rem] mx-auto px-5 sm:px-6 lg:px-8">
          <div className="md:grid md:grid-cols-[270px_1fr] lg:grid-cols-[minmax(22.5rem,26.875rem)_1fr]">
            <Hero
              activeSection={activeSection}
              onNavigate={navigateToSection}
              onOpenChat={() => setChatBotIsOpen(true)}
            />

            <main className="relative isolate flex flex-col pt-px md:pt-0 md:pl-7 lg:pl-12 xl:pl-14">
              {/* Full-bleed slightly darker content backdrop (edge-to-edge on mobile, right of divider on md+) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-screen md:left-0 md:translate-x-0 border-t border-hairline md:border-t-0 bg-pane-right -z-10"
              />

              <div className="relative flex-1">
                <div className="pb-12">
                  {/* ABOUT */}
                  <section id="about" className="scroll-mt-16 md:scroll-mt-0">
                    <SectionHeader title="About" />

                    <div className="pt-8">
                      <Paragraph size="lg" className="text-ink mb-5">
                        Over the past <Bold>12+ years</Bold>, I’ve worked at the
                        intersection of digital design and engineering, building{" "}
                        <Bold>
                          design systems, front-end architectures, APIs
                        </Bold>
                        , and thoughtful <Bold>UI/UX</Bold>.
                      </Paragraph>

                      <Paragraph>
                        I consider myself a bit of a chameleon. I’m in my
                        element when collaborating closely with designers and
                        engineers to ship experiences that are{" "}
                        <Bold>
                          efficient, consistent, and genuinely delightful
                        </Bold>
                        .
                      </Paragraph>

                      <Paragraph>
                        Right now, I’m a <Bold>Product Design Technologist</Bold>{" "}
                        at{" "}
                        <ExternalLink href={SITE_CONFIG.companyUrl}>
                          Doximity
                        </ExternalLink>
                        , where I serve as <Bold>lead designer</Bold> for the{" "}
                        <ExternalLink href="https://www.amion.com/">
                          AMiON
                        </ExternalLink>{" "}
                        desktop product while helping champion design and UI
                        consistency across the broader app and marketing pages.
                        A big part of my workflow also leans heavily into AI
                        tools for design and development, including{" "}
                        <Bold>
                          Claude Design, Codex, and writing custom skills
                        </Bold>
                        .
                      </Paragraph>

                      <Paragraph marginBottom="mb-6">
                        When I’m away from the keyboard, you’ll find me out on
                        the water sailing my <Bold>Hobie 33</Bold>, paddling,
                        trail running, or hiking through the mountains and
                        jungles of Oʻahu.
                      </Paragraph>

                      {/* At-a-Glance Spec Grid */}
                      <dl className="grid grid-cols-1 sm:grid-cols-3 border border-hairline bg-surface rounded-[6px] divide-y sm:divide-y-0 sm:divide-x divide-hairline">
                        {AT_A_GLANCE.map((item) => (
                          <div key={item.label} className="p-4 md:p-3.5 lg:p-5">
                            <dt className="font-mono text-xs text-ink-muted mb-1.5">
                              {item.label}
                            </dt>
                            <dd className="font-display text-lg md:text-base lg:text-lg font-semibold text-ink leading-snug">
                              {item.value}
                            </dd>
                            <dd className="text-xs text-ink-secondary mt-0.5">
                              {item.detail}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  </section>

                  {/* CAREER */}
                  <section
                    id="career"
                    className="mt-8 md:mt-3 lg:mt-0 scroll-mt-16 md:scroll-mt-0"
                  >
                    <SectionHeader title="Career" />
                    <div className="pt-8 space-y-8">
                      {CAREER_ENTRIES.map((entry) => (
                        <CareerEntry key={entry.id} entry={entry} />
                      ))}
                    </div>
                  </section>

                  {/* PROJECTS */}
                  <section
                    id="projects"
                    className="mt-12 md:mt-10 scroll-mt-16 md:scroll-mt-0"
                  >
                    <SectionHeader title="Projects" />
                    <div className="pt-8 space-y-8">
                      {PROJECTS.map((project) => (
                        <ProjectArticle key={project.id} project={project} />
                      ))}
                    </div>
                  </section>

                  {/* CONNECT */}
                  <section
                    id="connect"
                    className="mt-12 md:mt-10 scroll-mt-16 md:scroll-mt-0"
                  >
                    <SectionHeader title="Connect" />

                    <div className="pt-8">
                      <div className="border border-hairline bg-surface rounded-[6px] p-6 sm:p-8">
                        <Paragraph size="lg" className="text-ink mb-3">
                          Always happy to say hi.
                        </Paragraph>
                        <Paragraph marginBottom="mb-6">
                          Whether you want to talk design systems, front-end
                          architecture, MCP tooling, or swap notes on something
                          you’re building, my inbox is always open.
                        </Paragraph>

                        <div className="flex flex-wrap items-center gap-3">
                          <a
                            href={SITE_CONFIG.email}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-[4px] bg-cta text-cta-ink hover:bg-cta-hover font-sans text-sm font-medium no-underline transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                          >
                            <FontAwesomeIcon
                              icon={faEnvelope}
                              className="w-3.5 h-3.5"
                            />
                            <span>Get in touch</span>
                          </a>

                          <a
                            href={SITE_CONFIG.socials.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-[4px] border border-hairline-strong bg-btn-secondary hover:bg-btn-secondary-hover text-ink hover:border-cta hover:text-cta font-sans text-sm font-medium no-underline transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                          >
                            <FontAwesomeIcon
                              icon={faLinkedin}
                              className="w-3.5 h-3.5"
                            />
                            <span>LinkedIn</span>
                          </a>

                          <button
                            type="button"
                            onClick={() => setChatBotIsOpen(true)}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-[4px] border border-hairline-strong bg-btn-secondary hover:bg-btn-secondary-hover text-ink hover:border-accent hover:text-accent font-sans text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                          >
                            <FontAwesomeIcon
                              icon={faCommentDots}
                              className="w-3.5 h-3.5"
                            />
                            <span>Chat with Brah Bot</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </section>
                </div>

                {/* Bottom-fold scroll fade mask (stops cleanly above footer) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none sticky bottom-0 z-20 h-20 -mt-20 bg-gradient-to-t from-pane-right via-pane-right/85 to-transparent"
                />
              </div>

              {/* Minimal Swiss Colophon aligned with Hero's bottom Say Hi bar */}
              <footer className="pb-10 md:pb-9 lg:pb-12 pt-5 lg:pt-6 border-t border-hairline pr-14 xl:pr-0">
                <div className="md:min-h-[90px] lg:min-h-0 lg:h-9 flex flex-col lg:flex-row lg:items-center justify-center lg:justify-between gap-1.5 lg:gap-2 font-mono text-xs text-ink-muted">
                  <p>
                    Crafted with <span className="text-ink">Aloha</span> in{" "}
                    <span className="text-ink">{SITE_CONFIG.location}</span>{" "}
                    <Emoji label="rainbow">🌈</Emoji>
                  </p>
                  <p>Next.js · TypeScript · Tailwind CSS</p>
                </div>
              </footer>
            </main>
          </div>
        </div>
      </div>

      {/* Floating Brah Bot Launcher */}
      <button
        type="button"
        onClick={() => setChatBotIsOpen((prev) => !prev)}
        aria-label={isChatBotOpen ? "Close Brah Bot" : "Open Brah Bot"}
        title={isChatBotOpen ? "Close Brah Bot" : "Say hi to Brah Bot"}
        className="fixed bottom-4 right-4 sm:right-6 z-50 h-12 w-12 rounded-[6px] border border-cta-hover bg-cta text-cta-ink hover:bg-cta-hover shadow-lg flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={isChatBotOpen ? "close" : "open"}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.16 }}
            className="flex items-center justify-center"
          >
            {isChatBotOpen ? (
              <FontAwesomeIcon icon={faClose} className="w-4 h-4" />
            ) : (
              <span className="text-lg leading-none" aria-hidden="true">
                🤙
              </span>
            )}
          </motion.span>
        </AnimatePresence>
      </button>

      <ChatBot isOpen={isChatBotOpen} close={() => setChatBotIsOpen(false)} />
    </>
  );
}
