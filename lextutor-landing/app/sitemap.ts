import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://lextutor.online/",
      lastModified: new Date("2026-12-16"),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
