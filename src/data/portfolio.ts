export interface CareerItem {
  id: string;
  index: string;
  category: string;
  period: string;
  title: string;
  company: string;
  companyUrl: string;
  current?: boolean;
  summary: string;
  highlights: {
    text: string;
    link?: {
      label: string;
      href: string;
    };
  }[];
  skills: string[];
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  year: string;
  liveUrl?: string;
  chromeStoreUrl?: string;
  repoUrl?: string;
  imageSrc?: string;
  imageAlt?: string;
  previewType?: "image" | "mcp" | "swiss";
  summary: string;
  highlights: string[];
  skills: string[];
}

export const SITE_CONFIG = {
  name: "Brandon Hedrick",
  role: "Product Design Technologist",
  company: "Doximity",
  companyUrl: "https://www.doximity.com/about/company",
  location: "Honolulu, HI",
  coordinates: "21.31° N, 157.86° W",
  email: "mailto:b62d934d-8eea-4012-8cc4-d61d748b317b@brahedrick.anonaddy.me",
  socials: {
    github: "https://github.com/brah-edrick",
    mcp: "https://github.com/brah-edrick/brah-mcp",
    linkedin: "https://www.linkedin.com/in/blhedrick/",
    spotify:
      "https://open.spotify.com/user/12138597312?si=7e5a9f0b1cfb4cd0",
    strava: "https://www.strava.com/athletes/118707041",
  },
} as const;

export const NAV_SECTIONS = [
  { id: "about", index: "01", label: "About" },
  { id: "career", index: "02", label: "Career" },
  { id: "projects", index: "03", label: "Projects" },
  { id: "connect", index: "04", label: "Connect" },
] as const;

export type SectionId = (typeof NAV_SECTIONS)[number]["id"];

export const AT_A_GLANCE = [
  {
    label: "Currently",
    value: "Doximity",
    detail: "Product Design Technologist",
  },
  {
    label: "Focus",
    value: "12+ Years",
    detail: "Design Systems & Full Stack",
  },
  {
    label: "Off-Screen",
    value: "Salty",
    detail: "Sailboat Racing off Oʻahu",
  },
] as const;

export const CAREER_ENTRIES: CareerItem[] = [
  {
    id: "doximity",
    index: "01",
    category: "Digital Health",
    period: "Feb 2026 - Present",
    title: "Product Design Technologist",
    company: "Doximity",
    companyUrl: "https://www.doximity.com/about/company",
    current: true,
    summary:
      "Bridging product design, front-end engineering, and AI-assisted workflows to build cohesive, high-craft digital health experiences for clinicians across the Doximity ecosystem.",
    highlights: [
      {
        text: "Serve as lead designer for the AMiON desktop product, driving product design, visual consistency, and usability across core online physician scheduling workflows.",
        link: {
          label: "AMiON",
          href: "https://www.amion.com/",
        },
      },
      {
        text: "Support design and UI consistency across the broader Doximity application, translating shared design language into resilient, reusable front-end patterns.",
      },
      {
        text: "Elevate craft, responsiveness, and visual coherence across Doximity’s marketing pages alongside design and engineering partners.",
      },
      {
        text: "Work heavily with AI design and development tools, including Claude Design, Codex, and authoring custom agent skills to accelerate prototyping, design exploration, and consistent implementation.",
      },
    ],
    skills: [
      "Design Systems",
      "UI Architecture",
      "AI Tooling",
      "Claude Design",
      "Codex",
      "Agent Skills",
      "React",
      "TypeScript",
      "Component Libraries",
      "CSS",
      "Accessibility",
      "Prototyping",
    ],
  },
  {
    id: "redox",
    index: "02",
    category: "Healthcare Interop",
    period: "May 2018 - Oct 2025",
    title: "Senior / Staff Full Stack Engineer",
    company: "Redox",
    companyUrl: "https://www.redoxengine.com/",
    summary:
      "Served as the front-end architecture lead and full-stack contributor across Redox’s healthcare interoperability platform, customer dashboard, and developer documentation.",
    highlights: [
      {
        text: "Architected the migration of Redox’s core customer dashboard SPA from AngularJS to React and TypeScript, establishing front-end best practices and shared component standards.",
        link: {
          label: "Dashboard SPA",
          href: "https://dashboard.redoxengine.com/#/login",
        },
      },
      {
        text: "Led the design and launch of a custom API documentation platform built with React, Gatsby, TypeScript, Contentful, and client-side FlexSearch so the content team could ship independently.",
        link: {
          label: "Redox Docs",
          href: "https://docs.redoxengine.com/",
        },
      },
      {
        text: "Built new capabilities, refined legacy endpoints, and hardened security across Redox’s core customer-facing Node.js and Express APIs.",
      },
    ],
    skills: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "Kubernetes",
      "Gatsby",
      "Vite",
      "Contentful",
      "Jest",
      "Docker",
      "Component Libraries",
      "CSS Modules",
      "Netlify",
    ],
  },
  {
    id: "accenture-song",
    index: "03",
    category: "Digital Agency",
    period: "Aug 2014 - May 2018",
    title: "Senior Front End Developer",
    company: "Accenture Song",
    companyUrl:
      "https://www.accenture.com/us-en/about/accenture-song-index",
    summary:
      "Delivered responsive web experiences and component systems across industries ranging from local brands to Fortune 500 enterprises.",
    highlights: [
      {
        text: "Collaborated closely with design teams at Fjord, Chaotic Moon, and partner agencies, balancing visual craft with technical feasibility, timelines, and budgets.",
      },
      {
        text: "Adopted Brad Frost’s Atomic Design early in my career to build modular UI systems and establish a shared vocabulary between designers and developers.",
      },
      {
        text: "Progressed from semantic CMS templating (Jade/Pug, Sass, jQuery) into modern single-page application architecture with React, Angular, and TypeScript.",
      },
    ],
    skills: [
      "Atomic Design",
      "Component Libraries",
      "React",
      "TypeScript",
      "Angular",
      "AngularJS",
      "RxJS",
      "Sass",
      "Responsive Layouts",
      "Jade/Pug",
      "jQuery",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "sail-control-studio",
    index: "01",
    title: "Sail Control Studio",
    category: "AI-Directed Design & Build · Interactive 3D",
    year: "2026",
    liveUrl: "https://sailtrim.brah.work/",
    repoUrl: "https://github.com/brah-edrick/sail-trim-simulator",
    imageSrc: "/sail-control-studio.png",
    imageAlt: "Sail Control Studio interactive 3D sail trim simulator screenshot",
    previewType: "image",
    summary:
      "An interactive 3D sailing simulator built as a visual teaching tool for sail trim, designed and refined iteratively with AI using real-world sailing experience and sailing guides. Combines product design craft, domain intuition, and AI-assisted engineering to make complex sail behavior approachable.",
    highlights: [
      "Directed the end-to-end build with AI, pairing design critique with hands-on sailing experience and sail trim guides to refine visual hierarchy, rig geometry, and physical realism until everything felt true to life.",
      "Designed intuitive visual teaching tools on top of a custom physics overhaul, including live draft scans, telltales, airflow maps, CAD wireframe and dark modes, and JSON state snapshots for inspecting edge cases.",
      "Iterated heavily on interaction design and responsive mobile UX, refining dismissible panels, touch steering, non-overlapping camera framing, and a see-through slider ghost mode so you can watch sails react as you adjust trim.",
    ],
    skills: [
      "AI-Directed Development",
      "Product Design",
      "Interaction Design",
      "UI/UX Refinement",
      "Three.js",
      "TypeScript",
      "Interactive Prototyping",
      "Vercel",
    ],
  },
  {
    id: "bauhaus-funhaus",
    index: "02",
    title: "Bauhaus Funhaus",
    category: "Generative Design · Chrome Extension",
    year: "2026",
    liveUrl: "https://brah-edrick.github.io/bauhaus-funhaus/",
    chromeStoreUrl:
      "https://chromewebstore.google.com/detail/bauhaus-funhaus/bkoadbjkbbackfgnnngmamjcabcfgbfk",
    repoUrl: "https://github.com/brah-edrick/bauhaus-funhaus",
    imageSrc: "/bauhaus-funhaus.png",
    imageAlt: "Bauhaus Funhaus generative SVG motif canvas screenshot",
    previewType: "image",
    summary:
      "A living, rule-driven Bauhaus geometric canvas and Chrome New Tab extension. Curated architectural motifs slowly crystallize out of an ambient tile grid, hold, and dissolve back into coherent patterns, paired with a built-in Motif Studio and Catalog for designing and syncing your own compositions.",
    highlights: [
      "14 pure-SVG geometric primitives governed by neighbor-aware adjacency rules, ensuring curves, arcs, and stepped corners join flush without awkward visual pairings.",
      "Live choreography engine across 69 curated motifs and 7 dual light and dark Bauhaus palettes, with viewport-proportional density scaling and interactive click waves.",
      "Built-in Motif Studio (drag-and-drop composer, rotation, recoloring) and Motif Catalog (per-motif hiding and shape banning), packaged from a single codebase for both the web and a privacy-first Chrome Manifest V3 extension with cross-device sync.",
    ],
    skills: [
      "React",
      "TypeScript",
      "Vite",
      "Framer Motion",
      "SVG",
      "Generative Design",
      "Chrome Extension",
    ],
  },
  {
    id: "brah-mcp",
    index: "03",
    title: "brah-mcp",
    category: "MCP Server · AI Tooling",
    year: "2026",
    repoUrl: "https://github.com/brah-edrick/brah-mcp",
    previewType: "mcp",
    summary:
      "A personal Model Context Protocol (MCP) server that makes my background, career, and work directly queryable by AI assistants and MCP-compatible clients.",
    highlights: [
      "Exposes structured personal and engineering context as clean MCP tools and resources.",
      "Explores how personal portfolios can evolve into agent-friendly interfaces alongside traditional websites.",
    ],
    skills: ["TypeScript", "Model Context Protocol", "Node.js", "AI Tooling"],
  },
  {
    id: "sailing-logbook",
    index: "04",
    title: "Sailing Logbook",
    category: "Full Stack Web App",
    year: "2025",
    liveUrl: "https://sailing-logbook.vercel.app/",
    repoUrl: "https://github.com/brah-edrick/sailing-logbook",
    imageSrc: "/sailing-logbook.png",
    imageAlt: "Sailing Logbook application screenshot",
    previewType: "image",
    summary:
      "A clean digital logbook built with Next.js to record passages and days on the water. Publicly browsable for readers, with authenticated keeper controls for logging and editing entries.",
    highlights: [
      "Role-aware auth protecting API routes and conditionally rendering keeper actions.",
      "Shared client/server Zod schemas with React Hook Form, backed by NeonDB Postgres and Prisma with paginated, sortable endpoints.",
      "Tested end-to-end across components and routes with Jest and React Testing Library.",
    ],
    skills: [
      "Next.js",
      "TypeScript",
      "Prisma",
      "NeonDB",
      "Zod",
      "Chakra UI",
      "React Hook Form",
      "Auth",
      "Jest",
      "Vercel",
    ],
  },
  {
    id: "financial-simulations",
    index: "05",
    title: "Financial Simulations Visualizer",
    category: "Data Visualization · UI/UX",
    year: "2024",
    liveUrl: "https://brah-edrick.github.io/finance-simulations/#/retirement",
    repoUrl: "https://github.com/brah-edrick/financial-simulations",
    imageSrc: "/financial-simulations.png",
    imageAlt: "Financial Simulations Visualizer screenshot",
    previewType: "image",
    summary:
      "Four interactive financial planning and retirement calculators designed to turn intimidating compound-growth math into a calm, confidence-building interface.",
    highlights: [
      "Relatable defaults and clear data hierarchy keep dense financial projections approachable.",
      "Interactive Tremor visualizations paired with subtle input debouncing for smooth, real-time reactivity.",
    ],
    skills: [
      "React",
      "TypeScript",
      "UI/UX Design",
      "Data Visualization",
      "Tremor",
      "Tailwind CSS",
      "Vite",
    ],
  },
  {
    id: "redox-documentation",
    index: "06",
    title: "Redox Documentation",
    category: "Developer Experience · CMS Architecture",
    year: "2022",
    liveUrl: "https://docs.redoxengine.com/",
    imageSrc: "/redox-documentation.png",
    imageAlt: "Redox API documentation website screenshot",
    previewType: "image",
    summary:
      "A bespoke API documentation platform uniting engineering-maintained API contracts with headless CMS guides, built before turnkey doc frameworks fit the bill.",
    highlights: [
      "Decoupled Contentful CMS architecture letting the documentation team manage navigation, ordering, and content across contexts.",
      "Statically rendered API schemas blended seamlessly with author-managed editorial guides and custom FlexSearch indexing.",
    ],
    skills: [
      "React",
      "TypeScript",
      "Gatsby",
      "Contentful",
      "FlexSearch",
      "Component Libraries",
      "CSS Modules",
      "Netlify",
    ],
  },
  {
    id: "portfolio-site",
    index: "07",
    title: "brah.work",
    category: "Design Systems · Swiss Editorial",
    year: "2026",
    repoUrl: "https://github.com/brah-edrick/portfolio-2024",
    previewType: "swiss",
    summary:
      "This site, reimagined around Scandinavian/Swiss typographic discipline, true light and dark design tokens, architectural hairlines, and purposeful motion.",
    highlights: [
      "Split-rail layout with live scroll-spy navigation and responsive mobile drawer.",
      "Plus Jakarta Sans, Inter, and IBM Plex Mono type scale built with Tailwind CSS, Next.js, and Framer Motion.",
    ],
    skills: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Design Systems",
      "Vercel",
    ],
  },
];
