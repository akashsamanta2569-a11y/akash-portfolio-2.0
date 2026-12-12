import type { MetadataRoute } from "next";
import { PROFILE } from "../data/profile";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: PROFILE.portfolioUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1.0,
    },
  ];
}
