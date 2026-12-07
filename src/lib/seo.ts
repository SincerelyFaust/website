import type { Metadata } from "next";

import { site } from "@/config/site";

export const siteMetadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.name,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "portfolio",
    "marin heđeš",
    "faust",
    "personal website",
    "sincerelyfaust",
    "developer",
    "frontend developer",
    "mobile developer",
    "software engineer",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    title: site.name,
    siteName: site.name,
    description: site.description,
    locale: site.locale,
    images: [site.socialImage],
  },
  twitter: {
    card: "summary",
    title: site.name,
    description: site.description,
    images: [site.socialImage],
  },
  appleWebApp: {
    capable: true,
    title: site.name,
    statusBarStyle: "default",
  },
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/images/favicon/favicon.ico" },
      { url: "/images/favicon/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/images/favicon/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [{ url: "/images/favicon/apple-touch-icon.png", sizes: "180x180" }],
  },
};

type PersonStructuredData = Readonly<{
  "@context": "https://schema.org";
  "@type": "Person";
  name: string;
  url: string;
  image: string;
  jobTitle: string;
  description: string;
  sameAs: readonly string[];
}>;

export const personStructuredData: PersonStructuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: new URL("/", site.url).href,
  image: new URL(site.socialImage.url, site.url).href,
  jobTitle: site.role,
  description: site.description,
  sameAs: [
    "https://github.com/sincerelyfaust",
    "https://linkedin.com/in/marinhedes",
    "https://twitter.com/sincerelyfaust",
    "https://instagram.com/marinhedes",
  ],
};
