import type { MetadataRoute } from "next";
import { schoolPages } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://nyamatahs.example";
  const staticPages: MetadataRoute.Sitemap = [
    { url: baseUrl, changeFrequency: "monthly", priority: 1 },
    { url: `${baseUrl}/search`, changeFrequency: "monthly", priority: 0.4 },
  ];

  return [
    ...staticPages,
    ...Object.keys(schoolPages).map((slug) => ({
      url: `${baseUrl}/${slug}`,
      changeFrequency: "monthly" as const,
      priority: slug === "about" || slug === "academics" ? 0.8 : 0.6,
    })),
  ];
}
