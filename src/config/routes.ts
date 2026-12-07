export const socialPaths = {
  github: "/github",
  linkedin: "/linkedin",
  twitter: "/twitter",
  instagram: "/instagram",
} as const;

type SocialRoute = Readonly<{
  label: string;
  href: (typeof socialPaths)[keyof typeof socialPaths];
}>;

export const socialRoutes: readonly SocialRoute[] = [
  { label: "GitHub", href: socialPaths.github },
  { label: "LinkedIn", href: socialPaths.linkedin },
  { label: "Twitter", href: socialPaths.twitter },
  { label: "Instagram", href: socialPaths.instagram },
];
