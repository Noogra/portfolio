import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url:             "https://portfolio-seven-beryl-20.vercel.app",
      lastModified:    new Date(),
      changeFrequency: "monthly",
      priority:        1,
    },
  ];
}
