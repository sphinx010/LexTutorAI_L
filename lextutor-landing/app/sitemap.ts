import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-17");
  return [
    { url: "https://lextutor.online/", lastModified, changeFrequency: "weekly", priority: 1 },
    ...["workspaces", "engine", "library", "questions"].map((page) => ({
      url: `https://lextutor.online/${page}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
