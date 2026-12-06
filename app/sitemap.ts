export const dynamic = "force-static";

import type { MetadataRoute } from "next";
import { CALCULATORS } from "../lib/calculators";

// Update SITE_URL to the real domain once one is bought and the site is deployed.
const SITE_URL = "https://savecalc.example.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: new Date("2026-12-05"), changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/calculators/`, lastModified: new Date("2026-12-05"), changeFrequency: "monthly", priority: 0.8 },
  ];
  for (const c of CALCULATORS) {
    pages.push({
      url: `${SITE_URL}/calculators/${c.slug}/`,
      lastModified: new Date("2026-12-05"),
      changeFrequency: "monthly",
      priority: 0.9,
    });
  }
  return pages;
}
