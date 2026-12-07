import type { MetadataRoute } from "next";

import { site } from "@/config/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.manifestName,
    short_name: site.shortName,
    description: site.description,
    lang: site.language,
    start_url: "/",
    display: site.manifestDisplay,
    background_color: site.backgroundColor,
    theme_color: site.themeColor,
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
