import type { MetadataRoute } from "next";
import { getBusiness, isDemo } from "@/lib/business";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const b = getBusiness();
  if (isDemo(b)) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: b.siteUrl ? `${b.siteUrl.replace(/\/$/, "")}/sitemap.xml` : undefined,
  };
}
