import type { MetadataRoute } from "next";

import { site } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return site.url ? [{ url: new URL("/", site.url).href }] : [];
}
