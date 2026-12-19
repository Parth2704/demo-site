import type { MetadataRoute } from "next";
import { getBusiness, isDemo } from "@/lib/business";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const b = getBusiness();
  if (isDemo(b) || !b.siteUrl) return [];
  return [{ url: b.siteUrl, lastModified: new Date() }];
}
