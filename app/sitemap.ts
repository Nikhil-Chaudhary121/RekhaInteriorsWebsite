import type { MetadataRoute } from "next";
import { site } from "@/data/site";

// Add every new page here as you create it.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: site.url, lastModified: new Date(), changeFrequency: "monthly", priority: 1 }];
}
