import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    // In development: ask crawlers to stay out. Restore allow and sitemap when live.
    rules: { userAgent: "*", disallow: "/" },
  };
}
