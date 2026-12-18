import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  // The day the site was built: every build of main is a change to what the pages say, so the date never goes stale.
  const lastModified = new Date();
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
