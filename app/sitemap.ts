import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";
import { absoluteUrl, publicPaths, siteUrl } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheLife("max");

  if (!siteUrl) return [];

  return publicPaths.map((path) => ({
    url: absoluteUrl(path) ?? `${siteUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "/" ? "monthly" : "yearly",
    priority: path === "/" ? 1 : path.includes("crown-molding") ? 0.9 : 0.7,
  }));
}
