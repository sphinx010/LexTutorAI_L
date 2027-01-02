import type { MetadataRoute } from "next";
import { COURSE_GUIDE_PAGES } from "@/components/landing/course-pages-data";

export default function sitemap(): MetadataRoute.Sitemap {
  // The day the site was built: every build of main is a change to what the pages say, so the date never goes stale.
  const lastModified = new Date();
  return [
    { url: "https://lextutor.online/", lastModified, changeFrequency: "weekly", priority: 1 },
    { url: "https://lextutor.online/bar-finals-app", lastModified, changeFrequency: "weekly", priority: 0.9 },
    ...COURSE_GUIDE_PAGES.map((course) => ({
      url: `https://lextutor.online/courses/${course.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    ...["workspaces", "engine", "library", "questions"].map((page) => ({
      url: `https://lextutor.online/${page}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
  ];
}
