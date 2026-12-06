export const dynamic = "force-static";

import type { MetadataRoute } from "next";

// Update SITE_URL to the real domain once one is bought and the site is deployed.
const SITE_URL = "https://savecalc.example.com";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
