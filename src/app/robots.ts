import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site-url";

/** Everything is public. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
