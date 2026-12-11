export const profilePaths = {
  github: "/github",
  linkedin: "/linkedin",
  twitter: "/twitter",
  instagram: "/instagram",
  npm: "/npm",
} as const satisfies Readonly<Record<string, `/${string}`>>;

type ProfileRoute = Readonly<{
  label: string;
  href: (typeof profilePaths)[keyof typeof profilePaths];
}>;

export const profileRoutes = [
  { label: "GitHub", href: profilePaths.github },
  { label: "LinkedIn", href: profilePaths.linkedin },
  { label: "Twitter", href: profilePaths.twitter },
  { label: "Instagram", href: profilePaths.instagram },
] as const satisfies readonly ProfileRoute[];
