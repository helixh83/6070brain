import type { MetadataRoute } from "next";
import { GAMES } from "@/data/games";

const SITE_URL = "https://brainlife.example.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/daily",
    "/health/dementia-prevention",
    "/health/brain-exercise",
    "/health/healthy-food",
  ];

  const now = new Date();

  const entries: MetadataRoute.Sitemap = staticRoutes.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: path === "" ? "daily" : "weekly",
    priority: path === "" ? 1 : 0.6,
  }));

  for (const game of GAMES) {
    entries.push({
      url: `${SITE_URL}${game.href}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    });
  }

  return entries;
}
