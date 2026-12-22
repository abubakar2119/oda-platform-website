import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

/** The site is a single page. Add entries here if routes are added. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteUrl, changeFrequency: "monthly", priority: 1 }];
}
