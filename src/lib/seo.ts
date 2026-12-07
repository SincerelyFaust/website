import type { Metadata } from "next";

import { profile, site } from "@/config/site";

const origin = site.url ? new URL(site.url) : undefined;
const socialImage = origin
  ? { ...site.socialImage, url: new URL(site.socialImage.url, origin).href }
  : undefined;

export const siteMetadata: Metadata = {
  ...(origin ? { metadataBase: origin } : {}),
  applicationName: site.name,
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  ...(origin ? { alternates: { canonical: "/" } } : {}),
  openGraph: {
    type: "website",
    locale: site.locale,
    siteName: site.name,
    title: site.title,
    description: site.description,
    ...(origin ? { url: origin.href } : {}),
    ...(socialImage ? { images: [socialImage] } : {}),
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    ...(socialImage ? { images: [{ url: socialImage.url, alt: socialImage.alt }] } : {}),
  },
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/icons/favicon.ico", sizes: "16x16 32x32 48x48" },
      ...(site.vectorIcon ? [{ url: site.vectorIcon, type: "image/svg+xml" }] : []),
    ],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  appleWebApp: {
    capable: site.appleWebApp,
    title: site.shortName,
    statusBarStyle: "default",
  },
};

type WebSite = Readonly<{
  "@type": "WebSite";
  "@id": string;
  name: string;
  url: string;
  inLanguage: string;
  description: string;
}>;

type Person = Readonly<{
  "@type": "Person";
  "@id": string;
  name: string;
  url: string;
  image: string;
  jobTitle: string;
  description: string;
  sameAs: readonly string[];
}>;

type HomeStructuredData = Readonly<{
  "@context": "https://schema.org";
  "@graph": readonly [WebSite, Person];
}>;

export const homeStructuredData: HomeStructuredData | undefined = origin
  ? {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebSite",
          "@id": `${origin.href}#website`,
          name: site.name,
          url: origin.href,
          inLanguage: site.language,
          description: site.description,
        },
        {
          "@type": "Person",
          "@id": `${origin.href}#person`,
          name: site.name,
          url: origin.href,
          image: new URL(profile.image.url, origin).href,
          jobTitle: site.role,
          description: site.description,
          sameAs: [
            "https://github.com/sincerelyfaust",
            "https://linkedin.com/in/marinhedes",
            "https://twitter.com/sincerelyfaust",
            "https://instagram.com/marinhedes",
          ],
        },
      ],
    }
  : undefined;
