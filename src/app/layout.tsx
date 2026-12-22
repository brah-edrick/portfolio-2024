import type { Metadata } from "next";
import { Inter, Space_Grotesk, IBM_Plex_Mono } from "next/font/google";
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

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-ibm-plex-mono",
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://brah.work"),
  title: "Brandon Hedrick — Product Design Technologist & Full Stack Engineer",
  description:
    "Product Design Technologist at Doximity with 12+ years bridging design systems, UI architecture, and full-stack engineering from Honolulu, HI.",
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
    title: "Brandon Hedrick — Product Design Technologist & Full Stack Engineer",
    description:
      "Product Design Technologist at Doximity with 12+ years bridging design systems, UI architecture, and full-stack engineering from Honolulu, HI.",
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

const themeInitScript = `
  (function() {
    try {
      var stored = localStorage.getItem('brah-theme');
      var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      if (stored === 'dark' || (!stored && prefersDark)) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    } catch (e) {}
  })();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable} ${ibmPlexMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="font-sans bg-canvas text-ink antialiased">
        <DarkModeProvider>{children}</DarkModeProvider>
      </body>
    </html>
  );
}
