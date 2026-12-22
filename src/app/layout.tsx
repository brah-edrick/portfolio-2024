import type { Metadata } from "next";
import {
  Inter,
  Space_Grotesk,
  IBM_Plex_Mono,
  IBM_Plex_Sans,
  Plus_Jakarta_Sans,
  DM_Sans,
  Newsreader,
  Syne,
  JetBrains_Mono,
} from "next/font/google";
import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
import "./globals.css";
import { DarkModeProvider } from "@/contexts/darkModeContext";

config.autoAddCss = false;

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["500", "600", "700"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  weight: ["500", "600", "700"],
  display: "swap",
  adjustFontFallback: false,
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  weight: ["600", "700", "800"],
  display: "swap",
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  variable: "--font-ibm-plex-sans",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-ibm-plex-mono",
  weight: ["400", "500"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://brah.work"),
  title: "Brandon Hedrick - Product Design Technologist & Full Stack Engineer",
  description:
    "Product Design Technologist at Doximity with 12+ years bridging design systems, UI architecture, and full-stack engineering in Honolulu, and sailing a Hobie 33 off Oʻahu.",
  keywords: [
    "Brandon Hedrick",
    "Product Design Technologist",
    "Design Engineer",
    "Full Stack Engineer",
    "Design Systems",
    "React",
    "TypeScript",
    "Next.js",
    "UI/UX Engineering",
    "Doximity",
    "Honolulu",
  ],
  authors: [{ name: "Brandon Hedrick" }],
  creator: "Brandon Hedrick",
  publisher: "Brandon Hedrick",
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://brah.work",
    siteName: "brah.work",
    title: "Brandon Hedrick - Product Design Technologist & Full Stack Engineer",
    description:
      "Product Design Technologist at Doximity with 12+ years bridging design systems, UI architecture, and full-stack engineering in Honolulu, and sailing a Hobie 33 off Oʻahu.",
    images: [
      {
        url: "/me.png",
        width: 1200,
        height: 1200,
        alt: "Brandon Hedrick",
      },
    ],
  },
  alternates: {
    canonical: "https://brah.work",
  },
  category: "technology",
  classification: "Portfolio",
};

const initScript = `
  (function() {
    try {
      var stored = localStorage.getItem('brah-theme');
      var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      if (stored === 'dark' || (!stored && prefersDark)) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      var params = new URLSearchParams(window.location.search);
      var font = (params.get('font') || '').toLowerCase();
      var validFonts = ['swiss', 'grotesk', 'editorial', 'nordic', 'bauhaus', 'plex'];
      if (validFonts.indexOf(font) !== -1) {
        document.documentElement.setAttribute('data-font', font);
      }
    } catch (e) {}
  })();
`;

const fontVariables = [
  inter.variable,
  spaceGrotesk.variable,
  plusJakarta.variable,
  dmSans.variable,
  newsreader.variable,
  syne.variable,
  ibmPlexSans.variable,
  ibmPlexMono.variable,
  jetbrainsMono.variable,
].join(" ");

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={fontVariables}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: initScript }} />
      </head>
      <body className="font-sans bg-canvas text-ink antialiased">
        <DarkModeProvider>{children}</DarkModeProvider>
      </body>
    </html>
  );
}
