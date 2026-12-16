import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "../styles/globals.css";
import "../styles/landing.css";
import SmoothScroll from "@/components/SmoothScroll";
import { structuredData } from "@/components/landing/content";

// Lexa's notes are set in Geist.
const geist = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist",
  weight: "100 900",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#1c0a04",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://lextutor.online"),
  title: "LexTutor: Train the judgment the exam demands",
  description:
    "LexTutor (lextutor.online) is a written theory and legal drafting evaluation platform proven across all five Nigerian Law School Bar Part II courses: 2,972 past question parts (2009 to 2026), 576 Draft Lab exercises, 79 indexed Nigerian statutes and rules of court, and 415 landmark cases read in full judgment or law report.",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
    },
  },
  openGraph: {
    type: "website",
    siteName: "LexTutor",
    title: "LexTutor: Train the judgment the exam demands",
    description:
      "Build procedural fluency to Nigerian Law School examinable standards using actual Bar examination papers (2009 to 2026), Draft Lab court processes, and line-by-line Lexa Points anchored to primary Nigerian statutes and report-verified judicial precedent.",
    url: "https://lextutor.online/",
    locale: "en_NG",
    images: [
      {
        url: "/landing/og-cover.jpg",
        width: 2880,
        height: 1800,
        alt: "LexTutor: Train the judgment the exam demands",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "LexTutor: Train the judgment the exam demands",
    description:
      "Build procedural fluency to Nigerian Law School examinable standards across all five Bar Part II courses, 2009 to 2026.",
    images: ["/landing/og-cover.jpg"],
  },
  icons: {
    icon: [
      { url: "/landing/art/lextutor-mark.png", type: "image/png" },
      { url: "/images/logo/LT_logo_type_1_white_L_gold_T.svg", type: "image/svg+xml" },
    ],
    apple: "/landing/art/lextutor-mark.png",
  },
};

// Before paint: arm entrance states only when motion is allowed, so a still page shows everything.
const bootScript = `(function(){if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('lx-motion');})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark" className={geist.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=Instrument+Sans:wght@400;500;600&family=Source+Sans+3:wght@400;500;600&family=Tinos:ital,wght@0,400;0,700;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
