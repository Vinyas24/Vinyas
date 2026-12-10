import type { Metadata, Viewport } from "next";
import { Big_Shoulders, Instrument_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Frame } from "@/components/Frame";
import { Cursor } from "@/components/Cursor";
import { ScrollReadout } from "@/components/ScrollReadout";
import { Header } from "@/components/Header";
import { SmoothScroll } from "@/components/SmoothScroll";

const display = Big_Shoulders({
  subsets: ["latin"],
  weight: "800",
  display: "swap",
  variable: "--font-display",
  adjustFontFallback: false,
});

const sans = Instrument_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Vinyas — Backend & AI infrastructure, Bengaluru",
  description:
    "Vinyas is a 2026 computer science graduate in Bengaluru building Java and Python backend systems: retrieval, MCP tooling, caches and distributed services. Open to Java backend and AI-infrastructure roles.",
  authors: [{ name: "Vinyas" }],
  creator: "Vinyas",
  keywords: [
    "Vinyas",
    "Java backend developer",
    "AI infrastructure",
    "Spring Boot",
    "MCP server",
    "RAG",
    "Bengaluru",
    "2026 graduate",
  ],
  openGraph: {
    title: "Vinyas — Backend & AI infrastructure",
    description:
      "Java and Python backend systems, built and benchmarked: a RAG engine, an MCP tooling server, and a distributed URL shortener.",
    type: "website",
    locale: "en_IN",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#F1F2EE",
  width: "device-width",
  initialScale: 1,
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-IN"
      className={`${display.variable} ${sans.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js');",
          }}
        />
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Frame />
        <Cursor />
        <ScrollReadout />
        <Header />
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
