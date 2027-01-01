import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "../styles/globals.css";
import "../styles/landing.css";
import "../styles/landing-lexa.css";
import "../styles/landing-install.css";
import SmoothScroll from "@/components/SmoothScroll";
import { structuredData } from "@/components/landing/content";
import { sharePage } from "@/components/landing/share";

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
    "LexTutor (lextutor.online) is a written theory and legal drafting evaluation platform proven across all five Nigerian Law School Bar Part II courses: 2,972 past question parts (2009 to 2026), 576 Draft Lab exercises, 79 indexed Nigerian statutes and rules of court, and 415 cases read in the full judgment or law report.",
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
  // Link previews: the card says the promise, the title is the name, and one line for a first-time reader (founder,
  // 2026-12-16; the link goes to the Assistant Director-General of the Nigerian Law School). The address is
  // lextutor.online, where the page is served (2026-12-18).
  ...sharePage("LexTutor", "Written answers and drafting for the Bar Final Examinations, reviewed against Nigerian law.", "/"),
  icons: {
    icon: [
      { url: "/landing/art/lextutor-mark.png?v=2", type: "image/png" },
      { url: "/landing/art/lextutor-mark.svg?v=2", type: "image/svg+xml" },
    ],
    apple: "/landing/art/lextutor-mark.png?v=2",
  },
};

// Before paint: arm entrance states only when motion is allowed, so a still page shows everything. If the page's scripts
// have not come alive in six seconds, everything is shown as it is.
const bootScript = `(function(){if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){var d=document.documentElement;d.classList.add('lx-motion');setTimeout(function(){if(d.dataset.lxLive===undefined)d.classList.remove('lx-motion')},6000)}})();`;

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
