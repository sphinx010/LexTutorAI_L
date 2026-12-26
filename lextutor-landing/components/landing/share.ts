import type { Metadata } from "next";

// Card B, the crystal (founder, 2026-12-16). The version changes with the card: crawlers keep an image by its address.
// The card is read from the app, which serves it on every deploy.
export const SHARE_CARD = "https://app.lextutor.online/assets/branding/lextutor-share-crystal.jpg?v=2";

// A page's link preview: the card, the page's own title and line, and its address on lextutor.online.
// A page that sets its own preview replaces the layout's whole, so the card is given with every one.
export function sharePage(title: string, description: string, path: string): Pick<Metadata, "openGraph" | "twitter"> {
  return {
    openGraph: {
      type: "website",
      siteName: "LexTutor",
      url: path,
      title,
      description,
      locale: "en_NG",
      images: [
        {
          url: SHARE_CARD,
          width: 1200,
          height: 630,
          type: "image/jpeg",
          alt: "LexTutor. Train the judgment the exam demands.",
        },
      ],
    },
    twitter: { card: "summary_large_image", title, description, images: [SHARE_CARD] },
  };
}
